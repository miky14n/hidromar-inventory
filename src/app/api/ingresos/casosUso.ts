import type { DatosIngreso, RepositorioIngresos, ResultadoIngreso } from "./dominio";

export async function registrarUbicacionCasoUso(nombre: string, tipo: string, repo: RepositorioIngresos): Promise<ResultadoIngreso> {
  nombre = nombre.trim();
  if (!nombre || nombre.length > 150 || !["store", "warehouse"].includes(tipo)) return { ok: false, mensaje: "Indica un nombre y tipo de ubicación válidos." };
  try { return await repo.transaccion(async (tx) => {
    if (await tx.existeUbicacion(nombre)) return { ok: false, mensaje: "Ya existe una ubicación con ese nombre." };
    await tx.crearUbicacion(nombre, tipo);
    return { ok: true, mensaje: "Ubicación registrada correctamente." };
  }); } catch { return { ok: false, mensaje: "No se pudo registrar la ubicación." }; }
}

export async function registrarIngresoCasoUso(usuario: string, datos: DatosIngreso, repo: RepositorioIngresos): Promise<ResultadoIngreso> {
  const valor = (campo: string) => (datos[campo] ?? "").trim();
  const modo = valor("mode"), cantidad = valor("quantity_base"), costo = valor("unit_cost_base");
  const ubicacion = valor("location_id");
  const registrarStock = modo === "existente" || Boolean(cantidad || ubicacion || costo);
  const numero = /^(?:0|[1-9]\d{0,13})(?:\.\d{1,4})?$/;
  if (!["nuevo", "existente"].includes(modo)) return { ok: false, mensaje: "Selecciona un tipo de registro válido." };
  if (registrarStock && (!numero.test(cantidad) || Number(cantidad) <= 0 || !numero.test(costo))) return { ok: false, mensaje: "Indica una cantidad positiva y un costo válido para registrar existencias." };
  if (["warehouse_price", "public_price", "wholesale_price"].some((campo) => valor(campo) && !numero.test(valor(campo)))) return { ok: false, mensaje: "Indica precios válidos." };
  if (registrarStock && !/^\d+$/.test(ubicacion)) return { ok: false, mensaje: "Selecciona una ubicación existente." };
  if (modo === "nuevo" && !valor("name")) return { ok: false, mensaje: "Indica el nombre del producto." };
  if (modo === "nuevo" && ["name", "family", "product_group", "subgroup", "base_unit"].some((c) => valor(c).length > 150)) return { ok: false, mensaje: "Los campos de la ficha admiten hasta 150 caracteres." };
  if (modo === "nuevo" && registrarStock && !valor("base_unit")) return { ok: false, mensaje: "Indica la unidad de medida para registrar existencias." };
  if (modo === "nuevo" && valor("commercial_code").length > 150) return { ok: false, mensaje: "El código del producto admite hasta 150 caracteres." };
  if (modo === "existente" && !/^\d+$/.test(valor("product_id"))) return { ok: false, mensaje: "Selecciona un producto." };
  if (modo === "existente" && valor("base_unit").length > 150) return { ok: false, mensaje: "Indica una unidad de medida válida." };
  try { return await repo.transaccion(async (tx) => {
    if (registrarStock && !await tx.ubicacionActiva(ubicacion)) throw new Error("Ubicación no disponible");
    const producto = modo === "nuevo" ? await tx.crearProducto(datos) : valor("product_id");
    if (modo === "existente" && !await tx.productoActivo(producto)) throw new Error("Producto no disponible");
    if (modo === "existente" && !await tx.confirmarUnidad(producto, valor("base_unit"))) return { ok: false, mensaje: "Indica la unidad de medida del producto antes de registrar el ingreso." };
    for (const [campo, tipo] of [["warehouse_price", "warehouse"], ["public_price", "public"], ["wholesale_price", "wholesale"]] as const) {
      if (valor(campo)) await tx.actualizarPrecio(producto, tipo, valor(campo));
    }
    if (registrarStock) await tx.registrarEntrada(usuario, producto, datos);
    return { ok: true, mensaje: registrarStock ? "Ingreso registrado correctamente." : "Producto registrado correctamente." };
  }); } catch { return { ok: false, mensaje: "No se pudo registrar el ingreso. Verifica los datos e inténtalo nuevamente." }; }
}
