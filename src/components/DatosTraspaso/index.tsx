"use client";
import { useTraspaso } from "@/lib/traspasos/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function DatosTraspaso() {
  const { origen, setOrigen, destino, setDestino, productoId, setProductoId, cantidad, setCantidad, lineas, setLineas, pago, setPago, aviso, setAviso, ubicacionesDemo, entreTiendas, disponibles, agregar, productosDemo, preciosDemo } = useTraspaso();

  return (
    <section className="mb-5 rounded-[14px] border border-[#e4ecef] bg-white p-7 shadow-[0_3px_12px_#183a4910] max-[760px]:p-5 [&_p]:text-xs">
      <div>
        <div className="mb-[22px] flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#687b92]">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e2f0ff] text-xs font-bold text-[#0759bd]">01</div>
          <div>
            <h2>Origen y destino</h2>
            <p>Selecciona las ubicaciones del movimiento.</p>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] items-end gap-2.5 max-[420px]:grid-cols-1">
          <label className="flex flex-col gap-2 text-xs font-bold text-[#405977] [&_select]:h-[45px] [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-[#dce7f2] [&_select]:bg-white [&_select]:px-3 [&_select]:text-xs [&_select]:text-[#304d6b] [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-[#0759bd]">
            <span>Origen</span>
            <select
              value={origen}
              onChange={(event) => {
                setOrigen(event.target.value);
                setLineas([]);
                setProductoId("");
                setPago(false);
                setAviso("");
              }}
            >
              <option value="">Selecciona el origen</option>
              {ubicacionesDemo.map((lugar) => (
                <option key={lugar.id} value={lugar.id}>{lugar.nombre}</option>
              ))}
            </select>
          </label>
          <span className="grid h-[45px] place-items-center text-[19px] text-[#4481c1] max-[420px]:h-[18px] max-[420px]:rotate-90" aria-hidden="true">→</span>
          <label className="flex flex-col gap-2 text-xs font-bold text-[#405977] [&_select]:h-[45px] [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-[#dce7f2] [&_select]:bg-white [&_select]:px-3 [&_select]:text-xs [&_select]:text-[#304d6b] [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-[#0759bd]">
            <span>Destino</span>
            <select
              value={destino}
              onChange={(event) => {
                setDestino(event.target.value);
                setPago(false);
                setAviso("");
              }}
            >
              <option value="">Selecciona el destino</option>
              {ubicacionesDemo.filter((lugar) => lugar.id !== origen).map((lugar) => (
                <option key={lugar.id} value={lugar.id}>{lugar.nombre}</option>
              ))}
            </select>
          </label>
        </div>
        {origen && destino && origen === destino && (
          <p className="mt-3 text-[11px]! text-[#ac3344]!" role="alert">El origen y el destino deben ser distintos. Selecciona otro destino.</p>
        )}
        {entreTiendas && (
          <label className="mt-[18px] flex items-start gap-[11px] rounded-[9px] border border-[#d5e6f9] bg-[#f5f9fe] p-3.5 [&_input]:mt-[3px] [&_input]:accent-[#0759bd] [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-[#7d92a8] [&_strong]:block [&_strong]:text-xs [&_strong]:text-[#244a75]">
            <input type="checkbox" checked={pago} onChange={(event) => setPago(event.target.checked)} />
            <span>
              <strong>Traspaso bajo pago</strong>
              <small>Disponible para movimientos entre tiendas.</small>
            </span>
          </label>
        )}
      </div>

      <div className="my-[27px] h-px bg-[#eaf0f6]" />

      <div>
        <div className="mb-[22px] flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#687b92]">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e2f0ff] text-xs font-bold text-[#0759bd]">02</div>
          <div>
            <h2>Productos a trasladar</h2>
            <p>La valoración utiliza el precio de almacén por unidad base.</p>
          </div>
        </div>
        <div className="flex items-end gap-2.5 max-[760px]:flex-wrap">
          <label className="flex flex-1 min-w-0 flex-col gap-2 text-xs font-bold text-[#405977] max-[760px]:basis-full [&_select]:h-[45px] [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-[#dce7f2] [&_select]:bg-white [&_select]:px-3 [&_select]:text-xs [&_select]:text-[#304d6b] [&_select:disabled]:bg-[#f5f8fb] [&_select:disabled]:text-[#91a1b2] [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-[#0759bd]">
            <span>Producto</span>
            <select value={productoId} onChange={(event) => setProductoId(event.target.value)} disabled={!origen}>
              <option value="">{origen ? "Selecciona un producto" : "Primero selecciona el origen"}</option>
              {disponibles.map((producto) => (
                <option key={producto.id} value={producto.id}>
                  {producto.codigo} · {producto.nombre} · {producto.detalle}
                </option>
              ))}
            </select>
          </label>
          <label className="flex w-[90px] flex-col gap-2 text-xs font-bold text-[#405977] max-[760px]:flex-1 [&_input]:h-[45px] [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-lg [&_input]:border [&_input]:border-[#dce7f2] [&_input]:bg-white [&_input]:px-3 [&_input]:text-xs [&_input]:text-[#304d6b] [&_input:focus]:outline-2 [&_input:focus]:outline-offset-2 [&_input:focus]:outline-[#0759bd]">
            <span>Cantidad</span>
            <input type="number" min="1" step="1" value={cantidad} onChange={(event) => setCantidad(event.target.value)} />
          </label>
          <button type="button" className="h-[45px] rounded-lg border border-[#d7e7fb] bg-[#eef5ff] px-[15px] text-xs font-bold text-[#0759bd] hover:bg-[#e2efff] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51a3a] max-[760px]:flex-1" onClick={agregar}>
            ＋ Agregar
          </button>
        </div>
        {aviso && <p className="mt-3 text-[11px]! text-[#ac3344]!" role="status">{aviso}</p>}

        <div className="mt-[18px] rounded-[9px] border border-[#e6edf5]">
          {lineas.length === 0 ? (
            <div className="p-[25px_14px] text-center [&>span]:mx-auto [&>span]:mb-2.5 [&>span]:grid [&>span]:h-9 [&>span]:w-9 [&>span]:place-items-center [&>span]:rounded-lg [&>span]:bg-[#edf5ff] [&>span]:text-base [&>span]:text-[#5d8ec4] [&_p]:mt-1 [&_p]:text-[11px] [&_p]:text-[#8b9caf] [&_strong]:block [&_strong]:text-xs [&_strong]:text-[#47617e]">
              <span>▧</span>
              <strong>Aún no agregaste productos</strong>
              <p>Selecciona un producto para comenzar el traspaso.</p>
            </div>
          ) : (
            lineas.map((linea) => {
              const producto = productosDemo.find((item) => item.id === linea.productoId)!;
              return (
                <div className="flex items-center justify-between gap-3 border-b border-[#edf1f6] p-3.5 last:border-b-0 max-[420px]:flex-col max-[420px]:items-start [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-[#8b9caf] [&_strong]:block [&_strong]:text-xs [&_strong]:font-semibold [&_strong]:text-[#172e4c]" key={linea.productoId}>
                  <div>
                    <strong>{producto.nombre}</strong>
                    <small>{producto.codigo} · {producto.detalle}</small>
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px] text-[#8192a5] max-[420px]:w-full max-[420px]:justify-between [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-[21px] [&_button]:text-[#a64a59] [&_button]:hover:text-[#c52d43] [&_strong]:text-[#244a75]">
                    <span>{linea.cantidad} × {dinero.format(preciosDemo[linea.productoId])}</span>
                    <strong>{dinero.format(linea.cantidad * preciosDemo[linea.productoId])}</strong>
                    <button type="button" onClick={() => setLineas(lineas.filter((item) => item.productoId !== linea.productoId))} aria-label={`Quitar ${producto.nombre} ${producto.detalle}`}>×</button>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <p className="mt-[11px] text-[10px]! text-[#91a2b3]!">Los importes se muestran en bolivianos según el precio de almacén vigente.</p>
      </div>
    </section>
  );
}
