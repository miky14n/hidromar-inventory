export type Producto = { id: string; codigo: string; nombre: string; detalle: string; familia: string; grupo: string; subgrupo?: string; marca?: string; modelo?: string; material?: string; medida?: string; potencia?: string; unidad: string; activo: boolean };
export type Ubicacion = { id: string; nombre: string; tipo: string };
export type Existencia = { productoId: string; ubicacionId: string; cantidad: number };
export type Inventario = { productos: Producto[]; ubicaciones: Ubicacion[]; existencias: Existencia[] };
export type Traspaso = { id: string; fecha: string; origen: string; destino: string; estado: string; pago: boolean; lineas: { nombre: string; codigo: string; detalle: string; cantidad: number; precio: number }[] };

