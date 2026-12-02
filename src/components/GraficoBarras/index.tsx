type Dato = { nombre: string; total: string };

export default function GraficoBarras({
  titulo,
  descripcion,
  datos,
}: {
  titulo: string;
  descripcion: string;
  datos: Dato[];
}) {
  const maximo = Math.max(0, ...datos.map((d) => Number(d.total)));
  return (
    <section className="mb-[18px] min-w-0 rounded-[22px] border border-[#dce6f0] bg-white p-7 shadow-[0_8px_28px_#123b680a] max-[600px]:p-5">
      <div className="mb-5 flex items-start justify-between gap-[15px] max-[600px]:flex-col [&_h2]:my-1.5! [&_h2]:text-[19px]! [&_h2]:font-bold [&_p]:my-1.5! [&_p]:text-[13px]! [&_p]:leading-normal! [&_p]:text-[#526b85]!">
        <div>
          <span className="text-[11px] font-extrabold tracking-[.09em] text-hidro-azul">ANÁLISIS</span>
          <h2>{titulo}</h2>
          <p>{descripcion}</p>
        </div>
      </div>
      {datos.length === 0 ? (
        <p className="py-5 text-center text-[13px]! text-[#526b85]!">No hay datos para mostrar con estos filtros.</p>
      ) : (
        <div className="grid gap-4">
          {datos.map((d, i) => (
            <div className="min-w-0" key={`${d.nombre}-${i}`}>
              <div className="flex justify-between gap-2.5 text-sm text-[#405b76]">
                <span className="[overflow-wrap:anywhere]">{d.nombre}</span>
                <strong className="whitespace-nowrap text-[#173e6c]">
                  Bs {Number(d.total).toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </strong>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-[9px] bg-[#eaf1f8]">
                <div
                  className="h-full rounded-[9px] bg-hidro-azul"
                  style={{
                    width: `${maximo > 0 ? (Math.max(0, Number(d.total)) / maximo) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
