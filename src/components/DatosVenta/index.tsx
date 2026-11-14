"use client";
import ListaProductosVenta from "@/components/ListaProductosVenta";
import SelectorProducto from "@/components/SelectorProducto";
import { useVenta } from "@/lib/ventas/contexto";

export default function DatosVenta() {
  const { tienda, setTienda, tipo, setTipo, lineas, setLineas, setClave, setAviso, tiendas, puedePrecioMayorista, productos, existencias, precios } = useVenta();
  return (
    <section className="mb-5 rounded-[14px] border border-[#e4ecef] bg-white p-7 shadow-[0_3px_12px_#183a4910] max-[760px]:p-5 [&_p]:text-xs">
      <div>
        <div className="mb-[22px] flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#687b92]">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e2f0ff] text-xs font-bold text-[#0759bd]">01</div>
          <div>
            <h2>Tienda y productos</h2>
            <p>Solo se muestran productos disponibles con precio vigente.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
          <label className="flex flex-col gap-2 text-xs font-bold text-[#405977] [&_select]:h-[45px] [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-[#dce7f2] [&_select]:bg-white [&_select]:px-3 [&_select]:text-xs [&_select]:text-[#304d6b] [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-[#0759bd]">
            <span>Tienda</span>
            <select
              value={tienda}
              onChange={(e) => {
                setTienda(e.target.value);
                setLineas([]);
                setClave("");
              }}
            >
              <option value="">Selecciona una tienda</option>
              {tiendas.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs font-bold text-[#405977] [&_select]:h-[45px] [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-[#dce7f2] [&_select]:bg-white [&_select]:px-3 [&_select]:text-xs [&_select]:text-[#304d6b] [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-[#0759bd]">
            <span>Tipo de precio</span>
            <select
              value={tipo}
              onChange={(e) => {
                setTipo(e.target.value as "public" | "wholesale");
              }}
            >
              <option value="public">Público</option>
              {puedePrecioMayorista && <option value="wholesale">Mayorista</option>}
            </select>
          </label>
        </div>
        <SelectorProducto
          key={`${tienda}:${tipo}`}
          tienda={tienda}
          tipo={tipo}
          productos={productos}
          existencias={existencias}
          precios={precios}
          lineas={lineas}
          alAgregar={(linea) => {
            setLineas((actual) => [...actual, linea]);
            setClave("");
            setAviso("");
          }}
        />
        <ListaProductosVenta />
      </div>
    </section>
  );
}
