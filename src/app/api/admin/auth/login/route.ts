import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { signAdminToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();
    const hashB64 = process.env.ADMIN_PASSWORD_HASH?.trim();

    if (!hashB64) {
      return NextResponse.json({ error: 'Admin not configured' }, { status: 500 });
    }

    // El hash está en base64 para evitar que dotenv-expand interprete los $ del hash bcrypt
    const hash = Buffer.from(hashB64, 'base64').toString('utf8');
    const isValid = await bcrypt.compare(password, hash);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    const token = await signAdminToken();
    const cookieStore = await cookies();
    cookieStore.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 horas
      path: '/',
    });

    return NextResponse.json({ message: 'Logged in' });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
