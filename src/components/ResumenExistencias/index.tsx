"use client";
import { useExistencias } from "@/lib/inventario/contexto";

export default function ResumenExistencias() {
  const { productos, sinExistencias, lugaresVisibles } = useExistencias();
  return (
    <section className="mb-6 grid grid-cols-[1.45fr_repeat(3,1fr)] overflow-hidden rounded-[14px] border border-[#e1eaf4] bg-white shadow-[0_8px_24px_#103d7410] max-[1000px]:grid-cols-3 max-[760px]:mb-5 max-[760px]:grid-cols-3" aria-label="Resumen de resultados">
      <div className="relative min-h-[140px] overflow-hidden bg-[linear-gradient(135deg,#07265d_0%,#0955b4_100%)] p-6 text-white max-[1000px]:col-span-full max-[1000px]:min-h-[120px] max-[760px]:col-span-full max-[760px]:min-h-[116px] max-[760px]:p-[18px_20px] [&>strong]:block [&>strong]:text-[21px] [&>strong]:font-bold [&>strong]:leading-[1.18] max-[760px]:[&>strong]:text-[17px] [&>strong>span]:text-[#f3d33c] [&>small]:mt-2 [&>small]:block [&>small]:text-xs [&>small]:text-[#b3d1f7] max-[760px]:[&>small]:mt-[7px]">
        <span className="mb-3 block text-[9px] font-bold tracking-[.14em] text-[#b3d4ff] max-[760px]:mb-2">RESUMEN DE EXISTENCIAS</span>
        <strong>Tu inventario<br />de un vistazo<span>.</span></strong>
        <small>Según los filtros seleccionados</small>
        <span className="pointer-events-none absolute -bottom-6 -right-5 select-none text-[110px] text-white/5" aria-hidden="true">▦</span>
      </div>
      <div className="flex items-center gap-3.5 border-l border-[#e7eef6] p-[22px_18px] max-[1000px]:first-of-type:border-l-0 max-[760px]:first-of-type:border-l-0 max-[760px]:gap-2 max-[760px]:p-[15px_10px] max-[380px]:p-[13px_8px] [&>div]:min-w-0 [&>div>span]:block [&>div>span]:text-[11px] [&>div>span]:text-[#7b92ab] max-[760px]:[&>div>span]:min-h-[24px] max-[760px]:[&>div>span]:text-[10px] max-[380px]:[&>div>span]:text-[9px] [&>div>strong]:mt-1.5 [&>div>strong]:block [&>div>strong]:text-2xl [&>div>strong]:font-bold [&>div>strong]:leading-none [&>div>strong]:text-[#12396b] max-[760px]:[&>div>strong]:text-xl [&>div>small]:mt-1 [&>div>small]:block [&>div>small]:text-[10px] [&>div>small]:text-[#98a8ba] max-[760px]:[&>div>small]:text-[9px] max-[760px]:[&>div>small]:leading-[1.35]">
        <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#eaf3ff] text-lg text-[#0759bd] max-[760px]:h-8 max-[760px]:w-8 max-[760px]:rounded-lg max-[760px]:text-sm">▦</span>
        <div>
          <span>Productos mostrados</span>
          <strong>{productos.length.toString().padStart(2, "0")}</strong>
          <small>En los resultados</small>
        </div>
      </div>
      <div className="flex items-center gap-3.5 border-l border-[#e7eef6] p-[22px_18px] max-[1000px]:first-of-type:border-l-0 max-[760px]:first-of-type:border-l-0 max-[760px]:gap-2 max-[760px]:p-[15px_10px] max-[380px]:p-[13px_8px] [&>div]:min-w-0 [&>div>span]:block [&>div>span]:text-[11px] [&>div>span]:text-[#7b92ab] max-[760px]:[&>div>span]:min-h-[24px] max-[760px]:[&>div>span]:text-[10px] max-[380px]:[&>div>span]:text-[9px] [&>div>strong]:mt-1.5 [&>div>strong]:block [&>div>strong]:text-2xl [&>div>strong]:font-bold [&>div>strong]:leading-none [&>div>strong]:text-[#12396b] max-[760px]:[&>div>strong]:text-xl [&>div>small]:mt-1 [&>div>small]:block [&>div>small]:text-[10px] [&>div>small]:text-[#98a8ba] max-[760px]:[&>div>small]:text-[9px] max-[760px]:[&>div>small]:leading-[1.35]">
        <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#fff8dc] text-lg text-[#a17a02] max-[760px]:h-8 max-[760px]:w-8 max-[760px]:rounded-lg max-[760px]:text-sm">⌂</span>
        <div>
          <span>Ubicaciones</span>
          <strong>{lugaresVisibles.toString().padStart(2, "0")}</strong>
          <small>Con registros visibles</small>
        </div>
      </div>
      <div className="flex items-center gap-3.5 border-l border-[#e7eef6] p-[22px_18px] max-[1000px]:first-of-type:border-l-0 max-[760px]:first-of-type:border-l-0 max-[760px]:gap-2 max-[760px]:p-[15px_10px] max-[380px]:p-[13px_8px] [&>div]:min-w-0 [&>div>span]:block [&>div>span]:text-[11px] [&>div>span]:text-[#7b92ab] max-[760px]:[&>div>span]:min-h-[24px] max-[760px]:[&>div>span]:text-[10px] max-[380px]:[&>div>span]:text-[9px] [&>div>strong]:mt-1.5 [&>div>strong]:block [&>div>strong]:text-2xl [&>div>strong]:font-bold [&>div>strong]:leading-none [&>div>strong]:text-[#12396b] max-[760px]:[&>div>strong]:text-xl [&>div>small]:mt-1 [&>div>small]:block [&>div>small]:text-[10px] [&>div>small]:text-[#98a8ba] max-[760px]:[&>div>small]:text-[9px] max-[760px]:[&>div>small]:leading-[1.35]">
        <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#fff0f1] text-lg text-[#c63d4f] max-[760px]:h-8 max-[760px]:w-8 max-[760px]:rounded-lg max-[760px]:text-sm">○</span>
        <div>
          <span>Sin existencias</span>
          <strong>{sinExistencias.toString().padStart(2, "0")}</strong>
          <small>Productos con saldo cero</small>
        </div>
      </div>
    </section>
  );
}
