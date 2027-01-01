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
- El feed está en Inicio (`js/views/wall.js`) y solo lleva fotos, de la más nueva a la más vieja. Cada foto se puntúa de medio en medio hasta 5 (tabla `rates`; nadie puntúa la suya) y tiene comentarios, que borra quien los escribe, quien publicó o quien lleva la app. Las recetas compartidas salen en el perfil. El buscador de personas ignora tildes y mayúsculas y acepta un enlace de invitación.
- Racha (`js/streak.js`): días seguidos abriendo la app, una ficha `visit` por día. Se ve en el perfil y en Journal. El reto de la semana se quitó de la app en favor de El Sábado; la tabla `entries` y su ruta siguen en el servidor.
- Perfil: foto, fondo, latte art, mejor café y mejor receta. Tabla `profiles`; la pantalla es `js/views/card.js`. Esas dos fotos las ve cualquiera que pueda ver el perfil.
- Marcos y fondos (`js/themes.js` los nombra): solo dos marcos, el de oro (solo de quien lleva la app) y el clásico, un aro liso con una luz que gira, en el color que se elija (`ringOf`), y fondos casi negros con un solo gesto. Los marcos retirados se ven como el clásico del color más parecido, así que nadie pierde su regalo. Los marcos solo llegan por regalo, con un código o el enlace `/?g=CÓDIGO`, y solo quien lleva la app elige el color. El taller (`js/views/studio.js`) crea fondos; su diseño va en el propio nombre: `bx_metal_acabado`. A cualquier fondo se le puede poner un objeto (`mist+heart1`); corona y diamante solo salen del taller. El oro no se puede regalar: lo impide el servidor. «Mejorarlo» cambia un diseño en todas las personas que lo tienen y en los códigos. La etiqueta junto al nombre de quien lleva la app se edita en el panel (tabla `tags`).
- Inicio: las fotos de hoy, en grande; las de otros días, abajo en cuadraditos, un día por línea (`Days` en `views/wall.js`). El día cambia a las 00:00 de cada móvil.
- Avisos: cada uno se borra una hora después de verlo (`saw` en las preferencias). Las cuentas nuevas avisan solo a quien lleva la app.
- Juegos: la lista y la rueda diaria están en `js/games.js`; los que tienen récord (en `prefs.best`), en `views/arcade.js`. Desde el panel (`views/games.js`) se fija el de hoy, se quitan juegos de la rueda y se decide si los demás pueden elegir. Se guarda en `settings`, clave `games`.
- Competir: con cuenta, cada juego se juega una vez al día (`plays`, una fila por persona, día y juego; se crea al empezar, así que salir también gasta el intento). El azar se siembra con el día para que a todos les toque lo mismo. `js/games.js` convierte cada marca en puntos (0 a 1.000) y descarta las imposibles para el tiempo jugado; la marca la calcula el móvil, así que esto frena trampas burdas, no a alguien con conocimientos. El ranking (`views/rank.js`, `POST rank`) es de hoy, de la semana o de siempre. `#play-5p` prueba un juego sin puntuar, solo para quien lleva la app.
- «Deja tu feedback» (`js/feedback.js`): sale cada vez que se abre la app, hasta `FEEDBACK_UNTIL` (`wrangler.jsonc`); en la campana, quien lleva la app lo tiene en «Para el CEO»; en Inicio queda además un aviso pequeño que se quita con la X y vuelve al abrir. La tabla `voices` no guarda quién ni la hora, solo el día; por eso tampoco se borra con la cuenta, y por eso `invocation_logs` está apagado. Se lee en el panel.
- Panel de CEO (`views/panel.js`, `views/people.js`): personas, avisos a una sola, el café del sábado y registro abierto o cerrado (tabla `settings`).
- Cuenta pública o privada (tabla `closed`): la privada solo la ve quien se acepta y no sale en Todos.
- Seguir (tabla `friends`): una fila `ok` de a hacia b es que a sigue a b; si está en los dos sentidos, son amigos. A una cuenta pública se la sigue al momento; a una privada, con solicitud. Lo publicado «solo amigos» pide que se sigan entre sí. El perfil del fundador empieza a contar en `FANS` seguidores; su nota y sus seguidores se cambian en el panel (tabla `figures`).
- Gestionar a una persona (`js/views/manage.js`, tabla `limits`): quitar y dar permisos, retirar regalos, cambiar nombre, usuario y texto, borrar lo publicado y suspender. No enseña correo, contraseña ni cafés.
- Voz en el Barista (`js/voice.js`, `POST /api/voice`): el audio se pasa a texto con Workers AI y no se guarda. Hasta 60 audios al día por persona y 400 en total. En local no hay Workers AI: `VOICE_URL` apunta a un servidor simulado.
- Panel de CEO (`js/views/panel.js`): cifras, códigos y quién los usó, regalar a una persona, un mensaje para todos en Inicio y las denuncias.
- Premium: la IA, exportar recetas como imagen (`poster.js`) y más huecos en el perfil. Se gana invitando (5, un año; 10, siempre) o con un código.
- Avisos: solicitudes, me gusta, comentarios, amistades aceptadas y quien entra con tu enlace, en Inicio y en la campana (`notices.js`, tabla `events`). No son avisos push.
- Amigos de ejemplo (`demo.js`): se ponen y se quitan desde Perfil, Cuenta, o abriendo la app con `?ejemplo`. Viven en el móvil; el servidor no los conoce.
- Prueba: `node test/social.mjs`.

