import Link from "next/link";
import CerrarSesion from "@/components/CerrarSesion";
export const instant = false;

export default async function SinAcceso({ searchParams }: { searchParams: Promise<{ motivo?: string }> }) {
  const { motivo } = await searchParams;
  return <main className="content"><div className="panel" style={{ maxWidth: 600, margin: "4rem auto", padding: "2rem" }}>
    <h1>{motivo === "servicio" ? "No se pudo verificar tu acceso" : "Acceso no autorizado"}</h1>
    <p>{motivo === "servicio" ? "El servicio de permisos no está disponible. Inténtalo de nuevo más tarde." : "Tu cuenta no tiene un perfil activo o no cuenta con el permiso necesario. Contacta a un administrador."}</p>
    <p><Link href="/">Volver al inicio</Link></p><CerrarSesion />
  </div></main>;
}
