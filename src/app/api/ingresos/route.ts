import { api, leerFormulario } from "@/app/api/_lib/http";
import { obtenerProductos, obtenerUbicaciones } from "@/app/api/inventario/consultas";
import { sugerirCodigo } from "@/app/api/productos/sugerirCodigo";
import { registrarIngreso } from "@/app/api/ingresos/operaciones";
export async function GET(request: Request) { return api("ingresos:gestionar", request, async (a) => { const [productos, ubicaciones] = await Promise.all([obtenerProductos(), obtenerUbicaciones()]); return { rol:a.rol, productos, ubicaciones, codigoSugerido:sugerirCodigo(productos.map((p) => p.codigo)) }; }); }
export async function POST(request: Request) { return api("ingresos:gestionar", request, async (acceso) => registrarIngreso(acceso, {ok:false,mensaje:""}, await leerFormulario(request))); }
