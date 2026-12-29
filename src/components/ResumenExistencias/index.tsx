"use client";
import { useExistencias } from "@/lib/inventario/contexto";

export default function ResumenExistencias() {
  const { productos, sinExistencias, lugaresVisibles } = useExistencias();
  const indicadores = [
    { numero: "01", titulo: "Productos encontrados", valor: productos.length, detalle: "Según los filtros" },
    { numero: "02", titulo: "Ubicaciones", valor: lugaresVisibles, detalle: "Con registros visibles" },
    { numero: "03", titulo: "Sin existencias", valor: sinExistencias, detalle: "Productos con saldo cero" },
  ];
  return <section className="mb-7 overflow-hidden rounded-[20px] bg-hidro-marino text-white shadow-[0_12px_30px_#103d7418]" aria-label="Resumen de resultados">
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/15 px-6 py-5 max-[600px]:px-5">
      <div><p className="text-xs font-bold tracking-[.12em] text-hidro-amarillo">INVENTARIO / RESUMEN</p><h2 className="mt-2 text-xl font-bold">Existencias de un vistazo</h2></div>
      <p className="text-sm text-[#c4d7ed]">Según los filtros seleccionados</p>
    </div>
    <div className="grid grid-cols-3 gap-px bg-white/15 max-[600px]:grid-cols-1">
      {indicadores.map((item) => <div key={item.titulo} className="flex items-start gap-4 bg-hidro-marino p-6 max-[600px]:items-center max-[600px]:p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-xs font-bold text-hidro-amarillo">{item.numero}</span>
        <div className="min-w-0"><strong className="block text-3xl font-black leading-none">{item.valor}</strong><span className="mt-2 block text-sm font-semibold">{item.titulo}</span><span className="mt-1 block text-xs leading-5 text-[#c4d7ed]">{item.detalle}</span></div>
      </div>)}
    </div>
  </section>;
}
