import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getGoogleOAuthUrl } from "@/lib/google-oauth";

export async function POST(request: NextRequest) {
  try {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const redirectUri = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google/callback`;

    if (!clientId) {
      throw new Error("Google Client ID is not configured");
    }

    // Generate random state for CSRF protection
    const state = crypto.randomBytes(32).toString("hex");
    const nonce = crypto.randomBytes(32).toString("hex");

    // Get Google OAuth URL
    const authUrl = getGoogleOAuthUrl(clientId, redirectUri, state, nonce);

    // Store state and nonce in cookies for later verification
    const response = NextResponse.json({
      success: true,
      authUrl,
    });

    response.cookies.set({
      name: "google_oauth_state",
      value: state,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 10, // 10 minutes
    });

    response.cookies.set({
      name: "google_oauth_nonce",
      value: nonce,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 10,
    });

    return response;
  } catch (error) {
    console.error("Google OAuth init error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to initiate Google OAuth",
      },
      { status: 500 },
    );
  }
}
