import { NextResponse } from "next/server";
import { getAuth } from "@/app/api/_lib/neonAuth";

type AuthHandler = ReturnType<ReturnType<typeof getAuth>["handler"]>;

// Solo se exponen los flujos que utiliza la aplicación; no hay registro público.
const postPermitidos = new Set([
  "/api/auth/sign-in/email",
  "/api/auth/sign-out",
  "/api/auth/email-otp/request-password-reset",
  "/api/auth/email-otp/reset-password",
]);

export async function GET(...args: Parameters<AuthHandler["GET"]>) {
  return getAuth().handler().GET(...args);
}

export async function POST(request: Request, context: Parameters<AuthHandler["POST"]>[1]) {
  if (!postPermitidos.has(new URL(request.url).pathname)) {
    return NextResponse.json({ error: "Operación no disponible" }, { status: 403 });
  }
  return getAuth().handler().POST(request, context);
}
