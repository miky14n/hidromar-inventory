"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosIngresos } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import FormularioUbicacion from "@/components/FormularioUbicacion";
import RegistroMercaderia from "@/components/RegistroMercaderia";

export default function IngresosPage() {
  const { datos, error } = useDatos<DatosIngresos>("/api/ingresos");
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, productos, ubicaciones, codigoSugerido } = datos;
  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <Navegacion actual="ingresos" permisos={permisos} />
      <main className="min-w-0 flex-1 bg-[#f2f6fa]">
        <header className="flex min-h-16 items-center justify-between border-b border-[#dce6f0] bg-white px-[6%] text-sm text-[#526b85] [&_strong]:font-bold [&_strong]:text-[#0759bd] max-[760px]:min-h-14 max-[760px]:px-5">
          <span>
            <span>Inventario <span className="px-2.5 text-[#c3d0d5]">/</span> </span>
            <strong>Ingreso de mercadería</strong>
          </span>
          <span className="text-[11px] font-bold tracking-[.1em] text-[#586f89] max-[760px]:hidden">GESTIÓN DE INVENTARIO</span>
        </header>
        <div className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6">
          <div className="mb-[26px] flex items-center justify-between gap-5 [&_h1]:mb-2 [&_h1]:mt-3 [&_h1]:text-[30px] [&_h1]:font-bold [&_h1]:tracking-[-.035em] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#687b92]">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-[#0759bd] [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]">
                <span /> INVENTARIO
              </div>
              <h1>Ingreso de mercadería</h1>
              <p>Registra productos nuevos o actualiza las existencias de tu inventario.</p>
            </div>
            <div className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[#e2f0ff] text-[27px] text-[#0759bd]">↙</div>
          </div>
          {ubicaciones.length === 0 && (
            <div className="mb-[22px] flex items-start gap-3 rounded-[9px] border border-[#cddff6] bg-[#f0f6ff] p-[15px_18px] [&_p]:mt-[3px] [&_p]:text-xs [&_p]:text-[#536e91] [&_strong]:text-xs [&_strong]:text-[#164f91]">
              <span className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full border-[1.5px] border-[#1260bc] text-xs font-bold text-[#0759bd]">i</span>
              <div>
                <strong>No hay ubicaciones registradas</strong>
                <p>Es necesario registrar al menos una tienda o almacén antes de ingresar mercadería.</p>
              </div>
            </div>
          )}
          <FormularioUbicacion />
          <RegistroMercaderia codigoSugerido={codigoSugerido} productos={productos} ubicaciones={ubicaciones} />
          <footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer>
        </div>
      </main>
    </div>
  );
}
