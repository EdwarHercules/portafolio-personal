import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

async function isValidToken(token: string): Promise<boolean> {
  try {
    const secret = getSecret();
    if (!secret) return false;
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Proteger rutas /admin/* excepto /admin/login
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get('admin_token')?.value;
    if (!token || !(await isValidToken(token))) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Proteger API routes /api/admin/* excepto las rutas de auth
  const isAuthRoute = pathname === '/api/admin/auth/login' || pathname === '/api/admin/auth/logout';
  if (pathname.startsWith('/api/admin') && !isAuthRoute) {
    const token = request.cookies.get('admin_token')?.value;
    if (!token || !(await isValidToken(token))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
