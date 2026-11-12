"use client";
import { useActionState, type ReactNode } from "react";
import { registrarUbicacion } from "@/lib/api/ingresos";
function Field({ label, children }: { label: string; children: ReactNode }) { return <label className="field"><span>{label}</span>{children}</label>; }
export default function FormularioUbicacion() {
 const [estadoUbicacion, accionUbicacion, guardandoUbicacion] = useActionState(registrarUbicacion, { mensaje: "", ok: false });
 return (
          <details
            className="panel"
            style={{ padding: "1rem", marginBottom: "1rem" }}
          >
            <summary>Registrar una tienda o almacén</summary>
            <form action={accionUbicacion} className="grid">
              <Field label="Nombre *">
                <input name="nombre" required maxLength={150} />
              </Field>
              <Field label="Tipo *">
                <select name="tipo" required defaultValue="">
                  <option value="">Selecciona el tipo</option>
                  <option value="store">Tienda</option>
                  <option value="warehouse">Almacén</option>
                </select>
              </Field>
              <button className="primary" disabled={guardandoUbicacion}>
                Guardar ubicación
              </button>
              {estadoUbicacion.mensaje && (
                <p role="status">{estadoUbicacion.mensaje}</p>
              )}
            </form>
          </details>
 );
}
