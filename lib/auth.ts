import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refresh_token: string;
  id: string;
  name: string;
  email: string;
  error?: string;
}

export interface LogoutPayload {
  refresh_token: string;
}

export interface LogoutResponse {
  message?: string;
  error?: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://wabot-n8n.qivd2c.easypanel.host';

// Login dengan email dan password
export async function loginWithEmail(payload: LoginPayload): Promise<LoginResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/webhook/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data: LoginResponse = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    // Store tokens di localStorage untuk saat ini
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
      localStorage.setItem('refresh_token', data.refresh_token);
      localStorage.setItem('user_id', data.id);
    }

    // Simpan user ke Supabase
    await supabase.from('users').upsert({
      id: data.id,
      email: data.email,
      name: data.name,
      last_login: new Date().toISOString(),
    });

    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

// Logout
export async function logout(refresh_token: string): Promise<LogoutResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/webhook/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh_token }),
    });

    const data: LogoutResponse = await response.json();

    // Clear localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user_id');
    }

    return data;
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
}

// Get current user dari localStorage
export function getCurrentUser() {
  if (typeof window === 'undefined') return null;

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('user_id');

  return token && userId ? { token, userId } : null;
}

// Track activity
export async function trackActivity(userId: string, activityType: string, details?: Record<string, any>) {
  try {
    await supabase.from('activities').insert({
      user_id: userId,
      activity_type: activityType,
      details,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error tracking activity:', error);
  }
}
