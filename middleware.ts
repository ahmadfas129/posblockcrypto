import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

const intlMiddleware = createMiddleware({
  locales: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ar', 'zh', 'ja', 'ko', 'hi', 'tr', 'nl', 'sv', 'pl', 'id', 'th', 'vi', 'ur'],
  defaultLocale: 'en',
});

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Handle internationalization
  const response = intlMiddleware(req);

  // Extract locale from pathname
  const pathnameLocale = pathname.split('/')[1];
  const locales = ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ar', 'zh', 'ja', 'ko', 'hi', 'tr', 'nl', 'sv', 'pl', 'id', 'th', 'vi', 'ur'];
  const basePathname = locales.includes(pathnameLocale) 
    ? pathname.slice(pathnameLocale.length + 1) 
    : pathname;

  // Protected routes
  const protectedRoutes = ['/dashboard', '/admin'];
  const isProtectedRoute = protectedRoutes.some(route => 
    basePathname.startsWith(route)
  );

  if (isProtectedRoute) {
    const token = await getToken({ 
      req, 
      secret: process.env.NEXTAUTH_SECRET 
    });

    if (!token) {
      const url = new URL(`/${pathnameLocale}/login`, req.url);
      return NextResponse.redirect(url);
    }

    // Admin route protection
    if (basePathname.startsWith('/admin') && token.role !== 'ADMIN') {
      const url = new URL(`/${pathnameLocale}/dashboard`, req.url);
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
