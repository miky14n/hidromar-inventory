"use client";
import { enviar } from "@/lib/api/cliente";
export const abrirCaja = (tienda: string, monto: string) => enviar("/api/caja/sesiones", "POST", { tienda, monto });
export const cerrarCaja = (sesionId: string, contado: string) => enviar(`/api/caja/sesiones/${encodeURIComponent(sesionId)}/cierre`, "PATCH", { contado });
