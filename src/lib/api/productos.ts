"use client";
import { enviar, type Resultado } from "@/lib/api/cliente";
export const actualizarPrecios = (_: Resultado, datos: FormData) => enviar("/api/productos/precios", "PATCH", datos);
