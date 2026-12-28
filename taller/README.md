# Tarjeta de fidelización para taller

Tres cambios de aceite pagados y el cuarto es gratis. React + Vite en el navegador; Supabase como base de datos, acceso y API.
No comparte nada con Brío, la otra aplicación de este repositorio.

## Puesta en marcha

1. Crea un proyecto **nuevo** en Supabase (no uses el de Brío).
2. En **SQL Editor**, ejecuta por orden los archivos de `supabase/migrations/`.
3. En **Authentication → Users**, crea el usuario del mecánico con correo y contraseña. Desactiva el registro público en la configuración de Authentication.
4. En **SQL Editor**, dale acceso: `select private.make_admin('correo@taller.es', 'Nombre');`
5. Los datos públicos de conexión y el nombre del taller están en `.env.production`. Decide `VITE_PUBLIC_URL` antes de imprimir ningún QR: es la dirección que llevan dentro.
6. `npm install` y `npm run build`. Publica `dist/` con https (sin https no hay cámara). Para Cloudflare: `npx wrangler deploy`. En otro alojamiento, redirige todas las rutas a `index.html`.

Retirar el acceso a alguien: `update public.admins set active = false where name = 'Nombre';`
Eliminar un cliente con todo su historial: panel → Clienți → su ficha → «Șterge clientul». Copia de seguridad: Clienți → «Descarcă lista de clienți».

## Dirección gratuita sin nombre de cuenta (Cloudflare Pages)

Proyecto de Pages conectado a este repositorio: rama `main`, carpeta raíz `taller`, comando `npm run build:pages`, salida `dist`, secreto `WALLETWALLET_KEY`. El Worker `taller-fidelizacion` debe seguir activo: hace la consulta diaria que evita la pausa de Supabase y atiende los enlaces antiguos.

## Altas

El cliente escanea el QR para clientes nuevos (panel → Acasă), escribe su nombre y, si quiere, la matrícula, y guarda la tarjeta. También se pueden crear desde el panel. Límites: 6 altas por minuto desde una conexión y 40 por hora en total.

## Wallet (opcional)

El enlace de cada cliente (`/cliente/CODIGO`) lleva directo a «Añadir a Wallet» en iPhone y Android. Usa [WalletWallet](https://www.walletwallet.dev), que firma las tarjetas sin cuenta de Apple. Plan gratuito: 1.000 operaciones al mes entre tarjetas nuevas y cambios.

Para activarlo, guarda su clave en Cloudflare: proyecto → Settings → Variables and Secrets → tipo **Secret**, nombre `WALLETWALLET_KEY`. Sin clave, el enlace abre la tarjeta web, que siempre está disponible en `/cliente/CODIGO?web`.

## Desarrollo

- `npm run dev`: servidor local, con el `.env` de tu proyecto.
- `npm test`: levanta Postgres, Auth y la API de Supabase con Docker y prueba permisos, concurrencia y los flujos completos en Chromium con una cámara simulada. Necesita Docker, ffmpeg y Playwright.
- `npm run demo`: genera en `dist-demo/` la demo interactiva, con un servidor simulado en el navegador.
