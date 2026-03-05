export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/gear/new", "/gear/:id/edit"],
};
