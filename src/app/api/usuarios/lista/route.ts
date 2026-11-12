import { api } from "@/app/api/_lib/http";
import { listarUsuarios } from "../casosUso";
import { repositorioUsuarios } from "../repositorioNeon";
export async function GET(request: Request) { return api("usuarios:gestionar", request, async a => ({ usuarios: await listarUsuarios(repositorioUsuarios), perfilId: a.perfilId })); }
