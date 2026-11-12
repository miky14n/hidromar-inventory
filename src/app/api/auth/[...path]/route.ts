import { NextResponse } from "next/server";
import { auth } from "@/app/api/_lib/neonAuth";

const handler = auth.handler();

// Solo se exponen los flujos que utiliza la aplicación; no hay registro público.
const postPermitidos = new Set([
  "/api/auth/sign-in/email",
  "/api/auth/sign-out",
  "/api/auth/email-otp/request-password-reset",
  "/api/auth/email-otp/reset-password",
]);

export const GET = handler.GET;
export async function POST(request: Request, context: Parameters<typeof handler.POST>[1]) {
  if (!postPermitidos.has(new URL(request.url).pathname)) {
    return NextResponse.json({ error: "Operación no disponible" }, { status: 403 });
  }
  return handler.POST(request, context);
}
