import { api, SolicitudInvalida } from "@/app/api/_lib/http";
import { consultarReportes } from "./casosUso";
import { repositorioReportes } from "./repositorioNeon";

export async function GET(request: Request) {
  return api("reportes:financieros", request, async (acceso) => {
    const p = new URL(request.url).searchParams;
    function fecha(nombre: string) {
      const valor = p.get(nombre) || null;
      if (valor && (!/^\d{4}-\d{2}-\d{2}$/.test(valor) || Number.isNaN(Date.parse(valor)) || new Date(valor).toISOString().slice(0, 10) !== valor)) throw new SolicitudInvalida();
      return valor;
    }
    function identificador(nombre: string) {
      const valor = p.get(nombre) || null;
      if (valor && !/^[1-9]\d{0,17}$/.test(valor)) throw new SolicitudInvalida();
      return valor;
    }
    function pagina(nombre: string) {
      const valor = p.get(nombre) || "1";
      if (!/^[1-9]\d{0,4}$/.test(valor)) throw new SolicitudInvalida();
      return Number(valor);
    }
    let desde = fecha("desde"), hasta = fecha("hasta");
    const periodo = p.get("periodo") || "todos";
    if (!["todos", "dia", "semana", "mes", "trimestre", "semestre", "anio"].includes(periodo)) throw new SolicitudInvalida();
    if (periodo !== "todos") {
      const partes = new Intl.DateTimeFormat("en-CA", { timeZone: "America/La_Paz", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
      const numero = (tipo: string) => Number(partes.find(parte => parte.type === tipo)?.value);
      const hoy = new Date(Date.UTC(numero("year"), numero("month") - 1, numero("day")));
      const inicio = new Date(hoy);
      if (periodo === "semana") inicio.setUTCDate(hoy.getUTCDate() - ((hoy.getUTCDay() + 6) % 7));
      if (periodo === "mes") inicio.setUTCDate(1);
      if (periodo === "trimestre") { inicio.setUTCDate(1); inicio.setUTCMonth(Math.floor(hoy.getUTCMonth() / 3) * 3); }
      if (periodo === "semestre") { inicio.setUTCDate(1); inicio.setUTCMonth(Math.floor(hoy.getUTCMonth() / 6) * 6); }
      if (periodo === "anio") { inicio.setUTCDate(1); inicio.setUTCMonth(0); }
      desde = inicio.toISOString().slice(0, 10); hasta = hoy.toISOString().slice(0, 10);
    }
    const vendedor = (p.get("vendedor") || "").trim();
    if (vendedor.length > 100) throw new SolicitudInvalida();
    if (desde && hasta && desde > hasta) throw new SolicitudInvalida();
    const reportes = await consultarReportes(repositorioReportes, { desde, hasta, ubicacion: identificador("ubicacion"), vendedor: vendedor || null, paginaVentas: pagina("ventas"), paginaInventario: pagina("inventario") });
    return { rol: acceso.rol, reportes };
  });
}
