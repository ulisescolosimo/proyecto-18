# Datos de Transparencia

La sección Transparencia del sitio lee `transparencia.json`. Para publicar un informe se edita ese archivo y se despliega. No hay números escritos en el HTML.

## Cómo cargar un mes

Dentro del proyecto, se agrega un objeto a `informes`:

```json
{
  "mes": "2027-01",
  "ingresosBrutos": 10000,
  "gastos": 4200,
  "fondoComunitario": { "monto": 1170, "destino": "Fiesta de fin de año" },
  "decisiones": ["Se votó destinar el fondo a la fiesta de fin de año"]
}
```

- `mes`: año y mes, formato `AAAA-MM`.
- `ingresosBrutos`: lo cobrado en el mes, **en bruto**. El sitio nunca muestra este número: publica el neto, que calcula solo (neto = bruto − 14% de impuestos − 21% de IVA directo = 65% del bruto).
- `gastos` y `fondoComunitario.monto`: plata que efectivamente salió. Se publican tal cual se cargan, porque ya se pagan desde el neto.
- `fondoComunitario.destino`: a qué se destinó el fondo ese mes.
- `decisiones`: lo que votó la comunidad, una frase por decisión.

Los porcentajes de la regla están en `lib/site-config.ts` (`TAX_RATE` y `VAT_RATE`).

## Mientras no haya informes

Con `informes` vacío, el sitio muestra la tabla sin números y la leyenda "Primer informe: …" con el texto de `primerInforme`.

## Sumar un proyecto

Se agrega otro objeto a `proyectos` con `id`, `nombre`, `fondoComunitario` (cómo se llama su fondo) e `informes`.
