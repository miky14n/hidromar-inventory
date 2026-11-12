"use client";
import {
  createContext,
  useContext,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { TiendaCaja } from "@/lib/tipos/caja";
import { abrirCaja, cerrarCaja } from "@/lib/api/caja";

function useEstadoCaja(tiendas: TiendaCaja[]) {
  const router = useRouter();
  const [tiendaId, setTiendaId] = useState("");
  const [inicial, setInicial] = useState("");
  const [contado, setContado] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [pendiente, iniciar] = useTransition();
  const tienda = tiendas.find((t) => t.id === tiendaId);
  const esperado = tienda?.sesionId
    ? Number(tienda.montoInicial) +
      Number(tienda.ingresos) -
      Number(tienda.salidas)
    : 0;
  const conteo =
    contado.trim() !== "" && /^(?:0|[1-9]\d{0,15})(?:\.\d{1,2})?$/.test(contado)
      ? Number(contado)
      : null;
  function cambiarTienda(id: string) {
    setTiendaId(id);
    setInicial("");
    setContado("");
    setMensaje("");
    setConfirmando(false);
  }
  function abrir() {
    iniciar(async () => {
      const r = await abrirCaja(tiendaId, inicial);
      setMensaje(r.mensaje);
      if (r.ok) {
        setInicial("");
        router.refresh();
      }
    });
  }
  function cerrar() {
    if (!tienda?.sesionId) return;
    iniciar(async () => {
      const r = await cerrarCaja(tienda.sesionId!, contado);
      setMensaje(r.mensaje);
      if (r.ok) {
        setConfirmando(false);
        setContado("");
        router.refresh();
      }
    });
  }
  return {
    tiendas,
    tiendaId,
    tienda,
    inicial,
    setInicial,
    contado,
    setContado,
    mensaje,
    confirmando,
    setConfirmando,
    pendiente,
    esperado,
    conteo,
    cambiarTienda,
    abrir,
    cerrar,
  };
}
type EstadoCaja = ReturnType<typeof useEstadoCaja>;
const Contexto = createContext<EstadoCaja | null>(null);
export function useCaja() {
  const estado = useContext(Contexto);
  if (!estado) throw new Error("Falta el contexto de caja");
  return estado;
}
export default function ContextoCaja({
  tiendas,
  children,
}: {
  tiendas: TiendaCaja[];
  children: ReactNode;
}) {
  const estado = useEstadoCaja(tiendas);
  return <Contexto.Provider value={estado}>{children}</Contexto.Provider>;
}
