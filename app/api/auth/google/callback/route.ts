import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { exchangeGoogleCode, getGoogleUserInfo } from "@/lib/google-oauth";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    if (!code) {
      return NextResponse.redirect(
        new URL("/auth/login?error=no_code", request.url),
      );
    }

    // Exchange code for token
    const tokenData = await exchangeGoogleCode(
      code,
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      process.env.NEXT_API_SECRET_KEY!,
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google/callback`,
    );

    const accessToken = tokenData.access_token;

    // Get user info from Google
    const userInfo = await getGoogleUserInfo(accessToken);

    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Check if user exists
    let user = await supabase
      .from("users")
      .select("*")
      .eq("email", userInfo.email)
      .single();

    // If user doesn't exist, create them
    if (user.error) {
      const newUser = await supabase
        .from("users")
        .insert({
          email: userInfo.email,
          name: userInfo.name,
          avatar_url: userInfo.picture,
          password: null, // Google OAuth users don't have passwords
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (newUser.error) {
        throw new Error("Failed to create user");
      }

      user = newUser;
    }

    // Generate tokens
    const token = Buffer.from(
      JSON.stringify({
        sub: user.data.id,
        email: user.data.email,
        iat: Math.floor(Date.now() / 1000),
      }),
    ).toString("base64");

    const refreshToken = Buffer.from(
      JSON.stringify({
        sub: user.data.id,
        type: "refresh",
        iat: Math.floor(Date.now() / 1000),
      }),
    ).toString("base64");

    // Store refresh token in database
    await supabase.from("refresh_tokens").insert({
      user_id: user.data.id,
      token: refreshToken,
      expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });

    // Create response with cookies and redirect
    const response = NextResponse.redirect(new URL("/dashboard", request.url));

    response.cookies.set({
      name: "auth_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    response.cookies.set({
      name: "user_id",
      value: user.data.id,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Google OAuth callback error:", error);
    return NextResponse.redirect(
      new URL(
        `/auth/login?error=${error instanceof Error ? error.message : "Unknown error"}`,
        request.url,
      ),
    );
  }
}
