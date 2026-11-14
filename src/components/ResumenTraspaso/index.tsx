"use client";
import { useTraspaso } from "@/lib/traspasos/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ResumenTraspaso() {
  const { origenUbicacion, destinoUbicacion, entreTiendas, pago, lineas, total, pendiente, origen, destino, iniciarTransicion, crearTraspaso, setAviso, setLineas, setProductoId } = useTraspaso();

  return (
    <aside className="mb-5 rounded-[14px] border border-[#e4ecef] bg-white p-6 shadow-[0_3px_12px_#183a4910] max-[760px]:p-5 max-[760px]:text-left [&_p]:text-xs">
      <span className="text-[9px] font-bold tracking-[.12em] text-[#7891ad]">RESUMEN DEL TRASPASO</span>
      <h2 className="my-[10px_20px] text-[17px] font-bold">Revisa el movimiento</h2>
      <div className="mb-5 grid gap-[7px] rounded-[9px] bg-[#f5f9fe] p-[15px] [&_small]:block [&_small]:text-[9px] [&_small]:font-bold [&_small]:tracking-[.08em] [&_small]:text-[#91a5bc] [&_strong]:mt-1 [&_strong]:block [&_strong]:text-xs [&_strong]:text-[#284e76] [&>span]:text-[#3b7ec3]">
        <div>
          <small>ORIGEN</small>
          <strong>{origenUbicacion?.nombre ?? "Sin seleccionar"}</strong>
        </div>
        <span aria-hidden="true">↓</span>
        <div>
          <small>DESTINO</small>
          <strong>{destinoUbicacion?.nombre ?? "Sin seleccionar"}</strong>
        </div>
      </div>
      <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
        <span>Productos</span>
        <strong>{lineas.length}</strong>
      </div>
      <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
        <span>Modalidad</span>
        <strong>{entreTiendas && pago ? "Bajo pago" : "Sin pago"}</strong>
      </div>
      <div className="my-3.5 flex items-center justify-between gap-2.5 border-t border-[#eaf0f6] pt-[18px] text-xs text-[#7a8ea4] [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&>strong]:text-[21px] [&>strong]:font-bold [&>strong]:text-[#123a70]">
        <span>Valor estimado <small>Precio de almacén · Bs</small></span>
        <strong>{dinero.format(total)}</strong>
      </div>
      <button
        type="button"
        className="mt-2 w-full rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51a3a] disabled:opacity-50 [&_span]:ml-3.5"
        disabled={pendiente || !origen || !destino || !lineas.length}
        onClick={() =>
          iniciarTransicion(async () => {
            const resultado = await crearTraspaso(origen, destino, pago, lineas);
            setAviso(resultado.mensaje);
            if (resultado.ok) {
              setLineas([]);
              setProductoId("");
            }
          })
        }
      >
        {pendiente ? "Guardando…" : "Registrar traspaso"} <span>→</span>
      </button>
      <p className="mt-3! text-center text-[10px]! leading-[1.5] text-[#8192a5]!">Se descuenta del origen al registrar y se suma al destino al confirmar la recepción.</p>
    </aside>
  );
}
