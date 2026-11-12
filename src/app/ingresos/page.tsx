"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosIngresos } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import FormularioUbicacion from "@/components/FormularioUbicacion";
import RegistroMercaderia from "@/components/RegistroMercaderia";

export default function IngresosPage() {
  const { datos, error } = useDatos<DatosIngresos>("/api/ingresos");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, productos, ubicaciones, codigoSugerido } = datos;
  return <div className="shell"><Navegacion actual="ingresos" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Inventario <span className="crumb">/</span> </span><strong>Ingreso de mercadería</strong></span><span className="top-tag">GESTIÓN DE INVENTARIO</span></header><div className="content">          <div className="heading">
            <div>
              <div className="eyebrow">
                <span /> INVENTARIO
              </div>
              <h1>Ingreso de mercadería</h1>
              <p>
                Registra productos nuevos o actualiza las existencias de tu
                inventario.
              </p>
            </div>
            <div className="heading-icon">↙</div>
          </div>
          {ubicaciones.length === 0 && (
            <div className="notice">
              <span className="notice-icon">i</span>
              <div>
                <strong>No hay ubicaciones registradas</strong>
                <p>
                  Es necesario registrar al menos una tienda o almacén antes de
                  ingresar mercadería.
                </p>
              </div>
            </div>
          )}
<FormularioUbicacion />
          <RegistroMercaderia codigoSugerido={codigoSugerido} productos={productos} ubicaciones={ubicaciones} /><footer>HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
