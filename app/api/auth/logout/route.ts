import { logout, trackActivity } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { refresh_token, user_id } = body;

    if (!refresh_token) {
      return NextResponse.json(
        { error: 'refresh_token is required' },
        { status: 400 }
      );
    }

    const response = await logout(refresh_token);

    // Track logout activity
    if (user_id) {
      await trackActivity(user_id, 'LOGOUT', {
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('API logout error:', error);
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    );
  }
}
