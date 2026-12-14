import { auth } from "@/auth";

export const proxy = auth;

export const config = {
  matcher: ["/admin", "/keystatic/:path*", "/api/keystatic/:path*", "/api/preview/:path*"],
};
