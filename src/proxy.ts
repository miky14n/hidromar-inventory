import { auth } from "@/app/api/_lib/neonAuth";

export default auth.middleware({ loginUrl: "/iniciar-sesion", publicRoutes: ["/iniciar-sesion", "/api/estado-db"] });

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
