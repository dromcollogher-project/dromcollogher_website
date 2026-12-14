import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import { NextResponse } from "next/server";
import { adminEmailFromCandidates, isAdminEmail } from "@/lib/admin-auth";

const isProduction =
  process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production";

export const authBaseUrl = isProduction
  ? process.env.AUTH_URL || "https://dromcollogher.vercel.app"
  : process.env.AUTH_URL || "http://localhost:3000";

if (!process.env.AUTH_URL) {
  process.env.AUTH_URL = authBaseUrl;
}

export const authConfig = {
  trustHost: true,
  pages: {
    signIn: "/admin-login",
    signOut: "/admin-login",
    error: "/admin-login",
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, profile }) {
      const record = (profile ?? {}) as Record<string, unknown>;
      if (record.email_verified === false) return false;
      const email = adminEmailFromCandidates([user.email, record.email]);
      return isAdminEmail(email);
    },
    authorized({ auth, request: { nextUrl } }) {
      const email = auth?.user?.email;
      if (isAdminEmail(email)) return true;
      if (nextUrl.pathname.startsWith("/api/keystatic/")) {
        return NextResponse.json(
          { error: email ? "Forbidden" : "Unauthorized" },
          { status: email ? 403 : 401 },
        );
      }
      const loginUrl = nextUrl.clone();
      loginUrl.pathname = "/admin-login";
      loginUrl.search = "";
      loginUrl.searchParams.set(
        "callbackUrl",
        `${nextUrl.pathname}${nextUrl.search}`,
      );
      if (email) loginUrl.searchParams.set("error", "AccessDenied");
      return NextResponse.redirect(loginUrl);
    },
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
