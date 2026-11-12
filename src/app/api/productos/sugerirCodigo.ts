/** Devuelve el siguiente código numérico, o null si aún no hay códigos válidos. */
export function sugerirCodigo(codigos: readonly string[]): string | null {
  let mayor: bigint | null = null;

  for (const codigo of codigos) {
    const valor = codigo.trim();
    if (!/^\d+$/.test(valor)) continue;
    const numero = BigInt(valor);
    if (mayor === null || numero > mayor) mayor = numero;
  }

  return mayor === null ? null : (mayor + BigInt(1)).toString();
}
