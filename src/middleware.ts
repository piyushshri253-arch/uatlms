import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  detectUatPortal,
  getDirectPortalRedirectForLoginPath
} from './lib/uat-portal';

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Determine active portal from URL path (or Referer for /api/* calls)
  const uatPortal = detectUatPortal(pathname, request.headers.get('referer'));

  // Forward pathname and detected portal to Server Components and API Route Handlers
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);
  requestHeaders.set('x-uat-portal', uatPortal);

  // UAT Passwordless Mode: redirect any login/signup entry routes directly into their portal
  const directTarget = getDirectPortalRedirectForLoginPath(
    pathname,
    searchParams.get('callbackUrl')
  );
  if (directTarget) {
    return NextResponse.redirect(new URL(directTarget, request.url));
  }

  // Canonicalize legacy /dashboard and /student entry paths to student learning routes
  if (pathname === '/dashboard/courses' || pathname === '/lms/my-courses') {
    return NextResponse.redirect(new URL('/student/learning', request.url));
  }
  if (pathname === '/dashboard/certificates') {
    return NextResponse.redirect(new URL('/student/learning?tab=certificates', request.url));
  }
  if (pathname === '/dashboard/notifications') {
    return NextResponse.redirect(new URL('/student/learning?tab=notifications', request.url));
  }
  if (pathname === '/dashboard/orders') {
    return NextResponse.redirect(new URL('/student/orders', request.url));
  }
  if (pathname === '/dashboard/profile' || pathname === '/student/profile') {
    return NextResponse.redirect(new URL('/user/public', request.url));
  }
  if (pathname === '/dashboard/settings') {
    return NextResponse.redirect(new URL('/user/edit-account', request.url));
  }
  if (pathname === '/dashboard/wishlist') {
    return NextResponse.redirect(new URL('/student/wishlist', request.url));
  }
  if (pathname === '/dashboard/reviews') {
    return NextResponse.redirect(new URL('/student/learning', request.url));
  }
  if (pathname === '/dashboard/explore') {
    return NextResponse.redirect(new URL('/courses', request.url));
  }
  if (
    pathname === '/dashboard' ||
    pathname === '/learning/dashboard' ||
    pathname === '/student' ||
    pathname === '/student/dashboard'
  ) {
    return NextResponse.redirect(new URL('/student/learning', request.url));
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders }
  });

  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|woff2?)$).*)'
  ]
};
