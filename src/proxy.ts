import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { Routes } from "./constants/enums";
import { auth } from "@/auth";
import { UserRole } from "./generated/prisma/enums";

const intlMiddleware = createMiddleware(routing);

const protectedRoutes = ["/profile", "/checkout", "/cart", "/wishlist"];

export default auth(async function middleware(req) {
  const { pathname } = req.nextUrl;

  const locales = routing.locales.join("|");

  const pathnameWithoutLocale = pathname.replace(
    new RegExp(`^/(${locales})`),
    "",
  );

  const isUserLoggedIn = Boolean(req.auth);

  const isAuthPage = pathnameWithoutLocale.startsWith("/auth");

  if (isAuthPage && isUserLoggedIn) {
    const callbackUrl = req.nextUrl.searchParams.get("callbackUrl");

    return NextResponse.redirect(
      new URL(callbackUrl || Routes.PROFILE, req.nextUrl),
    );
  }

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathnameWithoutLocale.startsWith(route),
  );

  if (isProtectedRoute && !isUserLoggedIn) {
    const loginUrl = new URL(Routes.LOGIN, req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const isAdminPage = pathnameWithoutLocale.startsWith("/admin");

  if (isAdminPage) {
    if (!isUserLoggedIn) {
      const loginUrl = new URL(Routes.LOGIN, req.url);

      loginUrl.searchParams.set("callbackUrl", pathname);

      return NextResponse.redirect(loginUrl);
    }

    if (req.auth?.user?.role !== UserRole.ADMIN) {
      return NextResponse.redirect(new URL(Routes.ROOT, req.url));
    }
  }

  return intlMiddleware(req);
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
