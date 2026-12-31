import { camposFicha, type FichaProducto, type RepositorioAjusteInventario, type RepositorioFicha, type RepositorioPrecios, type TipoPrecioVenta } from "./dominio";

export async function ajustarInventarioCasoUso(usuario: string, producto: string, ubicacion: string, cantidad: string, sentido: string, repo: RepositorioAjusteInventario) {
  const idValido = (id: string) => /^[1-9]\d{0,18}$/.test(id) && BigInt(id) <= BigInt("9223372036854775807");
  if (!idValido(producto) || !idValido(ubicacion)) return { ok: false, mensaje: "Selecciona un producto y una ubicación válidos." };
  if (!/^(?:0|[1-9]\d{0,13})(?:\.\d{1,4})?$/.test(cantidad) || Number(cantidad) <= 0 || !["sumar", "restar"].includes(sentido)) {
    return { ok: false, mensaje: "Indica una cantidad positiva con hasta cuatro decimales." };
  }
  try {
    const resultado = await repo.ajustar(usuario, producto, ubicacion, sentido === "restar" ? `-${cantidad}` : cantidad);
    const mensajes = {
      guardado: "Existencias actualizadas.",
      producto: "El producto no está activo o no existe.",
      unidad: "Confirma la unidad de inventario en la ficha antes de ajustar cantidades.",
      ubicacion: "La tienda o el almacén seleccionado no está disponible.",
      saldo: "La cantidad a restar supera el saldo disponible en esa ubicación.",
    };
    return { ok: resultado === "guardado", mensaje: mensajes[resultado] };
  } catch {
    return { ok: false, mensaje: "No se pudo ajustar el inventario." };
  }
}
export async function actualizarPreciosCasoUso(id: string, publico: string, mayorista: string, repo: RepositorioPrecios) {
  const campos: readonly (readonly [TipoPrecioVenta, string])[] = [["public", publico.trim()], ["wholesale", mayorista.trim()]];
  const formato = /^(?:0|[1-9]\d{0,13})(?:\.\d{1,4})?$/;
  if (!/^\d+$/.test(id) || !campos.some(([, v]) => v) || campos.some(([, v]) => v && !formato.test(v))) return { ok: false, mensaje: "Selecciona el producto e indica al menos un precio válido." };
  try { await repo.actualizar(id, campos); return { ok: true, mensaje: "Precios guardados correctamente." }; }
  catch { return { ok: false, mensaje: "No se pudieron guardar los precios." }; }
}

export async function editarFichaCasoUso(id: string, ficha: FichaProducto, repo: RepositorioFicha) {
  const error = (mensaje: string) => ({ ok: false, mensaje });
  if (!/^[1-9]\d{0,18}$/.test(id) || BigInt(id) > BigInt("9223372036854775807")) return error("Producto inválido.");
  if (!ficha.nombre || camposFicha.some((campo) => ficha[campo].length > 150)) return error("Indica el nombre del producto. Cada campo admite hasta 150 caracteres.");
  if (ficha.potencia && (!/^\d{1,8}(?:\.\d{1,4})?$/.test(ficha.potencia) || Number(ficha.potencia) <= 0)) return error("Indica una potencia positiva con hasta cuatro decimales.");
  if ((ficha.grupo || ficha.subgrupo) && !ficha.familia || ficha.subgrupo && !ficha.grupo) return error("Para indicar un subgrupo, completa la familia y el grupo. Para indicar un grupo, completa la familia.");
  const nombres = ficha.caracteristicas.map(([nombre]) => nombre.toLowerCase());
  if (nombres.length > 100 || new Set(nombres).size !== nombres.length ||
      nombres.some((nombre) => !nombre || nombre.length > 150 || ["brand", "model", "model_series", "material"].includes(nombre)) ||
      ficha.caracteristicas.some(([, valor]) => !valor || valor.length > 500)) return error("Completa cada característica con un nombre único y un valor. Marca, modelo y material tienen campos propios.");
  try {
    const resultado = await repo.editar(id, ficha);
    if (resultado === "unidad-en-uso") return error("La unidad actual ya tiene movimientos, precios, costos o presentaciones. Cambiarla requiere revisar las cantidades y valores registrados.");
    if (resultado === "no-encontrado") return error("Producto no encontrado.");
    return { ok: true, mensaje: "Ficha guardada correctamente." };
  } catch {
    return error("No se pudo guardar la ficha.");
  }
}
