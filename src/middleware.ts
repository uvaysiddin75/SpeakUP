import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { locales, routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

/** Pages that open without an account. Everything else asks the visitor to sign in. */
const PUBLIC_PATHS = [
  "",
  "/login",
  "/register",
  "/library",
  "/news",
  "/why",
  "/about",
  "/faq",
  "/terms",
  "/privacy",
];

/** A book's contents, a friend's invitation and a certificate are open too. A book's chapters are for signed-in learners. */
const isPublic = (path: string) =>
  PUBLIC_PATHS.includes(path) || /^\/(library|invite|certificate)\/[^/]+$/.test(path);

export default function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const isGame = pathname.startsWith("/play");
  const segment = isGame ? searchParams.get("lang") : pathname.split("/")[1];
  const locale = locales.find((item) => item === segment);

  // Quick check only: the session itself is verified on the server in (app)/layout.tsx.
  const hasSession =
    request.cookies.has("__Secure-authjs.session-token") ||
    request.cookies.has("authjs.session-token");

  if (!hasSession) {
    const rest = locale ? pathname.slice(locale.length + 1).replace(/\/$/, "") : "";
    if (isGame || (locale && !isPublic(rest))) {
      return NextResponse.redirect(
        new URL(`/${locale ?? routing.defaultLocale}/login`, request.url),
      );
    }
  }
  return isGame ? NextResponse.next() : handleI18n(request);
}

export const config = {
  matcher: [
    "/",
    "/(en|ru|uz)/:path*",
    "/play",
    "/play/index.html",
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
