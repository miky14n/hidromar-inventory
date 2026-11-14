import Link from "next/link";
import CerrarSesion from "@/components/CerrarSesion";
export const instant = false;

export default async function SinAcceso({ searchParams }: { searchParams: Promise<{ motivo?: string }> }) {
  const { motivo } = await searchParams;
  return <main className="grid min-h-screen place-items-center bg-hidro-fondo p-5"><div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#dce6f0] bg-white shadow-[0_18px_50px_#082a5a12]">
    <div className="h-2 bg-hidro-rojo" />
    <div className="p-7 sm:p-10"><span className="inline-flex rounded-full bg-[#fff0f1] px-3 py-1.5 text-xs font-bold text-hidro-rojo">ACCESO A HIDROMAR</span>
    <h1 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-hidro-texto sm:text-3xl">{motivo === "servicio" ? "No se pudo verificar tu acceso" : "Acceso no autorizado"}</h1>
    <p className="mt-4 text-sm leading-6 text-[#405a75]">{motivo === "servicio" ? "El servicio de permisos no está disponible. Inténtalo de nuevo más tarde." : "Tu cuenta no tiene un perfil activo o no cuenta con el permiso necesario. Contacta a un administrador."}</p>
    <div className="mt-7 border-t border-[#dce6f0] pt-5"><Link className="inline-flex min-h-11 items-center rounded-xl bg-hidro-rojo px-5 text-sm font-bold text-white hover:bg-hidro-rojo-oscuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hidro-rojo" href="/">Volver al inicio</Link><div className="mt-2"><CerrarSesion fondoClaro /></div></div></div>
  </div></main>;
}
