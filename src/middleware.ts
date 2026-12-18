import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { BASE_URL, buildAlternates, TOPIC_PATHS, TURKISH_CITY_GUIDE } from '@/lib/seo';
import { routing } from './i18n/routing';

const handleLocale = createMiddleware(routing);
const cityGuidePaths = new Set(
  Object.values(buildAlternates(TOPIC_PATHS.thingsToDo, 'en').languages)
    .map((url) => url.slice(BASE_URL.length)),
);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === TURKISH_CITY_GUIDE) return;

  const response = handleLocale(request);
  // The city guides list all five language variants in their HTML.
  if (cityGuidePaths.has(pathname)) response.headers.delete('Link');
  return response;
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
