# Proyecto 18 — proyecto18.org

Sitio de Proyecto 18, un laboratorio de Orsai Tech. Next.js (App Router) + Tailwind. Vercel despliega la rama `main` en producción.

## Correrlo

```bash
npm install
npm run dev
```

`npm run build` compila y, al final, corre el chequeo de menciones sobre el HTML generado. Si el chequeo falla, el build falla y no se publica.

## Qué se edita sin tocar el layout

| Qué | Dónde |
| --- | --- |
| Crédito del pie (`FOOTER_CREDIT`) | `lib/site-config.ts` |
| Proyectos y sus textos | `components/p18/projects.tsx` |
| Fecha de regreso de BTC (contador de días) | `lib/btc.ts` |
| Historia de BTC | `components/p18/btc-status.tsx` |

## Variables de entorno

Se cargan en Vercel (Settings › Environment Variables). Después de cambiarlas hay que redesplegar.

| Variable | Para qué | Por defecto |
| --- | --- | --- |
| `SHOW_PASARON_COSAS` | En `true`, muestra la tarjeta "Pasaron Cosas" y habilita `/lista-de-espera`. | apagada |
| `CONTACT_TO_EMAIL` | A dónde llegan los mensajes de "Quiero hablar" y la lista de espera. Acepta varias direcciones separadas por coma. | — |
| `CONTACT_FROM_EMAIL` | Remitente de esos avisos. Tiene que ser de un dominio verificado en Resend. | — |
| `RESEND_API_KEY` | Clave de la API de Resend, que es por donde salen los mails. | — |

Si falta alguna de las tres variables de mail, los formularios validan pero avisan que no pudieron enviar. No se guarda nada en ningún otro lado.

## Reglas del sitio

- **Lenguaje:** la audiencia son "participantes" y "personas".
- **Chequeo de menciones:** `npm run check:menciones` revisa el código y los nombres de archivo; `npm run build` suma el HTML generado. Las reglas están en `scripts/check-menciones.mjs`. Con `SHOW_PASARON_COSAS` apagada, también controla que ese proyecto no se filtre en el HTML.
