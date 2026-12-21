import { TAX_RATE, VAT_RATE, NET_FACTOR } from "@/lib/site-config"
import {
  transparencia,
  aNeto,
  formatMes,
  formatMonto,
  informesOrdenados,
  type ProyectoTransparencia,
} from "@/lib/transparencia"

const pct = (n: number) => `${Math.round(n * 100)}%`

const th = "px-4 py-3 text-left text-sm font-bold text-cream bg-forest whitespace-nowrap"
const td = "px-4 py-3 text-sm sm:text-base text-forest align-top border-t border-forest/20"

function ProjectTable({ proyecto }: { proyecto: ProyectoTransparencia }) {
  const informes = informesOrdenados(proyecto)
  const { moneda, primerInforme } = transparencia

  return (
    <div className="mb-8 sm:mb-10">
      <div className="overflow-x-auto rounded-xl sm:rounded-2xl border-2 border-forest" tabIndex={0} role="region" aria-label={`Números de ${proyecto.nombre}`}>
        <table className={`w-full border-collapse font-serif ${informes.length > 0 ? "min-w-[720px]" : ""}`}>
          <caption className="text-left px-4 py-4 text-forest text-xl sm:text-2xl font-extrabold leading-[100%]">
            {proyecto.nombre}
          </caption>
          <thead className={informes.length === 0 ? "max-md:sr-only" : undefined}>
            <tr>
              <th scope="col" className={th}>Mes</th>
              <th scope="col" className={th}>Ingresos (neto)</th>
              <th scope="col" className={th}>Gastos</th>
              <th scope="col" className={th}>{proyecto.fondoComunitario}: destino</th>
              <th scope="col" className={th}>Decisiones votadas</th>
            </tr>
          </thead>
          <tbody>
            {informes.length === 0 ? (
              <tr>
                <td colSpan={5} className={`${td} py-8 text-center`}>
                  <span className="font-bold">Primer informe: {primerInforme}.</span>{" "}
                  Todavía no hay números publicados. Preferimos una tabla vacía a un número inventado.
                </td>
              </tr>
            ) : (
              informes.map((informe) => (
                <tr key={informe.mes}>
                  <th scope="row" className={`${td} font-bold text-left whitespace-nowrap`}>{formatMes(informe.mes)}</th>
                  <td className={`${td} whitespace-nowrap`}>{formatMonto(aNeto(informe.ingresosBrutos), moneda)}</td>
                  <td className={`${td} whitespace-nowrap`}>{formatMonto(informe.gastos, moneda)}</td>
                  <td className={td}>
                    <span className="whitespace-nowrap">{formatMonto(informe.fondoComunitario.monto, moneda)}</span>
                    {informe.fondoComunitario.destino && <span className="block text-forest/80 text-sm">{informe.fondoComunitario.destino}</span>}
                  </td>
                  <td className={td}>
                    {informe.decisiones.length === 0 ? (
                      "Sin votaciones este mes"
                    ) : (
                      <ul className="list-disc pl-4 space-y-1">
                        {informe.decisiones.map((decision) => (
                          <li key={decision}>{decision}</li>
                        ))}
                      </ul>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Transparency() {
  return (
    <section id="transparencia" className="bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto font-serif">
        <div className="mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-forest text-2xl sm:text-3xl md:text-[36px] font-bold mb-2 leading-[100%] text-balance">
            Transparencia
          </h2>
          <p className="text-forest/70 text-base sm:text-lg md:text-[23px] font-normal leading-[120%] text-balance max-w-3xl">
            Cuánto entra, cuánto sale y qué se votó. Proyecto por proyecto, mes a mes.
          </p>
        </div>

        {transparencia.proyectos.map((proyecto) => (
          <ProjectTable key={proyecto.id} proyecto={proyecto} />
        ))}

        <p className="text-forest text-sm sm:text-base leading-[140%] border-l-4 border-forest pl-4 max-w-3xl">
          <strong>Todos los números son netos.</strong> Neto = bruto menos {pct(TAX_RATE)} de impuestos menos{" "}
          {pct(VAT_RATE)} de IVA directo. O sea: de cada 100 que entran, mostramos los {Math.round(NET_FACTOR * 100)} que
          quedan para el proyecto.
        </p>
      </div>
    </section>
  )
}
