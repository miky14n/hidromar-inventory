import { api } from "@/app/api/_lib/http";
import { obtenerHistorialTraspasos } from "@/app/api/inventario/consultas";
export async function GET(request: Request) { return api("traspasos:operar", request, async (a) => ({rol:a.rol,registros:await obtenerHistorialTraspasos()})); }
