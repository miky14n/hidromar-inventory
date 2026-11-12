import { api } from "@/app/api/_lib/http";
import { obtenerCajas } from "@/app/api/caja/consultas";
import { tienePermiso } from "@/app/api/_lib/permisos";
export async function GET(request: Request) { return api("caja:operar", request, async (a) => ({ rol:a.rol, ...await obtenerCajas(a.perfilId,tienePermiso(a.rol,"caja:gestionar")) })); }
