import type {
  LineaTraspaso,
  RepositorioTraspaso,
  ResultadoTraspaso,
} from "./dominio";

export async function crearTraspasoCasoUso(
  usuario: string,
  origen: string,
  destino: string,
  pago: boolean,
  lineas: LineaTraspaso[],
  repo: RepositorioTraspaso,
): Promise<ResultadoTraspaso> {
  if (
    !/^\d+$/.test(origen) ||
    !/^\d+$/.test(destino) ||
    origen === destino ||
    !Array.isArray(lineas) ||
    !lineas.length ||
    lineas.length > 100 ||
    typeof pago !== "boolean" ||
    lineas.some(
      (l) =>
        !l ||
        !/^\d+$/.test(l.productoId) ||
        !Number.isSafeInteger(l.cantidad) ||
        l.cantidad <= 0,
    ) ||
    new Set(lineas.map((l) => l.productoId)).size !== lineas.length
  )
    return {
      ok: false,
      mensaje: "Comprueba las ubicaciones y cantidades del traspaso.",
    };
  try {
    return await repo.transaccion(async (tx) => {
      if (!(await tx.ubicacionesValidas(origen, destino, pago)))
        throw new Error("Ubicación o modalidad inválida");
      const id = await tx.crear(usuario, origen, destino, pago);
      for (const linea of lineas) {
        const precio = await tx.obtenerPrecio(linea.productoId);
        if (
          !precio ||
          (await tx.existencia(linea.productoId, origen)) < linea.cantidad
        )
          throw new Error("Precio o existencias insuficientes");
        await tx.registrarSalida(
          id,
          precio.presentacion,
          linea.productoId,
          origen,
          linea.cantidad,
          precio.precio,
        );
      }
      return {
        ok: true,
        mensaje: `Traspaso ${id} registrado; recepción pendiente.`,
      };
    });
  } catch {
    return {
      ok: false,
      mensaje:
        "No se pudo registrar. Comprueba las existencias y el precio de almacén vigente.",
    };
  }
}

export async function confirmarTraspasoCasoUso(
  usuario: string,
  id: string,
  repo: RepositorioTraspaso,
): Promise<ResultadoTraspaso> {
  if (!/^\d+$/.test(id))
    return {
      ok: false,
      mensaje: "No tienes permiso o el traspaso no es válido.",
    };
  try {
    return await repo.transaccion(async (tx) => {
      const destino = await tx.destinoPendiente(id);
      if (!destino) throw new Error("Traspaso no pendiente");
      await tx.registrarRecepcion(id, destino, usuario);
      return { ok: true, mensaje: `Recepción del traspaso ${id} confirmada.` };
    });
  } catch {
    return {
      ok: false,
      mensaje:
        "No se pudo confirmar el traspaso. Actualiza la página y vuelve a intentarlo.",
    };
  }
}
