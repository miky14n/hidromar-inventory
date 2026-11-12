"use client";
import { enviar, type Resultado } from "@/lib/api/cliente";
export const registrarIngreso = (_: Resultado, datos: FormData) => enviar("/api/ingresos", "POST", datos);
export const registrarUbicacion = (_: Resultado, datos: FormData) => enviar("/api/ubicaciones", "POST", datos);