## Navegación

`js/lib.js` lleva su propia lista de pantallas visitadas para saber si se va hacia delante o hacia atrás. Cada pantalla va dentro de `Safe` (`js/ui.js`): si una falla, el menú y el resto siguen funcionando.

## Empezar

`public/js/views/gear.js`: cambiar el equipo de una sola receta, con una foto que lee la IA (`gear` en `prompts.js`) o a mano. No toca Mi equipo. Un molino prestado viaja en el id de la receta (`cat:` u `otro:`, ver `lent` en `data.js`); si no está en el catálogo, la app no da un número de molienda.

`public/js/views/start.js`: una foto de la bolsa o unos toques (origen, proceso, tueste), el método, y sale la receta. El café no se guarda en la colección: sus datos viajan dentro de la receta, en `about`. Sin acceso a la IA, la receta la calcula `engine.js`.

## El Sábado
Cada sábado todo el mundo hace el mismo café. `public/js/sabado.js` tiene el calendario, siempre con la hora de Madrid: abre el sábado a las 00:00 y cierra a las 21:00. Hasta que se sube la propia foto, el servidor no manda ninguna de las demás, ni en el feed ni en los perfiles. Al cerrar se guarda una sola vez el resultado (la clasificación con sus notas y las tres mejores), que ya no cambia, y quien gana lleva el marco blanco una semana. El café de cada semana sale de una lista y se puede cambiar en Panel de CEO → El Sábado; ahí está también la prueba con gente inventada (`#sabado-prueba`).

Quien lleva la app puede ver quién ha puntuado sus fotos y cambiar o quitar esas notas (`rates`). En las fotos del Sábado solo se ven.

Velocidad: cada consulta a la base es un viaje; en las rutas que se piden al abrir (`circle`, `sabado`) van juntas con `batch` o `Promise.all`, y no se escribe si no hay nada que cambiar.

Avisos al móvil: `src/push.js`. Las claves se crean solas y se guardan en la base de datos. Un cron (viernes y sábado, cada tres minutos) manda tres: viernes 18:00, sábado 10:00 y al salir el resultado. En iPhone solo llegan si la app está en la pantalla de inicio. `SAB_TEST` y `PUSH_TEST` son solo para `test/sabado.mjs`.

## Idiomas

Los textos se escriben en español. Las traducciones están en `public/js/en.js` y `public/js/ro.js`, con las mismas líneas: un texto nuevo necesita la suya en los dos (`test/rumano.test.mjs` avisa si falta). La lista de idiomas es `LANGS`, en `public/js/i18n.js`.
