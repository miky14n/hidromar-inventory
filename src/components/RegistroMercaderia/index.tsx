"use client";

import { useActionState, useState, type ReactNode } from "react";
import type { Producto, Ubicacion } from "@/lib/tipos/inventario";
import { registrarIngreso } from "@/lib/api/ingresos";

type Mode = "nuevo" | "existente";
function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}
export default function RegistroMercaderia({
  codigoSugerido = null,
  productos,
  ubicaciones,
}: {
  codigoSugerido?: string | null;
  productos: Producto[];
  ubicaciones: Ubicacion[];
}) {
  const [mode, setMode] = useState<Mode>("nuevo");
  const [estado, accion, pendiente] = useActionState(registrarIngreso, {
    mensaje: "",
    ok: false,
  });
  return (
    <>
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2>¿Qué deseas registrar?</h2>
                <p>Selecciona una opción para continuar.</p>
              </div>
              <span className="step">01 / INGRESO</span>
            </div>
            <div className="choices">
              <button
                type="button"
                className={`choice ${mode === "nuevo" ? "selected" : ""}`}
                onClick={() => setMode("nuevo")}
                aria-pressed={mode === "nuevo"}
              >
                <span className="choice-icon">＋</span>
                <span>
                  <strong>Nuevo producto</strong>
                  <small>
                    Agrega un producto al catálogo e ingresa su stock inicial.
                  </small>
                </span>
                <span className="radio" />
              </button>
              <button
                type="button"
                className={`choice ${mode === "existente" ? "selected" : ""}`}
                onClick={() => setMode("existente")}
                aria-pressed={mode === "existente"}
              >
                <span className="choice-icon">▤</span>
                <span>
                  <strong>Producto existente</strong>
                  <small>
                    Registra la llegada de más unidades de un producto.
                  </small>
                </span>
                <span className="radio" />
              </button>
            </div>
          </section>
          <form className="panel form-panel" action={accion} key={mode}>
            <input type="hidden" name="mode" value={mode} />
            <div className="section-title">
              <div className="section-number">01</div>
              <div>
                <h2>
                  {mode === "nuevo"
                    ? "Datos del producto"
                    : "Seleccionar producto"}
                </h2>
                <p>
                  {mode === "nuevo"
                    ? "Completa la información para agregarlo al catálogo."
                    : "Busca el producto al que deseas agregar existencias."}
                </p>
              </div>
            </div>
            {mode === "nuevo" ? (
              <div className="grid">
                <Field label="Nombre del producto *">
                  <input
                    name="name"
                    required
                    placeholder="Ej. Bomba de agua 1 HP"
                  />
                </Field>
                <Field
                  label="Código comercial *"
                  hint={
                    codigoSugerido
                      ? "Código sugerido según el mayor existente. Puedes modificarlo."
                      : "Aún no hay códigos numéricos: ingresa el primero."
                  }
                >
                  <input
                    name="commercial_code"
                    required
                    defaultValue={codigoSugerido ?? ""}
                    placeholder="Ingresa el código"
                  />
                </Field>
                <Field label="Familia *">
                  <input name="family" required placeholder="Ej. Bombas" />
                </Field>
                <Field label="Grupo *">
                  <input
                    name="product_group"
                    required
                    placeholder="Ej. Bombas de agua"
                  />
                </Field>
                <Field label="Subgrupo *">
                  <input
                    name="subgroup"
                    required
                    placeholder="Ej. Centrífugas"
                  />
                </Field>
                <Field label="Unidad base *">
                  <input name="base_unit" required placeholder="Ej. Pieza" />
                </Field>
                <Field label="Medida">
                  <input name="size_text" placeholder="Ej. 1/2 pulgadas" />
                </Field>
              </div>
            ) : (
              <Field label="Producto *">
                <select name="product_id" required defaultValue="">
                  <option value="">Selecciona un producto</option>
                  {productos
                    .filter((p) => p.activo)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.codigo} · {p.nombre} · {p.detalle}
                      </option>
                    ))}
                </select>
              </Field>
            )}
            <div className="divider" />
            <div className="section-title">
              <div className="section-number">02</div>
              <div>
                <h2>
                  {mode === "nuevo" ? "Ingreso inicial" : "Detalle del ingreso"}
                </h2>
                <p>Indica la cantidad y el destino de la mercadería.</p>
              </div>
            </div>
            <div className="grid">
              <Field label="Cantidad *">
                <input
                  name="quantity_base"
                  type="number"
                  min="0.0001"
                  step="0.0001"
                  required
                  placeholder="0"
                />
              </Field>
              <Field label="Tienda o almacén de destino *">
                <select name="location_id" required defaultValue="">
                  <option value="">Selecciona ubicación</option>
                  {ubicaciones.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nombre}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Costo por unidad base (Bs) *">
                <input
                  name="unit_cost_base"
                  type="number"
                  min="0"
                  step="0.0001"
                  required
                  placeholder="0,00"
                />
              </Field>
              <Field
                label="Precio de almacén por unidad base (Bs)"
                hint="Opcional; si se indica, actualiza el precio vigente."
              >
                <input
                  name="warehouse_price"
                  type="number"
                  min="0"
                  step="0.0001"
                  placeholder="0,00"
                />
              </Field>
              <Field label="Referencia">
                <input
                  name="reference"
                  placeholder="Ej. Número de comprobante"
                />
              </Field>
            </div>
            <div className="grid">
              <Field
                label="Precio público por unidad (Bs)"
                hint="Opcional; actualiza el precio de venta vigente."
              >
                <input
                  name="public_price"
                  type="number"
                  min="0"
                  step="0.0001"
                  placeholder="0,00"
                />
              </Field>
              <Field
                label="Precio mayorista por unidad (Bs)"
                hint="Opcional; actualiza el precio mayorista vigente."
              >
                <input
                  name="wholesale_price"
                  type="number"
                  min="0"
                  step="0.0001"
                  placeholder="0,00"
                />
              </Field>
            </div>
            <div className="form-footer">
              <span>* Campos obligatorios</span>
              <button
                className="primary"
                type="submit"
                disabled={pendiente || ubicaciones.length === 0}
              >
                {pendiente ? "Guardando…" : "Registrar ingreso"} <span>→</span>
              </button>
            </div>
            {estado.mensaje && (
              <p className="feedback" role="status">
                {estado.mensaje}
              </p>
            )}
          </form>
    </>
  );
}
