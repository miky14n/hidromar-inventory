"use client";
import { enviar } from "@/lib/api/cliente";
export const crearTraspaso = (origen: string, destino: string, pago: boolean, lineas: { productoId: string; cantidad: number }[]) => enviar("/api/traspasos", "POST", { origen, destino, pago, lineas });
export const confirmarTraspaso = (id: string) => enviar(`/api/traspasos/${encodeURIComponent(id)}/confirmacion`, "PATCH", {});
