"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosProductos } from "@/lib/tipos/respuestas";
import Link from "next/link";
import Navegacion from "@/components/Navegacion";
import FormularioPrecios from "@/components/FormularioPrecios";
import CatalogoProductos from "@/components/CatalogoProductos";

export default function ProductosPage() {
  const { datos, error } = useDatos<DatosProductos>("/api/productos");
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, productos } = datos;
  return <div className="flex min-h-screen max-[760px]:flex-col"><Navegacion actual="productos" permisos={permisos}/><main className="min-w-0 flex-1"><header className="flex h-[70px] items-center justify-between border-b border-[#dfe8f1] bg-white px-[6%] text-xs text-[#8898a1] [&_strong]:font-semibold [&_strong]:text-[#374f5d] max-[760px]:px-5 max-[420px]:h-[55px]"><span><span>Inventario <span className="px-2.5 text-[#c3d0d5]">/</span> </span><strong>Catálogo de productos</strong></span><span className="text-[10px] tracking-[.1em] text-[#99a9b0] max-[760px]:hidden">GESTIÓN DE INVENTARIO</span></header><div className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6"><div className="mb-[26px] flex items-center justify-between gap-5 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[15px] [&_h1]:mb-2 [&_h1]:mt-3 [&_h1]:text-[30px] [&_h1]:font-bold [&_h1]:tracking-[-.035em] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#687b92]"><div><div className="flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-[#0759bd] [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]"><span /> CATÁLOGO</div><h1>Productos</h1><p>Consulta los productos y encuentra sus características.</p></div>{permisos.includes("ingresos:gestionar") && <Link href="/ingresos" className="inline-flex items-center gap-2 whitespace-nowrap rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white no-underline hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] max-[760px]:w-full max-[760px]:justify-center max-[760px]:text-[11px] [&_span]:text-lg"><span aria-hidden="true">＋</span> Registrar mercadería</Link>}</div>{permisos.includes("productos:gestionar") && <FormularioPrecios productos={productos} />}<CatalogoProductos productos={productos} /><footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
