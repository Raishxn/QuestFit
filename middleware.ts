import { auth } from "@/lib/auth";
import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = [
  "/home",
  "/workout",
  "/diet",
  "/cardio",
  "/ranking",
  "/profile",
  "/settings",
];

const authPages = ["/login", "/register"];

const intlMiddleware = createMiddleware({
  locales: ["pt", "en"],
  defaultLocale: "pt",
});

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip API and static files
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const session = await auth();

  // Protected routes — redirect to login if unauthenticated
  const isProtected = protectedPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  if (isProtected && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Auth pages — redirect to home if already authenticated
  const isAuthPage = authPages.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  // Anamnesis check — redirect if not completed (only for protected routes)
  if (
    isProtected &&
    session &&
    pathname !== "/anamnesis" &&
    !(session.user as Record<string, unknown>)?.anamnesisComplete
  ) {
    return NextResponse.redirect(new URL("/anamnesis", request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
