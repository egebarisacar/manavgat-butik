import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

// 6E: Next 16 — middleware.ts → proxy.ts (default export kabul edilir)
// createMiddleware(routing) bir (request: NextRequest) => NextResponse döndürür;
// Next 16 proxy.ts default export olarak bu imzayı kabul eder.
export default createMiddleware(routing);

export const config = {
  matcher: [
    // Locale-prefixed routes (5 locale — uk dahil; K-1 regresyonu önlenir)
    "/(tr|en|de|ru|uk)/:path*",
    // Root → default locale redirect
    "/",
    // Exclude api, _next and static files
    "/((?!api|_next|admin|.*\\..*).*)",
  ],
};
