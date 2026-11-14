import Link from "next/link";
import CerrarSesion from "@/components/CerrarSesion";
export const instant = false;

export default async function SinAcceso({ searchParams }: { searchParams: Promise<{ motivo?: string }> }) {
  const { motivo } = await searchParams;
  return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6"><div className="mb-5 rounded-xl border border-[#e4ecef] bg-white px-7 py-[25px] shadow-[0_3px_12px_#183a4910] max-[760px]:p-[21px] [&_p]:text-xs mx-auto my-16! max-w-[600px] p-8!">
    <h1 className="mb-3 text-[26px] font-bold leading-tight text-[#10274a]">{motivo === "servicio" ? "No se pudo verificar tu acceso" : "Acceso no autorizado"}</h1>
    <p className="text-sm leading-relaxed text-[#536c86]">{motivo === "servicio" ? "El servicio de permisos no está disponible. Inténtalo de nuevo más tarde." : "Tu cuenta no tiene un perfil activo o no cuenta con el permiso necesario. Contacta a un administrador."}</p>
    <p className="mt-5"><Link className="font-bold text-[#0759bd] underline underline-offset-4 hover:text-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0759bd]" href="/">Volver al inicio</Link></p><CerrarSesion fondoClaro />
  </div></main>;
}
