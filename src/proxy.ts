import { NextRequest, NextResponse } from 'next/server';

/**
 * Next.js 16 proxy.ts
 *
 * 1. Proxies /api/* requests to the Express backend so Better Auth session cookies
 *    and JWT cookies remain first-party (same-origin), preventing CORS and reload issues.
 * 2. Applies baseline security headers across all responses.
 * 3. Avoids premature SSR redirects on private routes so logged-in users are never
 *    bounced to /login on page reload (ProtectedRoute handles hydration-safe RBAC).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith('/api/')) {
    const rawBackend =
      process.env.BACKEND_URL ||
      process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') ||
      'http://localhost:5000';

    const backendOrigin = rawBackend.replace(/\/$/, '');
    const targetUrl = new URL(`${pathname}${search}`, backendOrigin);

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-forwarded-host', request.headers.get('host') || '');

    return NextResponse.rewrite(targetUrl, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

export const config = {
  matcher: [
    '/api/:path*',
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
