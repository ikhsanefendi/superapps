import { loginWithEmail, trackActivity } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const response = await loginWithEmail({ email, password });

    if (response.error) {
      return NextResponse.json({ error: response.error }, { status: 401 });
    }

    // Track login activity
    await trackActivity(response.id, 'LOGIN', {
      email: response.email,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error('API login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
