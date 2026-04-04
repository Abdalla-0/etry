import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { Routes } from "./constants/enums";
import authConfig from "./auth.config";
import NextAuth from "next-auth";

export const { auth } = NextAuth(authConfig);

const intlMiddleware = createMiddleware(routing);

const protectedRoutes = ["/profile", "/checkout", "/cart"];

export default auth(async function middleware(req) {
  const { pathname } = req.nextUrl;

  const locales = routing.locales.join("|");

  const pathnameWithoutLocale = pathname.replace(
    new RegExp(`^/(${locales})`),
    "",
  );

  const isUserLoggedIn = Boolean(req.auth);

  const isAuthPage = pathnameWithoutLocale.startsWith("/auth");

  if (isAuthPage && isUserLoggedIn)
    return NextResponse.redirect(new URL(Routes.PROFILE, req.nextUrl));

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathnameWithoutLocale.startsWith(route),
  );

  if (isProtectedRoute && !isUserLoggedIn) {
    const loginUrl = new URL(Routes.LOGIN, req.nextUrl);
    return NextResponse.redirect(loginUrl);
  }

  return intlMiddleware(req);
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
