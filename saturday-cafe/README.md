# Saturday Cafe

*Make every cup a Saturday.*

App de café de especialidad: biblioteca de cafés, recetas de filtro y espresso, modo preparación, AI Barista, diario, degustaciones, buscador de cafeterías por ciudad y colecciones. Vive en esta carpeta y no comparte nada con Brío.

## Usarla en tu ordenador

```
npm install
npm run dev        # http://localhost:8787, con su propia base de datos local
```

## Publicarla

```
npx wrangler login
npx wrangler deploy                          # crea la base de datos la primera vez
npx wrangler secret put ANTHROPIC_API_KEY    # activa el AI Barista (la clave se crea en platform.claude.com)
```

También se publica sola desde Cloudflare: proyecto `saturday-cafe` conectado a este repositorio, con `saturday-cafe` como «Root directory». Cada cambio en su rama de producción sale a la web.

Sin la clave todo funciona igual, pero las recetas y los ajustes salen de las reglas de extracción de la app, y la app lo dice. La IA se paga por uso: `AI_DAILY_USER` y `AI_DAILY_TOTAL` en `wrangler.jsonc` limitan las consultas diarias.

## Cómo está hecha

- `src/worker.js`: cuentas, sincronización, fotos, IA y búsqueda de cafeterías. Base de datos D1.
- `public/`: la app. Módulos de JavaScript sin compilar.
  - `js/engine.js`: recetas y reglas de ajuste. Un cambio cada vez; la original no se toca.
  - `js/ai.js`: pide la receta o el ajuste a la IA y descarta lo que no sea válido.
  - `js/store.js`: datos. Guarda primero en el dispositivo y sincroniza; si dos dispositivos editan la misma ficha, gana la edición más reciente.
- La contraseña se deriva en el navegador y nunca llega al servidor en claro. No se envían correos: se recupera con el código que aparece al crear la cuenta.

## Pruebas

```
npm test           # motor de recetas
npm run e2e        # la app entera en un navegador; necesita `npm run dev` en marcha y Playwright instalado
```

`test/ia.mjs` y `test/cafes.mjs` usan servidores simulados y no gastan nada.

## Molinos

Los márgenes de `js/data.js` son estimaciones publicadas, cada una con su fuente en `src`. Cuando no hay datos fiables (casi todos los Mahlkönig de cafetería, K-Ultra, JX-Pro, Q2) la app no da ningún número y aprende del tuyo.

## Créditos

Preact y htm, Inter (OFL), Natural Earth (dominio público), cafeterías de OpenStreetMap (ODbL) con Overpass, y Photon o Nominatim de reserva. Son servidores públicos para poco uso: cada ciudad se guarda 14 días, y con mucho tráfico conviene cambiar `OVERPASS`, `PHOTON` y `GEOCODER`.

## Amigos, feed e invitaciones

- `src/social.js`: usuarios, amigos, publicaciones, me gusta, bloqueos y denuncias. Nadie aparece ante los demás hasta que elige un `@usuario`; el correo no se enseña nunca. Una publicación con 3 denuncias deja de verse.
- Una invitación cuenta cuando la persona invitada crea su cuenta desde el enlace y apunta su primer café. Con 5, un año de IA; con 10, para siempre.
- Código de quien lleva la app: da la IA sin invitar y permite revisar denuncias. Vale para 3 cuentas. En el repositorio solo está su huella, `OWNER_HASH` en `wrangler.jsonc`. Para cambiarlo: elige un código largo y al azar, quita los guiones, ponlo en mayúsculas y guarda su SHA-256.
- El feed está en Inicio (`js/views/wall.js`) y solo lleva fotos, de la más nueva a la más vieja. Cada foto se puntúa de 1 a 5 (tabla `rates`; nadie puntúa la suya) y tiene comentarios, que borra quien los escribe, quien publicó o quien lleva la app. Las recetas compartidas salen en el perfil. El buscador de personas ignora tildes y mayúsculas y acepta un enlace de invitación.
- Racha (`js/streak.js`): días seguidos abriendo la app, una ficha `visit` por día. Se ve en el perfil y en Journal. Reto de la semana (`js/reto.js`, tabla `entries`): cambia cada lunes a las 00:00 UTC.
- Perfil: foto, fondo, latte art, mejor café y mejor receta. Tabla `profiles`; la pantalla es `js/views/card.js`. Esas dos fotos las ve cualquiera que pueda ver el perfil.
- Marcos y códigos: cada código abre colecciones de marcos y fondos (`public/js/themes.js`) y puede dar Premium para siempre. Marco y fondo se eligen por separado, y el marco guarda sus retoques detrás del nombre (`halo-210`: grosor, giro y brillo). El oro es solo de quien lleva la app: el servidor no deja regalarlo ni ponérselo a otra persona.
- Panel de fundador (`js/views/panel.js`): cifras, códigos y quién los usó, regalar a una persona, un mensaje para todos en Inicio y las denuncias.
- Premium: la IA, exportar recetas como imagen (`poster.js`) y más huecos en el perfil. Se gana invitando (5, un año; 10, siempre) o con un código.
- Avisos: solicitudes, me gusta, comentarios, amistades aceptadas y quien entra con tu enlace, en Inicio y en la campana (`notices.js`, tabla `events`). No son avisos push.
- Amigos de ejemplo (`demo.js`): se ponen y se quitan desde Perfil, Cuenta, o abriendo la app con `?ejemplo`. Viven en el móvil; el servidor no los conoce.
- Prueba: `node test/social.mjs`.

## Navegación

`js/lib.js` lleva su propia lista de pantallas visitadas para saber si se va hacia delante o hacia atrás. Cada pantalla va dentro de `Safe` (`js/ui.js`): si una falla, el menú y el resto siguen funcionando.

## Empezar

`public/js/views/start.js`: una foto de la bolsa o unos toques (origen, proceso, tueste), el método, y sale la receta. El café no se guarda en la colección: sus datos viajan dentro de la receta, en `about`. Sin acceso a la IA, la receta la calcula `engine.js`.
