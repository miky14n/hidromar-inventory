import type { Actor, SolicitudVenta, ResultadoVenta, RepositorioVenta } from "./dominio";

export function obtenerTiendaHabitual(repositorio: RepositorioVenta, perfilId: string, rol: Actor["rol"]) {
  return rol === "seller" ? repositorio.tiendaHabitual(perfilId) : Promise.resolve(null);
}

/** Reglas de venta: no depende de HTTP, Next.js ni de un controlador de base de datos. */
export async function registrarVentaCasoUso(actor: Actor, solicitud: SolicitudVenta, repositorio: RepositorioVenta): Promise<ResultadoVenta> {
  const { tienda, metodo, clave, lineas } = solicitud;
  if (!/^\d+$/.test(tienda) || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(clave) || metodo !== "cash" || !Array.isArray(lineas) || lineas.length < 1 || lineas.length > 100 || lineas.some((l) => !l || !/^\d+$/.test(l.productoId) || !Number.isSafeInteger(l.cantidad) || l.cantidad < 1 || l.cantidad > 100000000 || !["public", "wholesale"].includes(l.tipo) || !/^(?:0|[1-9]\d{0,13})(?:\.\d{1,4})?$/.test(l.precio)) || new Set(lineas.map((l) => l.productoId)).size !== lineas.length)
    return { ok: false, mensaje: "Revisa la tienda, el medio de pago y los productos." };
  if (lineas.some((l) => l.tipo === "wholesale") && actor.rol === "seller") return { ok: false, mensaje: "Solo un administrador puede aplicar el precio mayorista." };
  try {
    return await repositorio.transaccion(async (tx) => {
      const anterior = await tx.ventaExistente(clave);
      if (anterior) return { ok: true, mensaje: `La venta ${anterior} ya fue registrada.` };
      if (!await tx.tiendaActiva(tienda)) throw new Error("Tienda no disponible");
      const caja = await tx.cajaAbierta(tienda, actor.perfilId);
      if (!caja) return { ok: false, mensaje: "Abre tu caja en esta tienda antes de confirmar la venta en efectivo." };
      const venta = await tx.crearVenta(tienda, actor.perfilId, clave);
      for (const linea of lineas) {
        const producto = await tx.obtenerPrecio(linea.productoId, linea.tipo);
        if (!producto || !await tx.preciosIguales(producto.precio, linea.precio)) throw new Error("Precio inválido o modificado");
        if (await tx.obtenerExistencia(linea.productoId, tienda) < linea.cantidad) throw new Error("Existencias insuficientes");
        await tx.guardarLinea(venta, producto.presentacion, linea.productoId, tienda, linea.cantidad, producto.precio);
      }
      const total = await tx.calcularTotal(venta);
      if (Number(total) <= 0) throw new Error("El total debe ser mayor a cero");
      await tx.guardarCobro(venta, caja, metodo, total);
      return { ok: true, mensaje: `Venta ${venta} registrada por Bs ${total}.` };
    });
  } catch (error) {
    console.error("Error al registrar venta", error instanceof Error ? error.message : "Error desconocido");
    return { ok: false, mensaje: "No se pudo registrar la venta. Comprueba los precios y las existencias e inténtalo de nuevo." };
  }
}

export async function consultarHistorialVentas(repositorio: import("./dominio").RepositorioHistorialVentas, pagina: number) {
  if (!Number.isSafeInteger(pagina) || pagina < 1 || pagina > 10000) return { ok: false as const, mensaje: "Página inválida." };
  return { ok: true as const, ...await repositorio.listar(pagina) };
}
