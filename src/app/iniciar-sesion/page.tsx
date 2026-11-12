import Link from "next/link";
import InicioSesion from "@/components/InicioSesion";

export default function IniciarSesionPage() {
  return <main className="login-page"><section className="login-brand-panel"><Link href="/" className="login-brand"><span className="login-brand-mark">H<span>.</span></span><span><strong>HIDROMAR</strong><small>INVENTARIO &amp; GESTIÓN</small></span></Link><div className="login-brand-content"><span className="login-brand-kicker"><span /> TU OPERACIÓN EN ORDEN</span><h1>Todo comienza<br />con una buena<br />gestión<span>.</span></h1><p>Un espacio para mantener tus productos y existencias organizados.</p><div className="login-brand-divider" /><span className="login-brand-foot">INVENTARIO · TIENDAS · ALMACÉN</span></div><div className="login-orbit login-orbit-one" aria-hidden="true"/><div className="login-orbit login-orbit-two" aria-hidden="true"/><div className="login-panel-footer">HIDROMAR <span>·</span> Gestión de inventario</div></section><InicioSesion /></main>;
}
