This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Arquitectura de Hidromar

Las páginas y los componentes consumen los Route Handlers HTTP de `src/app/api`. Cada carpeta agrupa sus métodos HTTP y su lógica de negocio: consultas, validaciones y transacciones. Las utilidades compartidas del servidor, como la conexión y la autorización, están en `src/app/api/_lib`. Los handlers validan la sesión, los permisos y los datos recibidos; las credenciales permanecen en el servidor. Las operaciones que modifican datos exigen además un origen compatible con el servidor.

| Recurso | Lectura | Escritura |
| --- | --- | --- |
| Panel | `GET /api/panel` | — |
| Productos | `GET /api/productos` | `PATCH /api/productos/precios` |
| Inventario | `GET /api/inventario` | — |
| Ingresos y ubicaciones | `GET /api/ingresos` | `POST /api/ingresos`, `POST /api/ubicaciones` |
| Ventas | `GET /api/ventas` | `POST /api/ventas` |
| Traspasos | `GET /api/traspasos`, `GET /api/traspasos/historial` | `POST /api/traspasos`, `PATCH /api/traspasos/[id]/confirmacion` |
| Caja | `GET /api/caja` | `POST /api/caja/sesiones`, `PATCH /api/caja/sesiones/[id]/cierre` |

Las respuestas de lectura incluyen los datos necesarios para la pantalla. Las escrituras devuelven `ok` y `mensaje`; las peticiones requieren una sesión autorizada. El QR de ventas sigue siendo una simulación.

Las operaciones de ventas, caja, traspasos, ingresos y precios se organizan siguiendo la dirección de dependencias de Clean Architecture: `route.ts` adapta HTTP, `casoUso.ts` o `casosUso.ts` aplica las reglas de la operación, `dominio.ts` define los contratos, y `repositorioNeon.ts` implementa persistencia y transacciones. `operaciones.ts` conecta la autorización y las dependencias. Los casos de uso no importan Next.js, SQL ni el controlador de Neon; las consultas de lectura existentes permanecen como adaptadores SQL por dominio.

Por compatibilidad, las rutas anteriores `POST /api/caja/apertura`, `POST /api/caja/cierre` y `POST /api/traspasos/confirmacion` siguen disponibles; el cliente actual usa las rutas con identificador de recurso de la tabla anterior.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

En **Settings → Environment Variables** del proyecto de Vercel, configura las
siguientes variables para **Production** y para **Preview** si usas ese entorno.

| Variable | Valor |
| --- | --- |
| `DATABASE_URL` | Cadena de conexión de PostgreSQL de la rama de destino. |
| `NEON_AUTH_BASE_URL` | URL base de Neon Auth de esa misma rama. |
| `NEON_AUTH_COOKIE_SECRET` | Secreto aleatorio de al menos 32 caracteres, privado y estable entre despliegues del mismo entorno. |

Puedes generar el secreto con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
Guárdalo directamente en Vercel y vuelve a desplegar después de actualizar las variables.

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
