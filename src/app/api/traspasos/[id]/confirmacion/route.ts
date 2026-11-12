import { api, cadena } from "@/app/api/_lib/http";
import { confirmarTraspaso } from "@/app/api/traspasos/operaciones";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return api("traspasos:operar", request, async (acceso) => confirmarTraspaso(acceso, cadena((await params).id)));
}
