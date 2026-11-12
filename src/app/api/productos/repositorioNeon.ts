import "server-only";
import { getPool } from "@/app/api/_lib/db";
import type { RepositorioPrecios } from "./dominio";
export const repositorioPreciosNeon: RepositorioPrecios = {
  async actualizar(id, campos) {
    const pool = getPool(); let client;
    try {
      client = await pool.connect(); await client.query("BEGIN"); await client.query("SELECT pg_advisory_xact_lock(72134001)");
      if (!(await client.query("SELECT id FROM product WHERE id=$1 AND active", [id])).rows.length) throw new Error("Producto no disponible");
      for (const [tipo, precio] of campos) {
        if (!precio) continue;
        await client.query("UPDATE product_price SET valid_to=now() WHERE product_id=$1 AND price_type_id=(SELECT id FROM price_type WHERE code=$2) AND currency='BOB' AND valid_from < now() AND (valid_to IS NULL OR valid_to > now())", [id, tipo]);
        const inserted = await client.query("INSERT INTO product_price(product_id,price_type_id,currency,amount_per_base_unit,valid_from) SELECT $1,id,'BOB',$2,now() FROM price_type WHERE code=$3 RETURNING id", [id, precio, tipo]);
        if (!inserted.rows.length) throw new Error("Tipo de precio no configurado");
      }
      await client.query("COMMIT");
    } catch (error) { if (client) await client.query("ROLLBACK"); throw error; }
    finally { client?.release(); await pool.end(); }
  },
};
