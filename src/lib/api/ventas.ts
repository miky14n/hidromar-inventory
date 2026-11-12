"use client";
import { enviar } from "@/lib/api/cliente";
type LineaVenta = { productoId: string; cantidad: number; tipo: "public" | "wholesale"; precio: string };
export const registrarVenta = (tienda: string, metodo: string, clave: string, lineas: LineaVenta[]) => enviar("/api/ventas", "POST", { tienda, metodo, clave, lineas });
