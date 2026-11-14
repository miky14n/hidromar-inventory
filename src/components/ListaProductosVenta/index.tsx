"use client";
import { useVenta } from "@/lib/ventas/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ListaProductosVenta() {
  const { lineas, productos, setLineas, setClave } = useVenta();
  return (
    <div className="mt-[18px] rounded-[9px] border border-[#e6edf5]">
      {lineas.length === 0 ? (
        <div className="p-[25px_14px] text-center [&_p]:mt-1 [&_p]:text-[11px] [&_p]:text-[#526b85] [&_strong]:block [&_strong]:text-xs [&_strong]:text-[#47617e]">
          <strong>Tu venta está vacía</strong>
          <p>Agrega los productos que comprará el cliente.</p>
        </div>
      ) : (
        lineas.map((l) => {
          const p = productos.find((item) => item.id === l.productoId)!;
          return (
            <div className="flex items-center justify-between gap-3 border-b border-[#edf1f6] p-3.5 last:border-b-0 max-[420px]:flex-col max-[420px]:items-start [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:text-[#526b85] [&_strong]:block [&_strong]:text-xs [&_strong]:font-semibold [&_strong]:text-[#172e4c]" key={l.productoId}>
              <div>
                <strong>{p.nombre}</strong>
                <small>{p.codigo} · {p.detalle} · {l.tipo === "public" ? "Público" : "Mayorista"}</small>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#526b85] max-[420px]:w-full max-[420px]:justify-between [&_button]:border-0 [&_button]:bg-transparent [&_button]:min-h-11 [&_button]:min-w-11 [&_button]:rounded-lg [&_button]:text-[21px] [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-hidro-rojo [&_button]:text-[#a64a59] [&_button]:hover:text-[#c52d43] [&_strong]:text-[#244a75]">
                <span>{l.cantidad} × Bs {dinero.format(Number(l.precio))}</span>
                <strong>Bs {dinero.format(l.cantidad * Number(l.precio))}</strong>
                <button
                  type="button"
                  onClick={() => {
                    setLineas(lineas.filter((item) => item.productoId !== l.productoId));
                    setClave("");
                  }}
                  aria-label={`Quitar ${p.nombre}`}
                >
                  ×
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
