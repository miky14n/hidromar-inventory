"use client";
import { useTraspaso } from "@/lib/traspasos/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ResumenTraspaso() {
  const { origenUbicacion, destinoUbicacion, entreTiendas, pago, lineas, total, pendiente, origen, destino, iniciarTransicion, crearTraspaso, setAviso, setLineas, setProductoId } = useTraspaso();

  return (
    <aside className="mb-5 rounded-2xl border border-[#dce6f0] bg-hidro-superficie p-6 shadow-[0_8px_28px_#173c6810] max-[760px]:p-5 max-[760px]:text-left [&_p]:text-xs">
      <span className="text-xs font-bold tracking-[.12em] text-hidro-rojo">RESUMEN DEL TRASPASO</span>
      <h2 className="my-[10px_20px] text-[17px] font-bold">Revisa el movimiento</h2>
      <div className="mb-5 grid gap-[7px] rounded-[9px] bg-[#f5f9fe] p-[15px] [&_small]:block [&_small]:text-xs [&_small]:font-bold [&_small]:tracking-[.08em] [&_small]:text-[#526b85] [&_strong]:mt-1 [&_strong]:block [&_strong]:text-xs [&_strong]:text-[#284e76] [&>span]:text-[#3b7ec3]">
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
      <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
        <span>Productos</span>
        <strong>{lineas.length}</strong>
      </div>
      <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
        <span>Modalidad</span>
        <strong>{entreTiendas && pago ? "Bajo pago" : "Sin pago"}</strong>
      </div>
      <div className="my-4 flex items-center justify-between gap-2.5 rounded-xl bg-hidro-marino p-4 text-sm text-white [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:text-[#c4d7ed] [&>strong]:text-2xl [&>strong]:font-bold [&>strong]:text-white">
        <span>Valor estimado <small>Precio de almacén · Bs</small></span>
        <strong>{dinero.format(total)}</strong>
      </div>
      <button
        type="button"
        className="mt-2 w-full min-h-12 rounded-xl border-0 bg-hidro-rojo px-[18px] py-[13px] text-sm font-bold text-white hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51a3a] disabled:opacity-50 [&_span]:ml-3.5"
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
      <p className="mt-3! text-center text-xs! leading-5 text-[#526b85]!">Se descuenta del origen al registrar y se suma al destino al confirmar la recepción.</p>
    </aside>
  );
}
