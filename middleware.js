import { NextResponse } from 'next/server';

export function middleware(request) {
  // Only apply middleware to dashboard routes
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Check if user is authenticated
    const authCookie = request.cookies.get('admin-auth');
    
    if (!authCookie || authCookie.value !== 'authenticated') {
      // Redirect to login page
      const loginUrl = new URL('/dashboard/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Apply middleware to all dashboard routes (excluding login)
     */
    '/dashboard',
    '/dashboard/((?!login).*)',
  ],
};