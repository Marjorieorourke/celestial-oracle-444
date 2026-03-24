export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/api/oracle", "/api/billing/:path*", "/api/journal"],
};
