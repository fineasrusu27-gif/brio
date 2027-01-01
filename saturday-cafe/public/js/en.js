// Inglés: «texto en español|texto en inglés». Las frases con datos dentro van en `rules`.
const T = `
También en rumano|Now in Romanian too
Se cambia en Perfil, en Ajustes.|Change it in Profile, under Settings.
Más|More
Empezar|Start
Dime qué café tienes y te digo cómo hacerlo|Tell me what coffee you have and I’ll tell you how to brew it
Foto de la bolsa|Photo of the bag
La IA lee la etiqueta por ti|The AI reads the label for you
Con la IA. Se gana invitando a 5 amigos|With the AI. Earn it by inviting 5 friends
Uno de los míos|One of mine
Más datos|More details
Fecha de tueste|Roast date
Tu café|Your coffee
¿Qué café tienes?|What coffee do you have?
Marca lo que sepas.|Pick what you know.
¿Cómo lo haces?|How do you brew it?
SIGUIENTE|NEXT
NO LO SÉ, SEGUIR|I DON’T KNOW, CONTINUE
No he podido leer la etiqueta. Márcalo tú.|I couldn’t read the label. Pick it yourself.
Guardar este café en mis cafés|Save this coffee to my coffees
Mis cafés|My coffees
Hay novedades|There’s something new
¿Qué receta?|Which recipe?
Aún no tienes recetas|You don’t have any recipes yet
Crear|Create
Comentario|Comment
Comentarios|Comments
Gracias. Ya no lo verás.|Thanks. You won’t see it again.
No se ha podido cargar. Reintentar|It couldn’t load. Try again
Nadie ha comentado todavía.|No comments yet.
Tu comentario|Your comment
Escribe un comentario|Write a comment
Enviar comentario|Send comment
Tu foto|Your photo
Avisos|Notifications
Avisos, hay nuevos|Notifications, new ones
Receta|Recipe
Busca a alguien o invita a los tuyos.|Search for someone or invite your people.
Buscar amigos|Find friends
Cuando alguien comente lo tuyo, saldrá aquí.|When someone comments on your posts, it’ll show up here.
Esa publicación ya no está|That post is gone
Puede que la hayan borrado.|It may have been deleted.
Nombre, @usuario o enlace|Name, @username or link
Borrar búsqueda|Clear search
Buscando…|Searching…
Nadie con ese nombre|Nobody by that name
Si aún no está en la app, mándale tu enlace. Al crear su cuenta ya seréis amigos.|If they’re not on the app yet, send them your link. You’ll be friends as soon as they create an account.
Ya sois amigos|You’re friends now
Invitar a un amigo|Invite a friend
Por WhatsApp o donde quieras|On WhatsApp or anywhere you like
Quizá conozcas a|People you may know
Aún no tienes. Búscalos arriba o mándales tu enlace.|None yet. Search above or send them your link.
No puedes hacer eso.|You can’t do that.
de|of
Español|Español
Cafés to Buy|Coffees to Buy
Pink Bourbon El Paraíso|Pink Bourbon El Paraíso
Espresso|Espresso
Cortado|Cortado
Cappuccino|Cappuccino
Flat white|Flat white
Latte|Latte
Cold brew|Cold brew
Natural|Natural
Honey|Honey
Experimental|Experimental
Chocolate|Chocolate
Mango|Mango
Café turco|Turkish coffee
Volver|Back
Cerrar|Close
Cancelar|Cancel
Elegir|Choose
Eliminar|Delete
Editar|Edit
Listo|Done
LISTO|DONE
GUARDAR|SAVE
Buscar|Search
Añadir|Add
Ver|View
Ver más|Show more
Ver todos|See all
Ver todas|See all
Otro|Other
Otra|Other
Ninguno|None
Nombre|Name
Fecha|Date
Peso|Weight
Precio|Price
Datos|Details
Todas|All
Todos|All
Favoritas|Favourites
Favorito|Favourite
Favoritos|Favourites
Deshacer|Undo
Reintentar|Try again
Eliminado|Deleted
Quitar|Remove
Más opciones|More options
Quitado de favoritos|Removed from favourites
Guardado en favoritos|Saved to favourites
Escríbelo|Type it
Escribe y pulsa Intro|Type and press Enter
Sin indicar|Not set
necesario|required
Añadir foto|Add photo
Quitar foto|Remove photo
Foto guardada|Saved photo
Guardando…|Saving…
Valoración con decimales|Rating with decimals
Valoración|Rating
Falta un dato necesario|Something required is missing
Nada por aquí.|Nothing here.
No se ha podido guardar la foto. Prueba con otra o revisa la conexión.|The photo couldn’t be saved. Try another one or check your connection.
Secciones|Sections
Sin conexión. Los cambios se guardan aquí y se subirán después.|You’re offline. Changes are kept here and will upload later.
No se han podido guardar los últimos cambios. Se reintentará.|Your latest changes couldn’t be saved. We’ll try again.
No se puede abrir tu biblioteca|Your library can’t be opened
Tu biblioteca está llena.|Your library is full.
Ese texto es demasiado largo para guardarse.|That text is too long to save.
Abre esta página con tu sesión de Claude iniciada para ver tu biblioteca.|Open this page while signed in to Claude to see your library.
No se puede llegar a tus datos ahora mismo. Se sigue intentando.|Your data can’t be reached right now. Still trying.
Se ha perdido la conexión con tus datos. Vuelve a abrir la página.|The connection to your data was lost. Open the page again.
No se ha podido guardar el último cambio.|The last change couldn’t be saved.
Ya hay una cuenta con ese correo. Inicia sesión.|There’s already an account with that email. Log in.
El correo o la contraseña no coinciden.|The email or password doesn’t match.
El código no corresponde a ese correo.|That code doesn’t match that email.
Revisa el correo: no parece válido.|Check the email: it doesn’t look valid.
Demasiados intentos. Espera un rato y vuelve a probar.|Too many attempts. Wait a while and try again.
No hay conexión con el servidor.|Can’t reach the server.
Iniciar sesión|Log in
Entrar|Log in
Crear cuenta|Create account
CREAR CUENTA|CREATE ACCOUNT
Recuperar acceso|Recover access
Cambiar contraseña|Change password
Guarda este código|Save this code
Es la única forma de recuperar tu cuenta si olvidas la contraseña. No se vuelve a mostrar.|It’s the only way back into your account if you forget your password. It won’t be shown again.
Código copiado|Code copied
Selecciona el código y cópialo|Select the code and copy it
Copiar código|Copy code
Ya lo he guardado|I’ve saved it
La contraseña necesita al menos 8 caracteres.|The password needs at least 8 characters.
Algo ha fallado. Vuelve a intentarlo.|Something went wrong. Try again.
Ya tengo cuenta|I have an account
Correo|Email
Código de recuperación|Recovery code
Contraseña|Password
Contraseña nueva|New password
Un momento…|One moment…
Olvidé la contraseña|I forgot my password
Hola, ¿qué te preparas hoy?|Hi, what are you brewing today?
¿Qué te preparas?|What are you brewing?
Curiosidad del día|Coffee fact of the day
Subir foto|Upload photo
Hacer café|Make coffee
Una foto al día|One photo a day
Subir la foto de hoy|Upload today’s photo
Puntuar|Rate
Sin notas|No ratings yet
1 nota|1 rating
Compartida|Shared
Ya está en tu perfil|It’s on your profile now
Reto de la semana|Weekly challenge
Último día|Last day
Sube tu foto. Gana la mejor puntuada.|Upload your photo. The best rated one wins.
Ya participas. Puntúa las de los demás.|You’re in. Rate everyone else’s.
Subir foto al reto|Upload a photo to the challenge
Subir otra|Upload another
PARTICIPAR|JOIN IN
Corazón|Heart
Hoja|Leaf
Tulipán|Tulip
Cisne|Swan
Dibujo libre|Anything you like
Café con leche|Latte
Se quita para todos.|It’s removed for everyone.
No se pueden cargar las fotos|The photos can’t be loaded
Aquí saldrán las fotos de los demás|Everyone else’s photos will show up here
Mándales tu enlace o mira las de todos.|Send them your link or see everyone’s.
Sube la tuya e invita a los tuyos.|Upload yours and invite your people.
Gente de la comunidad|People in the community
Todavía no ha subido fotos.|No photos yet.
Qué ver|What to see
Fotos|Photos
de media|average
foto|photo
fotos|photos
Regalarle algo|Give them something
En mi perfil|On my profile
Dime qué café tienes|Tell me what coffee you have
Y te digo cómo hacerlo|And I’ll tell you how to brew it
Tus recetas|Your recipes
Las recetas que hagas se guardan aquí.|The recipes you make are saved here.
¿Dónde?|Where?
En una cafetería|At a café
Cerca o de viaje|Nearby or travelling
Tus fotos|Your photos
Tu foto del|Your photo from
foto subida|photo uploaded
fotos subidas|photos uploaded
nota media|average rating
nota que has puesto|rating given
notas que has puesto|ratings given
comentario|comment
comentarios|comments
Te ha hecho un regalo|Sent you a gift
Aquí salen tus solicitudes, notas y comentarios.|Your requests, ratings and comments show up here.
Mensaje del CEO|Message from the CEO
Quitar mensaje|Remove message
No puedes puntuar tu foto.|You can’t rate your own photo.
Elige qué regalas.|Choose what to give.
Panel de CEO|CEO panel
Códigos, regalos, mensajes y cómo va|Codes, gifts, messages and how it’s going
Mis fotos|My photos
Así ven tu perfil los demás|How others see your profile
Avisos, tu semana, juego y curiosidad|Notifications, your week, game and coffee fact
Segundo material|Second material
Cordón|Rope
Perlas|Beads
Brillantes|Pavé
Moneda|Coin
Laurel|Laurel
Mejorarlo|Improve it
CAMBIAR ESTE DISEÑO|CHANGE THIS DESIGN
Se cambia también a quien ya lo tiene.|It also changes for everyone who has it.
Guardar como nuevo|Save as new
Cambiado para quien lo tiene|Changed for everyone who has it
Tu etiqueta|Your label
Lo que pone junto a tu nombre|What it says next to your name
Qué pone|What it says
Estilo|Style
Dorada|Gold
Blanca|White
Borde|Outline
Solo texto|Text only
Oculta|Hidden
Etiqueta cambiada|Label changed
Color|Colour
Fondos|Backgrounds
DISEÑAR UN FONDO|DESIGN A BACKGROUND
Taller de fondos|Background workshop
Diseña fondos que nadie más tiene|Design backgrounds nobody else has
Para regalar marcos, fondos o Premium|To gift frames, backgrounds or Premium
Clásico|Classic
Marco clásico|Classic frame
Color del fondo|Background colour
Ondas rosas|Rose waves
Destellos|Sparkles
Amanecer|Sunrise
Círculos|Circles
Vapor|Steam
Ondas de café|Coffee waves
Cielo de plata|Silver sky
Eclipse|Eclipse
Haz|Beam
Ondas|Waves
Cielo|Sky
Rayos|Rays
Rayas|Stripes
Cuadrícula|Grid
Sin color|No colour
Siguiendo|Following
SIGUIENDO|FOLLOWING
AMIGOS|FRIENDS
Seguir|Follow
Seguir también|Follow back
Dejar de seguir|Unfollow
Has dejado de seguir|Unfollowed
Quitar de mis seguidores|Remove follower
Ya no te sigue|No longer follows you
Ya te sigue|They follow you now
Te siguen|Your followers
Sigues a|You follow
Quieren seguirte|They want to follow you
Quiere seguirte|Wants to follow you
Ha empezado a seguirte|Started following you
También te sigue: ya sois amigos|Follows you back: you’re friends now
seguidor|follower
seguidores|followers
Seguidores|Followers
Sigue a alguien|Follow someone
Busca a alguien|Find someone
Así te encuentran los demás. Tu correo no se enseña nunca.|This is how people find you. Your email is never shown.
Cualquiera ve tus fotos y puede seguirte.|Anyone can see your photos and follow you.
Te sigue y ve tus fotos solo quien aceptes.|Only people you accept can follow you and see your photos.
Privada: solo quien aceptes|Private: only people you accept
Quienes sigues aún no han subido fotos|The people you follow haven’t uploaded photos yet
Cuando dos personas se siguen, son amigos. Busca a los tuyos arriba o mándales tu enlace.|When two people follow each other, they’re friends. Find yours above or send them your link.
Solo sus seguidores ven sus fotos.|Only their followers see their photos.
Sigue a quien quieras. Si te sigue también, ya sois amigos.|Follow anyone you like. If they follow you back, you’re friends.
Tu nota y seguidores|Your rating and followers
Los números de tu perfil|The numbers on your profile
Tu nota, de 5|Your rating, out of 5
Si dejas uno vacío, sale el de verdad.|Leave one empty to show the real one.
La nota va de 0 a 5. Por ejemplo, 4,7.|The rating goes from 0 to 5. For example, 4.7.
Escribe los seguidores así: 950, 10K o 1,5M.|Write followers like this: 950, 10K or 1.5M.
Cuenta nueva|New account
Solo lo ves tú|Only you can see this
Se borran una hora después de verlos.|They’re cleared an hour after you see them.
No tienes avisos nuevos. Aquí salen tus solicitudes, notas y comentarios.|No new notifications. Your requests, ratings and comments show up here.
Personas|People
Sin usuario todavía|No username yet
Cuáles|Which
Suspendidas|Suspended
Nadie por aquí.|Nobody here.
Últimas en entrar|Latest to join
La comunidad|The community
Aviso a una persona|Notify one person
Mandarle un aviso|Send them a notification
Solo lo verá esta persona, en sus avisos|Only this person will see it, in their notifications
¡Gracias por entrar! ¿Qué te parece?|Thanks for joining! What do you think?
Aviso mandado|Notification sent
Avisarme de cuentas nuevas|Tell me about new accounts
Solo te llega a ti|Only you get it
Registro abierto|Sign-ups open
Cualquiera puede crear una cuenta|Anyone can create an account
Nadie puede crear una cuenta|Nobody can create an account
¿Cerrar el registro?|Close sign-ups?
Nadie nuevo podrá crear una cuenta, tampoco con tu enlace. Quien ya la tiene sigue igual.|Nobody new will be able to create an account, not even with your link. Existing accounts stay the same.
Ahora mismo no se pueden crear cuentas nuevas. Vuelve a probar más adelante.|New accounts can’t be created right now. Try again later.
Reto cambiado|Challenge changed
Vuelve el reto de siempre|Back to the usual challenge
Vale para esta semana. El lunes sigue el orden de siempre.|It applies to this week. On Monday the usual order continues.
Ideas|Ideas
O escribe el tuyo|Or write your own
Volver al de siempre|Back to the usual one
Ahora en Inicio:|On Home now:
Entró el|Joined on
Avisos con fecha|Notifications that clear
Se borran solos una hora después de verlos.|They clear themselves an hour after you see them.
Hoy|Today
Ayer|Yesterday
Hoy aún no hay fotos. Sube la primera.|No photos today yet. Upload the first one.
Fotos por días|Photos by day
Arriba, las de hoy. Abajo, las de cada día.|Today’s at the top. Each day’s below.
¿En otra casa?|At someone else’s?
Haz una foto de su máquina y la receta se adapta.|Take a photo of their machine and the recipe adapts.
Solo para esta receta|Just for this recipe
Solo para esta receta. Tu equipo guardado no cambia.|Just for this recipe. Your saved equipment stays the same.
Con una foto|With a photo
Foto del equipo|Photo of the equipment
Mirando qué es…|Working out what it is…
La IA lee qué máquina o molino es|The AI reads which machine or grinder it is
Estoy en otra casa|I’m at someone else’s
No reconozco el equipo. Prueba más cerca, con el logotipo a la vista.|I don’t recognise the equipment. Try closer, with the logo in view.
Esto es lo que veo. Cámbialo si no es.|This is what I see. Change it if it’s wrong.
No estoy seguro del modelo. Revísalo.|I’m not sure of the model. Please check it.
Cafetera|Brewer
Mis molinos|My grinders
Otros molinos|Other grinders
Ese molino no llega a espresso|That grinder can’t go fine enough for espresso
USAR EN ESTA RECETA|USE IN THIS RECIPE
Caza los granos|Catch the beans
La taza voladora|The flying cup
Rompe el azúcar|Break the sugar
La fila de granos|The line of beans
Repite la comanda|Repeat the order
¿Verdad o mentira?|True or false?
Junta los cafés|Merge the coffees
Clava el espresso|Nail the espresso
8 juegos nuevos|8 new games
Con récord. Elige el que quieras en Juego diario.|With best scores. Pick any of them in Daily game.
Más juegos|More games
Juegos|Games
Mover la taza|Move the cup
Mueve la taza. Granos sí, hielos no.|Move the cup. Beans yes, ice no.
Volar|Fly
Toca para volar. No choques con las torres.|Tap to fly. Don’t hit the towers.
Mover el platillo|Move the saucer
Mueve el platillo y no dejes caer el grano.|Move the saucer and don’t let the bean fall.
Mover la fila|Move the line
Desliza el dedo para girar. No te muerdas.|Swipe to turn. Don’t bite yourself.
Servir el espresso|Pour the espresso
Mantén pulsado para servir y suelta en los gramos justos.|Hold to pour and let go at the exact grams.
Busca|Aim for
Corto|Short
Largo|Long
¡Clavado!|Nailed it!
Bien|Good
Mira el orden y repítelo.|Watch the order and repeat it.
Ahora tú.|Your turn.
¡Bien! Una más.|Good! One more.
Otra vez|Again
Te lo sabes todo.|You know it all.
Vas muy bien.|You’re doing great.
La próxima, mejor.|Better next time.
Eso es.|That’s right.
No.|No.
Verdad|True
Mentira|False
Siguiente|Next
Ver mi nota|See my score
Desliza para juntar|Swipe to merge
Desliza. Dos iguales hacen el siguiente café.|Swipe. Two of the same make the next coffee.
Empezar de nuevo|Start again
Molido|Ground
Capuchino|Cappuccino
¡Al suelo!|Down it goes!
Lo que cambies aquí lo ve todo el mundo.|Everyone sees what you change here.
El juego de hoy|Today’s game
El que toque|Whichever is next
Dejar elegir otro juego|Let people pick another game
Si no, solo el del día|If not, only today’s
Cuáles salen|Which ones are in
Probar|Try it
Deja al menos uno|Leave at least one
El grano de café es la semilla de una fruta.|A coffee bean is the seed of a fruit.
Es la semilla de una cereza. Suele haber dos en cada una.|It’s the seed of a cherry. There are usually two in each.
Solo existen dos especies de café: arábica y robusta.|There are only two coffee species: arabica and robusta.
Hay más de 120.|There are more than 120.
Una taza de filtro es casi toda agua.|A cup of filter coffee is almost all water.
Más o menos el 98,7 %.|About 98.7%.
El Geisha se llama así por Japón.|Geisha is named after Japan.
Viene de Gesha, una zona de Etiopía.|It comes from Gesha, an area in Ethiopia.
Nadie ha tomado un espresso en el espacio.|Nobody has ever had an espresso in space.
Samantha Cristoforetti, en 2015.|Samantha Cristoforetti did, in 2015.
El primer filtro de papel salió de un cuaderno escolar.|The first paper filter came from a school notebook.
Era papel secante del hijo de Melitta Bentz.|It was blotting paper from Melitta Bentz’s son.
Un café es de especialidad a partir de 80 puntos sobre 100.|A coffee is specialty from 80 points out of 100.
Esa es la nota mínima.|That’s the minimum score.
El arábica nació de un cruce con el robusta.|Arabica came from a cross with robusta.
Con otra especie, Coffea eugenioides.|With another species, Coffea eugenioides.
El robusta tiene menos cafeína que el arábica.|Robusta has less caffeine than arabica.
Al revés: tiene más.|The other way round: it has more.
Un cafeto da unos cinco kilos de café tostado al año.|A coffee tree gives about five kilos of roasted coffee a year.
Menos de medio kilo.|Less than half a kilo.
El Laurina tiene más o menos la mitad de cafeína.|Laurina has about half the caffeine.
Es una mutación natural del Bourbon.|It’s a natural mutation of Bourbon.
El café congelado se muele en trozos más iguales.|Frozen coffee grinds into more even pieces.
Por eso hay baristas que lo hacen.|That’s why some baristas do it.
Mojar un poco el grano antes de molerlo da más electricidad estática.|Wetting the beans a little before grinding makes more static.
La quita.|It gets rid of it.
Para French Press se muele más grueso que para espresso.|You grind coarser for French Press than for espresso.
Tarda minutos, no segundos.|It takes minutes, not seconds.
Si el café sale ácido y aguado, muele más grueso.|If the coffee is sour and thin, grind coarser.
Más fino: le falta extracción.|Finer: it needs more extraction.
El bloom es el último vertido.|The bloom is the last pour.
Es el primero, cuando el café burbujea.|It’s the first, when the coffee bubbles.
La Chemex la inventó un químico.|The Chemex was invented by a chemist.
Peter Schlumbohm.|Peter Schlumbohm.
El Bourbon toma su nombre de una isla.|Bourbon is named after an island.
La que hoy se llama Reunión.|The one now called Réunion.
Un intento. Que valga.|One try. Make it count.
A todo el mundo le toca lo mismo. Si sales a medias, cuenta lo que lleves.|Everyone gets the same game. If you leave halfway, what you have counts.
Tu marca de hoy|Your score today
Mañana tienes otro intento.|You get another try tomorrow.
Ver el ranking|See the ranking
Hoy en este juego|Today in this game
Ranking|Ranking
Quién va primero|Who’s in the lead
Ya has jugado|Already played
Prueba tuya. No puntúa.|Your test. No points.
El juego de hoy, igual para todos.|Today’s game, the same for everyone.
Sin puntos|No points
Moja todos los granos. Cuanto antes, más puntos.|Wet every grain. The faster, the more points.
Encuentra las iguales en pocos intentos.|Find the pairs in as few tries as you can.
palabra|word
palabras|words
Saltar|Skip
Toca una letra para quitarla.|Tap a letter to remove it.
Convierte el grano en polvo.|Turns beans into powder.
La fruta donde crece el grano.|The fruit the bean grows in.
Fuego que vuelve marrón el grano verde.|Heat that turns green beans brown.
Café, leche y chocolate.|Coffee, milk and chocolate.
El país donde nació el café arábica.|The country where arabica was born.
Cuánta agua por cada gramo de café.|How much water per gram of coffee.
Sin ella, mides a ojo.|Without it, you’re guessing.
Un helado ahogado en espresso.|Ice cream drowned in espresso.
Lo que te despierta.|What wakes you up.
El proceso que seca la cereza entera.|The process that dries the whole cherry.
Probar sin gastar tu intento|Try it without using your turn
Ya has jugado hoy a este.|You’ve already played this one today.
Hoy ese juego no está.|That game isn’t available today.
Un intento al día en cada juego. Todos suman puntos.|One try a day in each game. They all add points.
Elige el que quieras en Juego diario.|Pick any of them in Daily game.
Todavía no ha jugado nadie. Sé el primer nombre de la lista.|No one has played yet. Be the first name on the list.
Los demás no te ven en el ranking hasta que elijas tu usuario.|Others can’t see you in the ranking until you pick your username.
No se ha podido guardar tu marca.|Your score couldn’t be saved.
Hace falta una cuenta.|You need an account.
Cada juego da hasta 1.000 puntos al día.|Each game gives up to 1,000 points a day.
Empieza de cero cada lunes.|Starts from zero every Monday.
Récords|Records
Semana|Week
Siempre|All time
Cuándo|When
JUGAR|PLAY
Cargando…|Loading…
Deja tu feedback|Leave your feedback
Un cambio, una idea o algo que no te guste. Lo que quieras sobre la app.|A change, an idea or something you don’t like. Anything about the app.
Tu feedback|Your feedback
Me gustaría que…|I’d like it if…
Es anónimo: tu nombre no se guarda ni se envía.|It’s anonymous: your name isn’t saved or sent.
ENVIAR|SEND
Gracias. Ha llegado sin tu nombre.|Thanks. It arrived without your name.
Hoy han llegado muchísimos. Prueba mañana.|Too many have arrived today. Try tomorrow.
No se ha enviado. Vuelve a intentarlo.|It wasn’t sent. Try again.
¿Eliminar este mensaje?|Delete this message?
No se puede recuperar.|You can’t get it back.
Todavía no ha escrito nadie.|No one has written yet.
Todavía no ha escrito nadie|No one has written yet
No se sabe quién ha escrito cada uno.|There’s no way to tell who wrote each one.
Eliminar mensaje|Delete message
Nuevo|New
Feedback|Feedback
Es anónimo|It’s anonymous
Ese regalo ya no está disponible.|That gift is no longer available.
Para el CEO|For the CEO
Para ti|For you
Saturday Cafe, ir a Inicio|Saturday Cafe, go to Home
Está en Inicio. Es anónimo.|It’s on Home. It’s anonymous.
Se apaga en Perfil, en Ajustes.|Turn it off in Profile, under Settings.
Todo más tranquilo|Everything calmer
Las páginas cambian al momento, sin deslizarse.|Pages change instantly, without sliding.
Feedback anónimo|Anonymous feedback
1 mensaje nuevo|1 new message
1 mensaje anónimo|1 anonymous message
El Sábado|The Saturday
Cada semana, un café. Lo hacemos todos el mismo día.|One coffee a week. We all make it on the same day.
VER EL SÁBADO|SEE THE SATURDAY
Para ver las de los demás, primero sube la tuya.|To see everyone else’s, post yours first.
Haz el café que toca y sube la foto antes de las 21:00.|Make that week’s coffee and post the photo before 21:00.
Puntúa|Rate
Salen las tres mejores. Quien gana lleva un marco especial.|The top three come out. The winner wears a special frame.
Novedad especial|Special
Cómo funciona|How it works
Este sábado, todos el mismo café.|This Saturday, everyone makes the same coffee.
Ya estás dentro. Puntúa las demás.|You’re in. Rate the others.
Es hoy. Sube la tuya para ver las demás.|It’s today. Post yours to see the others.
Ya hay resultado. Mira las mejores.|Results are in. See the best ones.
Ver el resultado|See the results
día|day
días|days
para empezar|until it starts
para cerrar|until it closes
Es hoy. Haz el tuyo y sube la foto.|It’s today. Make yours and post the photo.
Has ganado tú. El marco es tuyo toda la semana.|You won. The frame is yours all week.
Estas son las que más han gustado.|These are the ones people liked most.
Este sábado no ha habido votos.|There were no votes this Saturday.
Este sábado no ha habido fotos.|There were no photos this Saturday.
1 persona ya está|1 person is in
sábado seguido|Saturday in a row
sábados seguidos|Saturdays in a row
Fotos tapadas|Hidden photos
Sube la tuya para verlas|Post yours to see them
Las de hoy|Today’s
En El Sábado las notas no se cambian.|Ratings can’t be changed in The Saturday.
En El Sábado las notas se ven, pero no se cambian.|In The Saturday you can see ratings, but not change them.
Toca las estrellas para cambiar una nota. Tocar la misma la quita.|Tap the stars to change a rating. Tapping the same one removes it.
Deja de contar en tu media.|It stops counting towards your average.
Nadie ha puntuado esta foto todavía.|No one has rated this photo yet.
Ver quién ha puntuado|See who rated
Quién ha puntuado|Who rated
Ver las notas|See the ratings
Tu puesto|Your place
Sin votos|No votes
De momento solo está la tuya. Vuelve en un rato.|Yours is the only one so far. Come back in a while.
El sábado que viene, otra vez todos juntos.|Next Saturday, all together again.
El sábado pasado|Last Saturday
El viernes|On Friday
Te recordamos qué café toca.|We remind you which coffee it is.
El sábado|On Saturday
Haz el tuyo y sube la foto antes de las 21:00.|Make yours and post the photo before 21:00.
Por la noche|At night
Salen las tres mejores. Quien gana lleva un marco especial toda la semana.|The top three come out. The winner wears a special frame all week.
Te avisaremos cada sábado|We’ll remind you every Saturday
¿Te avisamos?|Want a reminder?
En el iPhone, primero añade la app a tu pantalla de inicio: toca Compartir y luego «Añadir a pantalla de inicio». Ábrela desde ahí y vuelve aquí.|On iPhone, add the app to your Home Screen first: tap Share, then “Add to Home Screen”. Open it from there and come back here.
Los avisos están bloqueados|Notifications are blocked
Actívalos en los ajustes del móvil, en Notificaciones.|Turn them on in your phone’s settings, under Notifications.
Te avisamos cada sábado|Reminders on every Saturday
Avisarme cada sábado|Remind me every Saturday
Subir mi foto del sábado|Post my Saturday photo
SUBIR LA MÍA|POST MINE
Ver una prueba|See a preview
Prueba con gente inventada. Solo la ves tú.|Preview with made-up people. Only you see it.
Momento|Moment
Viernes|Friday
Sábado|Saturday
Noche|Night
Así llega al móvil|How it looks on the phone
SUBIR UNA DE MENTIRA|POST A FAKE ONE
Qué café hacemos todos el sábado|Which coffee we all make on Saturday
Café cambiado|Coffee changed
Vuelve el orden de siempre|Back to the usual order
Volver al orden de siempre|Back to the usual order
Tu cuenta es privada: la verán tus seguidores.|Your account is private: your followers will see it.
La verán quienes suban la suya.|People who post theirs will see it.
Ya estás dentro|You’re in
Solo se puede el sábado, hasta las 21:00.|Only on Saturday, until 21:00.
Ya has subido la tuya este sábado.|You’ve already posted yours this Saturday.
Latte art|Latte art
Café con hielo|Iced coffee
Tu taza favorita|Your favourite cup
No se ha podido cargar.|Couldn’t load.
Los marcos solo se regalan|Frames are only ever gifts
No se compran ni se eligen.|You can’t buy or pick them.
Los hace el CEO y te llegan con un código.|The CEO makes them and you get them with a code.
Luz|Light
Arco|Arc
Fundido|Fade
Línea|Line
Estrella|Star
Grano|Bean
Taza|Cup
Flor|Flower
Luna|Moon
Rayo|Bolt
Diamante|Diamond
DISEÑAR UNO NUEVO|DESIGN A NEW ONE
Marco de oro|Gold frame
Marcas|Ticks
Luz de oro|Gold light
Arco de oro|Gold arc
Línea de oro|Gold line
Vino|Wine
Hogar|Home glow
Plata fundida|Silver fade
Línea de plata|Silver line
Dibujo|Style
Objeto|Object
Grabado en el aro|Engraving on the ring
Un nombre, una fecha|A name, a date
Qué diseñas|What you’re designing
GUARDAR DISEÑO|SAVE DESIGN
Taller|Workshop
Platino|Platinum
Cobre|Copper
Perla|Pearl
Rubí|Ruby
Esmeralda|Emerald
Zafiro|Sapphire
Material|Material
Doble|Double
Acabado|Finish
Ver las de todos|See everyone’s
Tus diseños|Your designs
Tu diseño|Your design
CREAR CÓDIGO PARA REGALARLO|CREATE A CODE TO GIFT IT
Ver cómo lo recibe|See how they get it
Ponérmelo yo|Wear it myself
Edición Saturday|Saturday Edition
Premium|Premium
Taller de marcos|Frame workshop
Diseña aros y fondos que nadie más tiene|Design rings and backgrounds nobody else has
Gestionar personas|Manage people
Su perfil, sus marcos y sus permisos|Their profile, frames and permissions
Gestionar su perfil|Manage their profile
Tienes un regalo|You have a gift
Abrir el regalo|Open the gift
Solo se consigue así: no está en ningún otro sitio de la app.|This is the only way to get it: it’s nowhere else in the app.
ABRIR|OPEN
Quién ve tu cuenta|Who can see your account
Pública: cualquiera|Public: anyone
Uno|One
Tres|Three
Cuántos|How many
Sin nota|No rating
Aquí ves a todo el mundo que tiene la cuenta pública.|Here you see everyone with a public account.
La tuya es pública|Yours is public
La tuya es privada|Yours is private
Pública|Public
Privada|Private
Cualquiera ve tus fotos y sales en Todos.|Anyone can see your photos and you appear in All.
Solo tus amigos ven tus fotos.|Only your friends see your photos.
No sales en Todos.|You don’t appear in All.
Tu cuenta es privada|Your account is private
Tu cuenta es pública|Your account is public
Cuenta privada|Private account
Elegir mi usuario|Choose my username
Subir fotos|Upload photos
Comentar|Comment
Salir en Todos|Appear in All
Premium y Barista IA|Premium and AI Barista
Toca uno para quitárselo.|Tap one to take it away.
Suspender la cuenta|Suspend the account
Lo que puede hacer|What they can do
Lo que tiene|What they have
REGALARLE ALGO|GIVE THEM SOMETHING
Cambiar nombre, usuario o texto|Change name, username or bio
Ver su perfil|See their profile
Quitar su foto de perfil|Remove their profile photo
Perfil cambiado|Profile changed
Cambiar su perfil|Change their profile
¿Quitárselo?|Take it away?
Deja de tenerlo y de llevarlo puesto.|They lose it and stop wearing it.
Quitado|Taken away
¿Quitar su foto de perfil?|Remove their profile photo?
Podrá poner otra.|They can add another one.
¿Borrar todo lo que ha subido?|Delete everything they’ve uploaded?
Se borran sus fotos y recetas compartidas, con sus notas y comentarios.|Their shared photos and recipes go, with their ratings and comments.
Borrar todo|Delete all
Todo borrado|All deleted
Ya puede volver a entrar|They can sign in again
¿Suspender esta cuenta?|Suspend this account?
Se cierra su sesión y no podrá entrar hasta que tú quieras.|They’re signed out and can’t get in until you say so.
No se borra nada.|Nothing is deleted.
Suspender|Suspend
Cuenta suspendida|Account suspended
Sobre esta persona|About this person
También lleva la app: no se puede gestionar.|They run the app too: you can’t manage them.
Aún no le has regalado nada.|You haven’t given them anything yet.
Dejarle entrar otra vez|Let them back in
Buscar a una persona|Find a person
¿Eliminar este diseño?|Delete this design?
Quien ya lo tiene se lo queda.|Anyone who has it keeps it.
Diseño eliminado|Design deleted
El oro es solo tuyo: no se puede regalar.|Gold is yours alone: it can’t be gifted.
El oro es solo tuyo: te lo puedes poner, pero no regalar.|Gold is yours alone: you can wear it, but not gift it.
Así le llega|How it reaches them
Le mandas el enlace|You send the link
Tienes un regalo en Saturday Cafe.|You have a gift in Saturday Cafe.
Ábrelo aquí:|Open it here:
O pon este código en tu perfil:|Or enter this code in your profile:
Regalo copiado|Gift copied
Lo toca y entra|They tap it and go in
Si no tiene cuenta, la crea y el regalo le espera.|If they have no account, they create one and the gift waits.
Abre la caja y se lo pone|They open the box and wear it
No puede cambiarlo: solo llevarlo o quitárselo.|They can’t change it: only wear it or take it off.
PROBARLO|TRY IT
Escuchando tu audio…|Listening to your audio…
Escribe o cuéntamelo|Type or just tell me
Los audios se pasan a texto en Cloudflare y no se guardan.|Audio is turned into text on Cloudflare and isn’t stored.
Cancelar el audio|Cancel the audio
Enviar el audio|Send the audio
Mandar un audio|Send an audio message
La voz no está disponible ahora.|Voice isn’t available right now.
Escríbelo.|Please type it.
No se ha podido escuchar el audio.|The audio couldn’t be heard.
No se ha oído nada.|Nothing was heard.
Prueba otra vez.|Try again.
Da permiso al micrófono en los ajustes de tu móvil.|Allow the microphone in your phone settings.
El CEO te ha quitado este permiso.|The CEO has removed this permission.
Tu cuenta está suspendida.|Your account is suspended.
Tienes un regalo.|You have a gift.
Entra o crea tu cuenta y se abre solo.|Sign in or create your account and it opens by itself.
Desliza el dedo por las estrellas: 4,5 también vale.|Slide your finger across the stars: 4.5 counts too.
Toca el micrófono y manda un audio.|Tap the microphone and send an audio message.
Pública o privada|Public or private
Elige en tu perfil quién ve tu cuenta.|Choose who sees your account in your profile.
En tu perfil, Marcos y códigos.|In your profile, Frames and codes.
Los marcos solo llegan de regalo.|Frames only come as gifts.
Quién ha subido foto|Who has uploaded a photo
Avisos, racha, juego y curiosidad|Notifications, streak, game and fact
Qué se ve en la app|What the app shows
Es de Premium|It’s a Premium feature
Pregúntale por tus cafés y recetas|Ask about your coffees and recipes
Busca en tus cafés, recetas y tazas.|It searches your coffees, recipes and cups.
¿Cuál es mi mejor café?|What’s my best coffee?
Tu marco|Your frame
Tu fondo|Your background
Grosor|Thickness
Fino|Thin
Grueso|Thick
Que se mueva|Moving
Brillo alrededor|Glow around it
¿Tienes un código?|Do you have a code?
Cada código abre marcos y fondos nuevos.|Each code unlocks new frames and backgrounds.
Degradado de oro|Gold gradient
Pareja|Couple
Dos anillos|Two rings
Rubor|Blush
Terciopelo|Velvet
Porcelana|Porcelain
Tinta|Ink
Raya diplomática|Pinstripe
El Barista IA y lo demás, para siempre|The AI Barista and the rest, forever
Le llega un aviso y ya lo tiene, sin código.|They get a notification and it’s theirs, no code needed.
Buscar a quién regalar|Search who to give to
Lo verá todo el mundo arriba en Inicio|Everyone will see it at the top of Home
Este sábado, cata a las 11|Tasting this Saturday at 11
MANDAR A TODOS|SEND TO EVERYONE
Quitar el mensaje|Remove the message
Ya lo ven todos en Inicio|Everyone can see it on Home now
Mensaje quitado|Message removed
Lo han usado:|Used by:
Cómo va|How it’s going
personas|people
nuevas esta semana|new this week
fotos esta semana|photos this week
notas esta semana|ratings this week
denuncias|reports
Crear un código|Create a code
Para regalar marcos o Premium|To give frames or Premium
Regalar a una persona|Give to one person
Sin código. Le llega un aviso|No code. They get a notification
¿A quién?|To whom?
Mensaje para todos|Message to everyone
Sale arriba en Inicio|Shows at the top of Home
Las fotos, en grande.|Photos, nice and big.
Las caras de arriba son las que te falta puntuar.|The faces up top are the ones you haven’t rated yet.
Cada día que abres la app suma uno.|Every day you open the app adds one.
La tienes en tu perfil.|It’s on your profile.
Una al día. Puedes saltarte dos días al mes.|One a day. You can skip two days a month.
Cada lunes, otro dibujo. En Friends.|A new design every Monday. In Friends.
El barista responde más corto|The barista gives shorter answers
Y busca en tus cafés, recetas y tazas.|And searches your coffees, recipes and cups.
Cafés y cafeterías juntos|Coffees and cafés together
En Journal, Degustaciones.|In Journal, Tastings.
Marcos a tu gusto|Frames your way
Cambia grosor, giro y brillo. Y el fondo, aparte.|Change thickness, motion and glow. And the background, separately.
Subo mis cafés a Saturday Cafe y nos los puntuamos. Entra con mi enlace:|I post my coffees on Saturday Cafe and we rate each other’s. Join with my link:
Molino de espresso|Espresso grinder
Molino de filtro|Filter grinder
Foto|Photo
Avisos en Inicio|Notifications on Home
Solicitudes, me gusta, comentarios y tus cafés.|Requests, likes, comments and your coffees.
Cada código abre marcos y fondos distintos. En tu perfil.|Each code opens different frames and backgrounds. In your profile.
Busca amigos desde el feed|Find friends from the feed
Escribe un nombre y añádelo ahí mismo.|Type a name and add them right there.
Un feed más pequeño|A smaller feed
Todo lo que puedes añadir está en un solo botón.|Everything you can add is behind one button.
Tu receta en una imagen|Your recipe as an image
Con Premium, para mandarla por WhatsApp.|With Premium, to send on WhatsApp.
Amigos de ejemplo|Sample friends
Para ver el feed con vida. En tu perfil, Cuenta.|To see the feed come alive. In your profile, Account.
Familia|Family
Audiovisual|Filmmaker
Música|Music
Clásicos|Classics
Sello de oro|Gold seal
Anillo Saturday|Saturday Ring
Luz cálida|Warm light
Corona|Crown
Ónix|Onyx
Mármol y oro|Marble and gold
Corazones|Hearts
Oro rosa|Rose gold
Luces de casa|Home lights
Película|Film
Grabando|Recording
Celuloide|Celluloid
Diafragma|Aperture
Vinilo|Vinyl
Ritmo|Beat
Surcos|Grooves
Manómetro|Gauge
Marcos y códigos|Frames and codes
Tu marco, tu fondo y tus códigos|Your frame, background and codes
Elige tu marco|Choose your frame
Se abren con un código|Opened with a code
Escribe tu código|Type your code
Usar|Use
Código aceptado|Code accepted
Crear y regalar códigos|Create and gift codes
Crear códigos|Create codes
Elige qué abre cada código. Puedes juntar varias colecciones.|Choose what each code opens. You can combine collections.
Quitar el marco|Remove the frame
Cada código abre marcos y fondos distintos. Los que consigas se quedan aquí.|Each code opens different frames and backgrounds. The ones you get stay here.
Ya eres Premium|You’re Premium now
Ver los demás|See the others
Dar Premium|Give Premium
La IA y lo demás, para siempre|AI and the rest, forever
Con Premium y sin límite, quien encuentre el código usará la IA a tu cargo. Mejor pon un tope.|With Premium and no limit, anyone who finds the code uses the AI at your cost. Better set a cap.
Un regalo para tu perfil de Saturday Cafe. En tu perfil, entra en «Marcos y códigos» y pon:|A gift for your Saturday Cafe profile. In your profile, open “Frames and codes” and type:
Crea y corrige tus recetas|Creates and fixes your recipes
Recetas como imagen|Recipes as images
Para mandarlas por WhatsApp|To send on WhatsApp
Más huecos en tu perfil|More slots on your profile
Otra foto, tu cafetería y tu equipo|Another photo, your café and your gear
Más huecos con Premium|More slots with Premium
Invita a 5 amigos y lo tienes un año. Con 10, para siempre.|Invite 5 friends and it’s yours for a year. With 10, forever.
Eso es de Premium.|That’s a Premium feature.
Eres Premium|You’re Premium
Con 5 amigos, un año de Premium|With 5 friends, a year of Premium
Un año de Premium|A year of Premium
un año de Premium|get a year of Premium
Con diez, para siempre.|With ten, forever.
Como imagen, para WhatsApp|As an image, for WhatsApp
En el feed|In the feed
Receta en imagen|Recipe image
Negro|Black
Blanco|White
MANDAR|SEND
Otra foto|Another photo
Añadir otra foto|Add another photo
Mi cafetería|My café
Mi equipo|My gear
Aún no tienes cafeterías|You don’t have any cafés yet
Aún no has añadido tu equipo|You haven’t added your gear yet
Molinos, máquina y cafeteras|Grinders, machine and brewers
Cafés, favoritos y colecciones|Coffees, favourites and collections
Avisos, racha, cafés, juego y curiosidad|Notifications, streak, coffees, game and fact
Idioma, nombre, sonido y animación|Language, name, sound and animation
Novedades, seguridad y tus datos|What’s new, security and your data
Puestos. Toca para quitarlos|On. Tap to remove them
Para ver el feed con vida|To see the feed come alive
Amigos de ejemplo. Solo los ves tú.|Sample friends. Only you see them.
Quitar los amigos de ejemplo|Remove the sample friends
Ver un ejemplo con amigos|See an example with friends
Busca a tus amigos|Find your friends
Mándale tu enlace. Al crear su cuenta ya seréis amigos.|Send them your link. Once they sign up you’ll be friends.
Mandar mi enlace|Send my link
Invitar por WhatsApp|Invite on WhatsApp
Invitar y ganar Premium|Invite and earn Premium
Añadir al feed|Add to the feed
Quitar aviso|Dismiss
Le gusta lo que has compartido|Likes what you shared
Ha aceptado tu solicitud|Accepted your request
Ha entrado con tu enlace|Joined with your link
¿Cómo quedó tu café?|How was your coffee?
Está en su mejor momento|At its best right now
Tu mes ya está listo|Your month is ready
Aquí salen tus solicitudes, me gusta y comentarios.|Your requests, likes and comments show up here.
Personalizar|Customise
Marco|Frame
Sin marco|No frame
CEO|CEO
Oro|Gold
Plata|Silver
Granos|Beans
Oro líquido|Liquid gold
Polvo de oro|Gold dust
Seda negra|Black silk
Marcos y fondos especiales|Special frames and backgrounds
Códigos de regalo|Gift codes
Crea códigos y regálalos|Create codes and give them away
Marcos y fondos que nadie puede tener sin un código.|Frames and backgrounds nobody can have without a code.
Cuánta gente puede usarlo|How many people can use it
Una persona|One person
Sin límite|No limit
Tu propio código, si quieres|Your own code, if you like
CREAR CÓDIGO|CREATE CODE
Código creado|Code created
REGALAR|GIVE IT
Regalar|Give it
Tus códigos|Your codes
1 uso|1 use
¿Eliminar este código?|Delete this code?
Nadie más podrá usarlo. Quien ya lo usó se queda con su regalo.|Nobody else will be able to use it. Anyone who already did keeps their gift.
Código eliminado|Code deleted
Solo para quien lleva la app|Only for whoever runs the app
Si tienes un código, úsalo desde tu perfil.|If you have a code, use it from your profile.
Todo es tuyo|It’s all yours
Es para ti|It’s for you
PONÉRMELO|WEAR IT
Ahora no|Not now
Ya lo llevas puesto|You’re wearing it
Ese código ya no tiene usos.|That code has no uses left.
Ya tienes un código igual.|You already have a code like that.
Entre 5 y 20 letras o números.|Between 5 and 20 letters or numbers.
Eso solo se consigue con un código.|You can only get that with a code.
Un regalo para tu perfil de Saturday Cafe. Entra en tu perfil, toca «Tengo un código» y pon:|A gift for your Saturday Cafe profile. Open your profile, tap “I have a code” and enter:
Algo ha fallado aquí|Something broke here
El resto de la app sigue funcionando.|The rest of the app still works.
APUNTAR EL DE HOY|LOG TODAY’S
Hoy ya cuenta|Today already counts
Juego diario|Daily game
Nueva receta|New recipe
Compartir en el feed|Share to the feed
Añadir receta|Add recipe
Añadir nota|Add note
Esta semana|This week
Semana pasada|Last week
¿Qué has preparado?|What have you made?
De quién|Whose
Cargando|Loading
No se puede cargar el feed|Can’t load the feed
Todavía no hay nada más|Nothing else yet
Se quita del feed para todos.|It’s removed from the feed for everyone.
publicación|post
publicaciones|posts
EDITAR MI PERFIL|EDIT MY PROFILE
Verme como los demás|See it as others do
Qué sale en Inicio|What shows on Home
Mi racha|My streak
Fondo|Background
Liso|Plain
Niebla|Mist
Anillos|Rings
Puntos|Dots
Líneas|Lines
Foto de perfil|Profile photo
Cambiar foto de perfil|Change profile photo
Elegir foto|Choose a photo
Elegir otra foto|Choose another photo
De tu galería o con la cámara|From your library or the camera
Quitar la foto|Remove the photo
Foto quitada|Photo removed
Añadir mi latte art|Add my latte art
Mi latte art|My latte art
Mejor café|Best coffee
Mejor receta|Best recipe
Mi mejor café|My best coffee
Mi mejor receta|My best recipe
Aún no tienes cafés guardados|You haven’t saved any coffees yet
Nota media|Average rating
Añadir algo sobre ti|Add something about you
He probado uno|I tried one
Nombre, sitio y nota|Name, place and rating
Un filtro en una cafetería, una cata, el espresso de un amigo. Aquí quedan todos.|A filter at a café, a cupping, a friend’s espresso. They all live here.
Añadir más datos|Add more details
Mi mes en café|My month in coffee
Resumen de tu mes en café|Summary of your month in coffee
Imagen guardada|Image saved
El mejor|The best
cafés|coffees
Hazlo por mí|Do it for me
Empezar otra|Start over
Cambiar|Change
Barista, en el centro|Barista, front and centre
El botón blanco del menú. Está en todas partes.|The white button in the menu. It’s everywhere.
Tu perfil|Your profile
Toca tu cara, arriba a la derecha. Pon tu foto, un fondo y tus favoritos.|Tap your face, top right. Add your photo, a background and your favourites.
Un feed más simple|A simpler feed
Cuadraditos por semanas. Toca uno para verlo y comentar.|Little squares, week by week. Tap one to see it and comment.
Tus recetas, por café|Your recipes, by coffee
Primero el origen y el nombre. Debajo, cómo se hace.|Origin and name first. How it’s made, underneath.
Apuntar una degustación|Log a tasting
Ahora es lo primero del Journal.|It’s now the first thing in Journal.
Una imagen con tu mes para compartir. En Journal, Preparaciones.|A picture of your month to share. In Journal, under Brews.
Filtro|Filter
Mañana, otro distinto.|A different one tomorrow.
Dibuja en tu café|Draw on your coffee
Taza de café para dibujar|Coffee cup to draw on
Despacio sale gordo. Rápido, fino.|Slow pours thick. Fast pours thin.
Otra taza|Another cup
Dibujo guardado|Drawing saved
Apila las tazas|Stack the cups
Soltar la taza|Drop the cup
Toca para soltar la taza justo encima.|Tap to drop the cup right on top.
¡Al suelo! Toca y empieza otra torre.|Down it goes! Tap to start another tower.
Moja todo el café|Wet all the coffee
Cama de café para mojar|Coffee bed to wet
Bloom perfecto. Ni un grano seco.|Perfect bloom. Not one dry grain.
Vierte con el dedo, en círculos, hasta mojar todos los granos.|Pour with your finger, in circles, until every grain is wet.
Otro café|Another coffee
Encuentra la pareja|Find the pair
Carta tapada|Face-down card
Todas emparejadas.|All matched.
Encuentra las cafeteras iguales.|Find the matching brewers.
Repartir otra vez|Deal again
Ordena las letras|Unscramble the word
La variedad más famosa de Panamá.|Panama’s most famous variety.
Una cafetera de cristal inventada por un químico.|A glass brewer invented by a chemist.
Quien está al otro lado de la barra.|The person on the other side of the bar.
El primer vertido, cuando el café burbujea.|The first pour, when the coffee bubbles.
Corto, intenso y a nueve bares.|Short, intense and at nine bars.
Una variedad con nombre de isla.|A variety named after an island.
Un cono de cerámica lleno de pliegues.|A ceramic cone full of folds.
Un espresso con un poco de leche.|An espresso with a little milk.
La especie con más cafeína.|The species with the most caffeine.
La capa dorada del espresso.|The golden layer on an espresso.
Un Bourbon que se quedó bajito.|A Bourbon that stayed short.
Horas en agua fría.|Hours in cold water.
Una región cafetera de Colombia.|A coffee region in Colombia.
Mucha leche y a veces un dibujo.|Lots of milk and sometimes a drawing.
Tu palabra|Your word
Esa es.|That’s it.
Casi. Toca una letra para quitarla.|Almost. Tap a letter to remove it.
Toca las letras en orden.|Tap the letters in order.
Otra palabra|Another word
Novedades|What’s new
Cerrar novedades|Close what’s new
Mira qué hay nuevo en la app|See what’s new in the app
Tus recetas tienen su propio apartado en el menú.|Your recipes have their own place in the menu.
La app también en inglés. Se cambia en Profile, en Ajustes.|The app is now in English too. Change it in Profile, under Settings.
En casa|At home
Fuera|Out
Preparado|Brewed
Café|Coffee
Día sin café.|A day without coffee.
Nada apuntado.|Nothing logged.
Me tomé uno en casa|I had one at home
Me tomé uno fuera|I had one out
Quitar la marca|Remove the mark
Ese día no tomé|I didn’t have any
¿Qué fue?|What was it?
APUNTAR|LOG IT
Mes anterior|Previous month
Mes siguiente|Next month
Toca un día para apuntarlo.|Tap a day to log it.
¿De dónde es?|Where is it from?
Proceso|Process
Tueste|Roast
Nombre, si quieres|Name, if you like
Mi café|My coffee
GUARDAR CAFÉ|SAVE COFFEE
Rellenar la ficha completa|Fill in all the details
Añadir un café|Add a coffee
Añadir otro café|Add another coffee
Café añadido a este mes|Coffee added to this month
Preparar con este café|Brew with this coffee
Es el que estoy usando|It’s the one I’m using
En el molino|In the grinder
Ver su ficha|See its details
Quitar de este mes|Remove from this month
Mis cafés de este mes|My coffees this month
¿Qué café tienes este mes?|Which coffees do you have this month?
Añadir café|Add coffee
Tocando opciones|Just by tapping
Mi colección|My collection
Registrar nuevo café|Add a new coffee
Tu primera bolsa|Your first bag
Registra el café que tienes abierto. Con el origen, el proceso y la fecha de tueste, las recetas salen mucho más afinadas.|Add the coffee you have open. With its origin, process and roast date, recipes turn out much sharper.
Nombre, origen, variedad o nota|Name, origin, variety or note
Buscar cafés|Search coffees
Filtros|Filters
Quitar filtro|Remove filter
Quitar filtros|Clear filters
Filtrar y ordenar|Filter and sort
Ordenar|Sort
Recientes|Recent
Fecha de tueste|Roast date
Mejor valorados|Best rated
Menos de 2 semanas|Under 2 weeks
De 2 a 6 semanas|2 to 6 weeks
Más de 6 semanas|Over 6 weeks
País|Country
Tostador|Roaster
Variedad|Variety
Variedades|Varieties
Ver cafés|See coffees
Estado|Status
En uso|In use
Terminados|Finished
Terminado|Finished
Ningún café coincide con la búsqueda.|No coffee matches your search.
Cuando acabes una bolsa, márcala como terminada en su ficha.|When you finish a bag, mark it as finished in its details.
No tienes ningún café en uso.|You have no coffee in use.
Este café ya no está|This coffee is gone
Puede que lo hayas eliminado en otro dispositivo.|You may have deleted it on another device.
Puede que la hayas eliminado en otro dispositivo.|You may have deleted it on another device.
Acidez|Acidity
Dulzor|Sweetness
Cuerpo|Body
Intensidad|Intensity
Claridad|Clarity
Eliminar café|Delete coffee
Tus recetas y preparaciones se conservan.|Your recipes and brews are kept.
Añadir a una colección|Add to a collection
Usar como café actual|Use as current coffee
Es tu café actual|It’s your current coffee
Volver a ponerlo en uso|Put it back in use
Marcar como terminado|Mark as finished
días de tueste|days since roast
tu media|your average
preparación|brew
preparaciones|brews
quedan, aprox.|left, approx.
PREPARAR|BREW
En taza|In the cup
Origen|Origin
Región|Region
Finca|Farm
Productor|Producer
Altitud|Altitude
Sin datos. Añádelos desde el lápiz y las recetas serán más precisas.|No details yet. Add them with the pencil and recipes will be more precise.
La bolsa|The bag
Tostado|Roasted
Comprado|Bought
Abierto|Opened
Molino|Grinder
Método|Method
Máquina|Machine
Agua|Water
Filtros y accesorios|Filters and accessories
Tu mejor taza|Your best cup
Recetas|Recipes
Pulsa Preparar para crear la primera.|Tap Brew to create the first one.
Preparaciones|Brews
General|General
Nombre del café|Coffee name
País de origen|Country of origin
Altitud (m s. n. m.)|Altitude (masl)
Nivel de tueste|Roast level
Compra|Purchase
Apertura|Opening
Notas de cata|Tasting notes
Perfil de sabor|Flavour profile
Fragancia|Fragrance
Flores blancas, piel de limón|White flowers, lemon peel
Sabores predominantes|Main flavours
Equipo|Equipment
Añade tu molino en Profile y aparecerá aquí.|Add your grinder in Profile and it will show up here.
Máquina de espresso|Espresso machine
Comentarios|Comments
No he podido leer datos nuevos.|I couldn’t read anything new.
Café registrado|Coffee added
Nuevo café|New coffee
Editar café|Edit coffee
Solo el nombre es necesario. Lo demás puedes completarlo otro día.|Only the name is required. Fill in the rest another day.
Los cambios se guardan solos.|Changes save themselves.
Fotografía|Photo
Fotografías|Photos
Paquete|Bag
Leyendo la etiqueta…|Reading the label…
Rellenar con la foto|Fill in from the photo
Lavado|Washed
Anaeróbico|Anaerobic
Co-fermentado|Co-fermented
Maceración carbónica|Carbonic maceration
Semilavado|Semi-washed
Etiopía|Ethiopia
Kenia|Kenya
Brasil|Brazil
Panamá|Panama
México|Mexico
Perú|Peru
Ruanda|Rwanda
R. D. del Congo|DR Congo
Papúa Nueva Guinea|Papua New Guinea
Tailandia|Thailand
Estados Unidos (Hawái)|United States (Hawaii)
Mezcla|Blend
Melocotón|Peach
Albaricoque|Apricot
Jazmín|Jasmine
Bergamota|Bergamot
Limón|Lemon
Naranja|Orange
Mandarina|Mandarin
Pomelo|Grapefruit
Fresa|Strawberry
Frambuesa|Raspberry
Arándano|Blueberry
Mora|Blackberry
Cereza|Cherry
Uva|Grape
Manzana|Apple
Pera|Pear
Ciruela|Plum
Piña|Pineapple
Maracuyá|Passion fruit
Lichi|Lychee
Rosa|Rose
Té negro|Black tea
Miel|Honey
Caramelo|Caramel
Panela|Panela
Vainilla|Vanilla
Cacao|Cocoa
Avellana|Hazelnut
Almendra|Almond
Canela|Cinnamon
Vino tinto|Red wine
Ron|Rum
Afrutado|Fruity
Floral|Floral
Cítrico|Citrus
Dulce|Sweet
Achocolatado|Chocolatey
Especiado|Spicy
Fermentado|Fermented
Limpio|Clean
Complejo|Complex
Claro|Light
Medio claro|Medium light
Medio|Medium
Medio oscuro|Medium dark
Oscuro|Dark
Equilibrio|Balance
Precisión 15 g|Precision 15 g
De serie, doble|Stock, double
De serie, simple|Stock, single
Presurizada|Pressurised
Demasiado ácido|Too sour
Demasiado amargo|Too bitter
Demasiado astringente|Too astringent
Aguado|Watery
Demasiado intenso|Too strong
Poco dulce|Not sweet enough
Sin claridad de sabores|Muddy flavours
Extracción demasiado rápida|Ran too fast
Extracción demasiado lenta|Ran too slow
Perfecto|Perfect
Método eliminado|Deleted method
Papel cónico|Conical paper
Papel cónico 01|Conical paper 01
Papel cónico 02|Conical paper 02
Papel ondulado (wave)|Wave paper
Papel plano OREA|OREA flat paper
Papel Chemex|Chemex paper
Papel Wave 185|Wave 185 paper
Papel Wave 155|Wave 155 paper
Papel AeroPress|AeroPress paper
Metálico|Metal
Doble papel|Double paper
Malla metálica|Metal mesh
Sin filtro|No filter
Papel inferior|Bottom paper
Papel y puck screen|Paper and puck screen
Tazas|Cups
Café molido|Ground coffee
dosis|dose
café en taza|coffee in the cup
agua|water
Tiempo|Time
Molienda|Grind
Tu molino no llega|Your grinder can’t go that fine
Añadir mi molino|Add my grinder
Temperatura|Temperature
Presión|Pressure
Preinfusión|Pre-infusion
segundos|seconds
Volver a los valores recomendados|Back to the suggested values
Más detalles|More details
Qué buscas en la taza|What you want in the cup
Objetivo|Goal
Sin molino|No grinder
Cesta|Basket
Papel o pantalla|Paper or screen
Que la haga la IA|Let AI make it
Con IA|With AI
El barista está preparando tu receta…|The barista is preparing your recipe…
Calculando…|Working it out…
Tipo|Type
MARCA LAS QUE SOBREN|TICK THE ONES TO DELETE
Elegida|Selected
Sin elegir|Not selected
No hay recetas aquí todavía.|No recipes here yet.
Aún no hay recetas|No recipes yet
Elige un café y un método. La receta queda guardada para repetirla cuando quieras.|Choose a coffee and a method. The recipe is saved so you can repeat it any time.
Crear receta|Create recipe
¿Eliminar esta receta?|Delete this recipe?
Se eliminan con todas sus versiones.|All their versions are deleted too.
Tus preparaciones se conservan en el Journal.|Your brews stay in the Journal.
Receta eliminada|Recipe deleted
Evolución|Progress
Versión|Version
Nota|Rating
la mejor|the best
Rendimiento|Yield
Dosis|Dose
Vertidos|Pours
Preparación del puck|Puck prep
Esta receta ya no está|This recipe is gone
Eliminar receta|Delete recipe
Se elimina solo esta versión. Tus preparaciones se conservan en el Journal.|Only this version is deleted. Your brews stay in the Journal.
Registrar sin temporizador|Log without the timer
Duplicar como receta nueva|Duplicate as a new recipe
café|coffee
en taza|in the cup
ratio|ratio
temperatura|temperature
tiempo|time
EMPEZAR|START
Anotar mi ajuste|Note my setting
Paso a paso|Step by step
Por qué así|Why this way
Receta del AI Barista a partir de tu ficha.|Recipe by the AI Barista, based on your coffee.
Receta editada por ti.|Recipe edited by you.
Receta calculada por la app con reglas de extracción, sin IA.|Recipe worked out by the app’s extraction rules, without AI.
Detalles|Details
Receta no encontrada|Recipe not found
Dosis, agua y temperatura tienen que ser mayores que cero|Dose, water and temperature must be above zero
Añade al menos un paso|Add at least one step
Ajuste anotado por ti.|Setting noted by you.
Receta guardada|Recipe saved
Editar receta|Edit recipe
Ya la has preparado, así que se guardará como versión nueva y la original queda intacta.|You’ve already brewed it, so it will be saved as a new version and the original stays as it is.
TDS del agua|Water TDS
Agua utilizada|Water used
Distribución y preparación del puck|Distribution and puck prep
Pasos|Steps
Añadir paso|Add step
Paso nuevo|New step
Paso|Step
Quitar paso|Remove step
Segundo|Second
Báscula al acabar|Scale at the end
gramos acumulados|total grams
GUARDAR VERSIÓN NUEVA|SAVE NEW VERSION
Preparación|Prep
Mapa de sabor|Flavour map
Ácido|Sour
Amargo|Bitter
Intenso|Strong
Equilibrado|Balanced
Mueve el punto|Move the dot
Esta preparación ya no está|This brew is gone
Eliminar preparación|Delete brew
Desaparece del Journal y de tus estadísticas.|It disappears from the Journal and your stats.
¿Cómo ha quedado?|How did it turn out?
Ver la receta|See the recipe
Ver el café|See the coffee
Tu valoración|Your rating
Qué has notado|What you noticed
Sensaciones|What you tasted
Lo que quieras recordar de esta taza|Anything you want to remember about this cup
Dejarlo para luego|Leave it for later
Perfil|Profile
Cómo se preparó|How it was brewed
Receta|Recipe
Tiempo real|Actual time
Molienda real|Actual grind
Sin número|No number
Corrige lo que cambiaste sobre la marcha. La app usa estos números para tus próximas recetas.|Correct anything you changed on the go. The app uses these numbers for your next recipes.
Falta la receta|The recipe is missing
Esta preparación ya no tiene receta, así que no hay nada que ajustar.|This brew no longer has a recipe, so there’s nothing to adjust.
El barista está analizando tu taza…|The barista is looking at your cup…
Analizando tu taza…|Looking at your cup…
la molienda|the grind
la temperatura|the temperature
el agua|the water
lo que cae en taza|the yield
la dosis|the dose
el tiempo|the time
los vertidos|the pours
el rendimiento|the yield
PROBAR EL CAMBIO|TRY THE CHANGE
Guardar para otro día|Save for another day
AÑADIR DETALLES|ADD DETAILS
Receta en favoritos|Recipe added to favourites
GUARDAR COMO FAVORITA|SAVE AS FAVOURITE
Repetirla|Repeat it
¿Por qué?|Why?
Lo propone el Barista IA.|Suggested by the AI Barista.
Lo proponen las reglas de la app, sin IA.|Suggested by the app’s rules, without AI.
Volver a preguntar a la IA|Ask the AI again
Elige otra para empezar.|Choose another one to start.
Reiniciar|Restart
El tiempo vuelve a cero y se recuperan los pasos de la receta.|The time goes back to zero and the recipe’s steps are restored.
Ajustar pasos|Adjust steps
Los cambios valen para esta preparación y quedan en su registro.|Changes apply to this brew and stay in its log.
Guardado en tu Journal|Saved to your Journal
Salir de la preparación|Leave this brew
Se detiene el temporizador y no se guarda nada.|The timer stops and nothing is saved.
Salir|Leave
Prepara el equipo|Get your gear ready
EN PAUSA|PAUSED
Sonido|Sound
Báscula|Scale
Vierte ahora|Pour now
Enjuaga el filtro y precalienta|Rinse the filter and preheat
Precalienta|Preheat
Cuando termine de caer, guárdalo.|When it finishes dripping, save it.
TERMINAR|FINISH
PAUSAR|PAUSE
REANUDAR|RESUME
COMENZAR|START
Siguiente paso|Next step
Terminar ya|Finish now
Degustaciones|Tastings
Cafeterías|Cafés
Cafetería|Café
Estadísticas|Stats
Añadir cafetería|Add café
Apartados|Sections
Aquí queda todo lo que preparas|Everything you brew lives here
Cada vez que termines el temporizador, la preparación se guarda sola con su receta, molienda y tiempo.|Every time you finish the timer, the brew saves itself with its recipe, grind and time.
Preparar café|Brew coffee
Café, método o comentario|Coffee, method or comment
Buscar preparaciones|Search brews
Sin valorar|Not rated
Nada coincide con la búsqueda.|Nothing matches your search.
Café, cafetería, tostador o nota|Coffee, café, roaster or note
Buscar degustaciones|Search tastings
Este registro ya no está|This entry is gone
Eliminar degustación|Delete tasting
Añadido a tu colección|Added to your collection
Lo he comprado, pasar a mis cafés|I bought it, move it to my coffees
de 5|out of 5
tu valoración|your rating
Notas|Notes
Qué me ha gustado|What I liked
Qué mejoraría|What I’d improve
Bebida|Drink
El café|The coffee
Cafetería guardada|Saved café
Otro lugar|Somewhere else
Dónde lo has probado|Where you tried it
Nombre de la cafetería|Café name
Al guardar se añade también a tus cafeterías.|Saving also adds it to your cafés.
Tu opinión|Your opinion
Valoración general|Overall rating
Reseña|Review
Muy limpio, buena acidez, mucho dulzor y un final muy agradable|Very clean, nice acidity, lots of sweetness and a lovely finish
Guardado en tu diario|Saved to your journal
Café probado|Coffee tried
Editar registro|Edit entry
Sin ciudad|No city
BUSCAR CAFETERÍAS|FIND CAFÉS
Las cafeterías que visitas|The cafés you visit
Estés en casa o de viaje: elige la ciudad, toca la cafetería y apunta lo que te tomaste.|At home or travelling: choose the city, tap the café and log what you had.
Escribirla a mano|Type it in
Nombre o ciudad|Name or city
Buscar cafeterías|Search cafés
Sin cafés apuntados|No coffees logged
Esta cafetería ya no está|This café is gone
Eliminar cafetería|Delete café
Los cafés que probaste allí se conservan en tu diario.|The coffees you tried there stay in your journal.
Lo que he probado aquí|What I’ve tried here
Todavía nada.|Nothing yet.
Todavía nada|Nothing yet
Dirección|Address
Visita|Visit
Cómo llegar|Directions
Abrir en Google Maps|Open in Google Maps
Cafetería guardada en tu mes|Café saved to your month
Nueva cafetería|New café
Editar cafetería|Edit café
Ciudad|City
Fecha de visita|Date visited
Web o Instagram|Website or Instagram
@cafeteria|@cafe
Aún no hay números|No numbers yet
Con tu primera preparación empezarás a ver métodos, orígenes y cómo mejoran tus tazas.|After your first brew you’ll start to see methods, origins and how your cups improve.
valoración media|average rating
café probado fuera|coffee tried out
cafés probados fuera|coffees tried out
media fuera|average out
Evolución de tus tazas|How your cups are going
Métodos|Methods
Orígenes|Origins
Cafés mejor valorados|Best-rated coffees
Recetas que mejor te salen|Recipes you make best
Falta el nombre de la cafetería|The café’s name is missing
Toca qué te tomaste|Tap what you had
Apuntado en tu mes|Logged in your month
¿Qué te tomaste?|What did you have?
¿De dónde era el café?|Where was the coffee from?
¿A qué te supo?|What did it taste like?
¿Qué nota le das?|How would you rate it?
Solo guardar la cafetería|Just save the café
Otra cafetería|Another café
No aparece. Puedes añadirla con «Otra cafetería».|Not found. You can add it with “Another café”.
No hay conexión.|No connection.
Has llegado al tope de búsquedas de hoy.|You’ve reached today’s search limit.
El buscador de cafeterías no responde ahora mismo.|The café search isn’t responding right now.
¿Dónde estás?|Where are you?
Elige una ciudad y te enseñamos sus cafeterías.|Choose a city and we’ll show you its cafés.
Ciudad o país|City or country
No encuentro ese sitio. Prueba con la ciudad grande más cercana.|I can’t find that place. Try the nearest big city.
Donde ya has estado|Where you’ve been
Ideas de viaje|Travel ideas
Cambiar ciudad|Change city
Buscar cafetería|Search café
Si no está en la lista|If it’s not on the list
Buscando cafeterías…|Looking for cafés…
La búsqueda online funciona en la app web. Aquí puedes añadir la cafetería a mano.|Online search works in the web app. Here you can add the café yourself.
Datos de|Data from
y sus colaboradores.|and its contributors.
¿Qué receta me va mejor hoy?|Which recipe suits me best today?
¿Por qué me sale ácido el espresso?|Why does my espresso taste sour?
¿Qué café debería comprar?|Which coffee should I buy?
Barista IA|AI Barista
Hazme una receta|Make me a recipe
Elige el café y el método|Choose the coffee and method
Arregla mi última taza|Fix my last cup
Tu última preparación|Your last brew
Lee la etiqueta de una bolsa|Read a bag’s label
Haz una foto y rellena la ficha|Take a photo and fill in the details
La IA está apagada|AI is off
Falta poner la clave de Claude en Cloudflare. En cuanto esté, este botón se enciende solo.|The Claude key still needs adding in Cloudflare. Once it’s there, this turns on by itself.
Claude no está disponible en esta vista.|Claude isn’t available in this view.
Para quien lleva la app: secreto ANTHROPIC_API_KEY en los ajustes del Worker.|For whoever runs the app: ANTHROPIC_API_KEY secret in the Worker’s settings.
Volver a comprobar|Check again
Mientras tanto, con las reglas de la app|Meanwhile, with the app’s rules
Conoce tus cafés, tu molino y tus tazas.|It knows your coffees, your grinder and your cups.
Pensando…|Thinking…
Tu pregunta|Your question
Pregunta lo que quieras|Ask anything
Enviar|Send
Tus preguntas y los datos de tus cafés se envían a Claude. Puede equivocarse.|Your questions and coffee data are sent to Claude. It can make mistakes.
No has dado permiso para usar Claude.|You haven’t allowed the use of Claude.
Has llegado al tope de consultas de hoy.|You’ve reached today’s limit.
La IA está saturada.|The AI is overloaded.
La IA no está configurada.|The AI isn’t set up.
La clave de la IA no funciona.|The AI key doesn’t work.
La IA no ha respondido bien.|The AI didn’t give a proper answer.
La propuesta de la IA no era válida.|The AI’s suggestion wasn’t valid.
La IA proponía un cambio demasiado grande.|The AI suggested too big a change.
He usado el cálculo de la app.|I used the app’s own calculation.
Cafés|Coffees
Molinos|Grinders
Colección nueva|New collection
Crear y añadir|Create and add
Elige un café|Choose a coffee
Mi molino|My grinder
Mi máquina|My machine
Mis cafeteras|My brewers
Molino para espresso|Espresso grinder
Molino para filtro|Filter grinder
Añadir otro molino|Add another grinder
Toca la tuya|Tap yours
Puedo ajustar la presión|I can adjust the pressure
Puedo ajustar la preinfusión|I can adjust the pre-infusion
Al hacer un filtro verás solo estas.|You’ll only see these when brewing filter.
Más equipo|More gear
Todos mis molinos|All my grinders
Agua y accesorios|Water and accessories
Métodos propios|My own methods
Sin añadir|Not added
Guardado|Saved
Colecciones|Collections
Ajustes|Settings
Idioma|Language
Quitar idioma|Dismiss language
No se ha podido cambiar el idioma|The language couldn’t be changed
Mi nombre|My name
¿Cómo te llamas?|What’s your name?
Mi taza ideal|My ideal cup
Lo que suelo buscar en una taza.|What I usually look for in a cup.
Sonido en cada paso|Sound at each step
Vibración en cada paso|Vibration at each step
Vibración al tocar|Vibration on tap
Animación al abrir|Opening animation
Ver la animación|Play the animation
Cuenta|Account
Lo último que ha cambiado en la app|The latest changes in the app
Activo|On
Apagado|Off
Cuenta y seguridad|Account and security
Cerrar sesión o eliminar la cuenta|Log out or delete your account
Exportar mis datos|Export my data
Copiar mis datos|Copy my data
Todo tu registro en JSON, sin las fotos|Your whole log as JSON, without photos
Al pedir una receta, un ajuste o hacerle una pregunta se envían a Claude los datos de tus cafés, tu molino y tus valoraciones.|When you ask for a recipe, an adjustment or a question, your coffee, grinder and rating data is sent to Claude.
Datos copiados|Data copied
No se ha podido copiar|Couldn’t copy
Molino añadido|Grinder added
Otro molino|Another grinder
Escribe la escala tal como la ves en el molino. No la convertiremos a la de otros modelos.|Write the scale as you see it on the grinder. We won’t convert it to other models.
Faltan la marca y el modelo|The brand and model are missing
Revisa la escala: el máximo debe superar al mínimo|Check the scale: the maximum must be above the minimum
GUARDAR MOLINO|SAVE GRINDER
Añadir molino|Add grinder
Marca o modelo|Brand or model
Buscar molino|Search grinder
Mazzer Mini, Eureka o el que tengas|Mazzer Mini, Eureka or whichever you have
Marca|Brand
Modelo|Model
Eléctrico|Electric
Manual|Manual
Eléctrico, de casa|Electric, home
Eléctrico, comercial|Electric, commercial
Muelas|Burrs
Planas, 64 mm|Flat, 64 mm
Planas, 54 mm|Flat, 54 mm
Planas, 65 mm|Flat, 65 mm
Planas, 71 mm|Flat, 71 mm
Planas, 80 mm|Flat, 80 mm
Planas, 98 mm|Flat, 98 mm
Planas cerámicas, 54 mm|Flat ceramic, 54 mm
Cónicas, 38 mm|Conical, 38 mm
Cónicas, 39 mm|Conical, 39 mm
Cónicas, 40 mm|Conical, 40 mm
Cónicas, 48 mm|Conical, 48 mm
Cónicas, 63 mm|Conical, 63 mm
Sistema de ajuste|Adjustment system
Sin pasos|Stepless
La escala cuenta|The scale counts
Números del dial|Dial numbers
Clics|Clicks
Vueltas|Turns
Mínimo|Minimum
Máximo|Maximum
Ajuste más pequeño|Smallest adjustment
V60 y Origami|V60 and Origami
Filtro en general|Filter in general
Molino no encontrado|Grinder not found
Quitar molino|Remove grinder
Las recetas que lo usan conservan su número de molienda.|Recipes that use it keep their grind number.
Usar para espresso|Use for espresso
Usar para filtro|Use for filter
Tu molino de espresso|Your espresso grinder
Tu molino de filtro|Your filter grinder
Quitar de mi equipo|Remove from my gear
Características|Features
Ajuste|Adjustment
Escala|Scale
Tus ajustes|Your settings
El número que uses con cada café quedará aquí, y mandará sobre cualquier tabla.|The number you use with each coffee will stay here, and it beats any chart.
Referencias publicadas|Published references
Dos molinos iguales pueden estar calibrados distinto.|Two identical grinders can be calibrated differently.
No hay cifras fiables para este molino, y preferimos no inventarlas. Anota tu número en la primera receta y los siguientes ajustes saldrán de ahí.|There are no reliable figures for this grinder, and we’d rather not make them up. Note your number in the first recipe and later adjustments will start from there.
Tamaño de cada corrección|Size of each correction
Cuántas posiciones del dial|How many dial positions
Cuánto|How much
mover la molienda cuando la app sugiere un punto más fino o más grueso.|to move the grind when the app suggests slightly finer or coarser.
Editar método|Edit method
Nuevo método|New method
Clever, Hario Switch, sifón|Clever, Hario Switch, siphon
Tipo de extracción|Type of extraction
Vertido|Pour
Inmersión|Immersion
Inmersión y presión|Immersion and pressure
Vertidos tras el bloom|Pours after the bloom
Ponle un nombre|Give it a name
Revisa los valores. El tiempo mínimo es 60 s|Check the values. The minimum time is 60 s
Método guardado|Method saved
Aparecen en Filtro junto a los demás.|They appear in Filter with the rest.
Añadir método|Add method
Lo que guardes aquí se sugiere al crear recetas y registrar cafés.|What you save here is suggested when you create recipes and add coffees.
Aguas|Waters
Agua del grifo filtrada|Filtered tap water
Báscula, hervidor, WDT|Scale, kettle, WDT
Hervidor de cuello de cisne|Gooseneck kettle
Tamper calibrado|Calibrated tamper
Toca el corazón en cualquier café, receta, preparación, cafetería o molino.|Tap the heart on any coffee, recipe, brew, café or grinder.
Crear colección|Create collection
Colección no encontrada|Collection not found
Eliminar colección|Delete collection
Lo que hay dentro no se borra.|What’s inside isn’t deleted.
Terminar de editar|Finish editing
Editar nombre y elementos|Edit name and items
Vacía por ahora|Empty for now
Abre cualquier ficha y, en los tres puntos, elige «Añadir a una colección».|Open any item and, in the three dots, choose “Add to a collection”.
Hay cambios sin subir. Conéctate antes de cerrar sesión.|Some changes haven’t uploaded. Get online before logging out.
La contraseña no es correcta.|The password isn’t right.
No se ha podido eliminar. Vuelve a intentarlo.|It couldn’t be deleted. Try again.
Cerrar sesión|Log out
Eliminar la cuenta|Delete account
Borra para siempre tus cafés, recetas, preparaciones, fotos y lo que hayas compartido. No se puede deshacer.|Deletes your coffees, recipes, brews, photos and anything you’ve shared, forever. This can’t be undone.
Escribe tu contraseña para confirmar|Type your password to confirm
Eliminar mi cuenta|Delete my account
Quiero eliminarla|I want to delete it
media|medium
media-fina|medium-fine
media-gruesa|medium-coarse
gruesa|coarse
fina|fine
Dial con 31 posiciones|Dial with 31 positions
Dial con 41 posiciones|Dial with 41 positions
Solo filtro. No llega a espresso.|Filter only. Not fine enough for espresso.
la guía de uso de Fellow|Fellow’s user guide
De espresso a prensa francesa.|From espresso to French press.
De casa y de dosis única. De espresso a cold brew.|Home use, single dose. From espresso to cold brew.
la guía de Mahlkönig (espresso, filtro y molienda gruesa)|Mahlkönig’s guide (espresso, filter and coarse grind)
Sin pasos, escala de 35 marcas|Stepless, 35-mark scale
De casa. Sirve para espresso y para filtro.|Home use. Good for espresso and filter.
las preguntas frecuentes de Mahlkönig|Mahlkönig’s FAQ
Sin pasos, distancia entre muelas en micras|Stepless, burr distance in microns
De casa, para espresso. Dosifica por peso.|Home use, for espresso. Doses by weight.
Dos palancas, macro y micro|Two levers, macro and micro
De casa. Ya no se fabrica.|Home use. No longer made.
Para espresso.|For espresso.
Dosifica por peso.|Doses by weight.
Se coordina con la máquina.|Works in sync with the machine.
Para espresso, con mucho volumen.|For espresso, high volume.
Sucesor del Peak.|Successor to the Peak.
También vale para el K30 Vario y el Twin.|Also covers the K30 Vario and the Twin.
La versión baja del EK43.|The shorter version of the EK43.
Con muelas de corte turco.|With Turkish-cut burrs.
Un EK para todos los métodos.|An EK for every method.
Con escala exterior|With an external scale
Molino de tienda, para filtro.|Shop grinder, for filter.
La numeración cambia según el año, el dial y la alineación.|The numbering varies by year, dial and alignment.
Clics desde cero, unas 30 µm por clic|Clicks from zero, about 30 µm per click
Con Red Clix hay el doble de clics: estas cifras no valen.|Red Clix has twice the clicks: these figures don’t apply.
Comandante (espresso y filtro), Honest Coffee Guide (V60) y Barista Life (prensa)|Comandante (espresso and filter), Honest Coffee Guide (V60) and Barista Life (press)
Clics desde cero|Clicks from zero
Pensado para filtro.|Made for filter.
Honest Coffee Guide y Complete Home Barista|Honest Coffee Guide and Complete Home Barista
Vueltas desde cero, unas 23 µm por paso|Turns from zero, about 23 µm per step
Ajuste más fino que el C3, útil para espresso.|Finer adjustment than the C3, useful for espresso.
Externo, 100 clics por vuelta, 20 µm por clic|External, 100 clicks per turn, 20 µm per click
El dial tiene 10 números de 10 clics: el número 7 son 70 clics.|The dial has 10 numbers of 10 clicks: number 7 is 70 clicks.
Externo, 100 clics por vuelta, 8 µm por clic|External, 100 clicks per turn, 8 µm per click
Muy buena resolución para espresso.|Very good resolution for espresso.
Superior, 40 clics por vuelta, 12,5 µm por clic|Top, 40 clicks per turn, 12.5 µm per click
Sirve para espresso y filtro.|Good for espresso and filter.
Interno, 30 clics por vuelta, 25 µm por clic|Internal, 30 clicks per turn, 25 µm per click
Pequeño, de viaje.|Small, for travel.
Con pasos de unas 6 µm o sin pasos|Steps of about 6 µm, or stepless
Se vende con muelas I200D o I189D.|Sold with I200D or I189D burrs.
una receta de Jack Simpson en BeanScene|a Jack Simpson recipe in BeanScene
40 posiciones: 1 a 20 finas, 21 a 40 de filtro|40 positions: 1 to 20 fine, 21 to 40 for filter
Sus números no equivalen a los del Encore normal.|Its numbers don’t match the regular Encore’s.
el manual de Baratza|Baratza’s manual
Dosis única.|Single dose.
la guía de Niche Coffee|Niche Coffee’s guide
Los números dependen mucho de las muelas y de la calibración.|The numbers depend a lot on the burrs and calibration.
Complete Home Barista, el margen es amplio|Complete Home Barista, the range is wide
Elige un molino para tener una referencia en su escala.|Choose a grinder to get a reference on its scale.
No recomendado|Not recommended
Baja presión, hasta ver las primeras gotas.|Low pressure, until you see the first drops.
Extracción|Extraction
Flujo continuo y fino.|A thin, steady flow.
Para un poco antes: siguen cayendo gotas.|Stop slightly early: drops keep falling.
Vierte en unos 15 segundos y moja todo el café.|Pour in about 15 seconds and wet all the coffee.
Remueve|Stir
Tres vueltas suaves y pon el émbolo para que no gotee.|Three gentle turns, then insert the plunger so it doesn’t drip.
Presiona|Press
Despacio, unos 30 segundos. Para al oír el aire.|Slowly, about 30 seconds. Stop when you hear air.
Vierte toda el agua y moja todo el café.|Pour all the water and wet all the coffee.
Rompe la costra|Break the crust
Remueve la superficie y retira la espuma.|Stir the surface and skim off the foam.
Baja el émbolo y sirve|Lower the plunger and serve
Solo hasta la superficie, sin apretar el poso.|Just to the surface, without squeezing the grounds.
Moja todo el café y remueve con suavidad.|Wet all the coffee and stir gently.
Segundo vertido|Second pour
Tercer vertido|Third pour
Cuarto vertido|Fourth pour
Quinto vertido|Fifth pour
Sexto vertido|Sixth pour
Último vertido|Last pour
Vierte y gira un poco el cono para nivelar.|Pour and swirl the cone a little to level it.
En círculos, con caudal constante.|In circles, with a steady flow.
Fin de la extracción|End of extraction
La cama debe quedar plana.|The bed should be flat.
El tueste claro es denso y cuesta más extraerlo: agua algo más caliente.|A light roast is dense and harder to extract: slightly hotter water.
El tueste oscuro se extrae enseguida: agua más fría y molienda más gruesa para evitar amargor.|A dark roast extracts quickly: cooler water and a coarser grind to avoid bitterness.
Los naturales sueltan más finos y son muy solubles: un grado menos y un punto más grueso.|Naturals shed more fines and are very soluble: one degree less and slightly coarser.
Reposo|Rest
Conviene esperar o alargar la preinfusión.|Best to wait or lengthen the pre-infusion.
Alargo el bloom.|I’ve lengthened the bloom.
Un poco más fino para recuperar intensidad.|Slightly finer to bring back intensity.
Para ganar claridad: más agua por gramo, menos vertidos y molienda algo más gruesa.|For more clarity: more water per gram, fewer pours and a slightly coarser grind.
Para ganar dulzor busco una extracción un poco más alta.|For more sweetness I’m aiming for a slightly higher extraction.
Para ganar cuerpo: menos agua por gramo, más fino y más vertidos.|For more body: less water per gram, finer and more pours.
Tus gustos|Your taste
Distribuye con WDT, nivela y prensa recto con presión constante.|Distribute with a WDT, level and tamp straight with even pressure.
Ajuste elegido por ti.|Setting chosen by you.
Punto de partida|Starting point
Completa la ficha del café (tueste, proceso y altitud) y será más precisa.|Fill in the coffee’s details (roast, process and altitude) and it will be more precise.
Taza equilibrada, con acidez y dulzor a la par.|A balanced cup, with acidity and sweetness side by side.
Taza limpia, con sabores bien separados.|A clean cup, with well-separated flavours.
Taza redonda, con dulzor largo.|A round cup, with lasting sweetness.
Taza con más textura e intensidad.|A cup with more texture and intensity.
Ajuste a partir de tu versión anterior.|Adjusted from your previous version.
Un punto más fino que la última vez|Slightly finer than last time
Un punto más grueso que la última vez|Slightly coarser than last time
No toques nada.|Don’t touch a thing.
La taza está donde la querías.|The cup is where you wanted it.
Cuando una receta funciona, repetirla igual es la mejor forma de saber que no fue casualidad.|When a recipe works, repeating it exactly is the best way to know it wasn’t luck.
Todos los parámetros.|Every setting.
El mismo resultado si mantienes agua, dosis y molienda.|The same result if you keep the water, dose and grind.
Muele un poco más fino|Grind a little finer
Con partículas más pequeñas el agua encuentra más superficie y tarda más en pasar. Se disuelven más azúcares, que equilibran la acidez.|With smaller particles the water meets more surface and takes longer to pass. More sugars dissolve and balance the acidity.
Muele un poco más grueso|Grind a little coarser
Con partículas más grandes el agua pasa antes y arrastra menos compuestos amargos y secantes, que son los últimos en salir.|With larger particles the water passes sooner and carries fewer bitter, drying compounds, which come out last.
Sube la temperatura|Raise the temperature
El agua más caliente disuelve antes los azúcares. Sube la extracción sin cambiar el flujo.|Hotter water dissolves sugars sooner. It raises extraction without changing the flow.
Baja la temperatura|Lower the temperature
El agua más fría extrae menos amargor y suaviza el final sin cambiar el flujo.|Cooler water extracts less bitterness and softens the finish without changing the flow.
Deja correr algo más el espresso|Let the espresso run a little longer
El tiempo ya es correcto. Más agua por el mismo café extrae más dulzor y baja la concentración de ácidos.|The time is already right. More water through the same coffee extracts more sweetness and dilutes the acids.
Alarga la infusión|Steep a little longer
En inmersión el tiempo manda: medio minuto más termina de sacar los azúcares.|In immersion, time rules: half a minute more finishes extracting the sugars.
Corta antes el espresso|Cut the espresso sooner
Lo último en salir es lo más amargo. Si cortas antes, se queda en la máquina.|The last part to come out is the most bitter. Cut sooner and it stays in the machine.
Acorta la infusión|Steep a little less
En inmersión el tiempo manda: medio minuto menos deja fuera parte del amargor.|In immersion, time rules: half a minute less leaves some bitterness out.
Reduce el rendimiento|Reduce the yield
Usa menos agua|Use less water
El sabor está bien pero diluido. Mantener la dosis y bajar el agua concentra la taza sin cambiar la molienda.|The flavour is good but diluted. Keeping the dose and using less water concentrates the cup without changing the grind.
Aumenta el rendimiento|Increase the yield
Usa más agua|Use more water
La concentración es alta. Con más agua para la misma dosis los sabores se abren.|The concentration is high. With more water for the same dose, the flavours open up.
Cuida la preparación del puck|Take care of your puck prep
Deshaz los grumos con WDT hasta el fondo, nivela y prensa recto. Añade un papel inferior si lo tienes.|Break up clumps with a WDT all the way down, level and tamp straight. Add a bottom paper if you have one.
Ácido y amargo a la vez suele ser canalización: el agua se cuela por un punto, que se quema, y deja el resto sin extraer.|Sour and bitter together is usually channelling: water rushes through one spot, over-extracts it and leaves the rest behind.
Haz un vertido menos|Do one pour fewer
Cada vertido remueve la cama y arrastra finos que obstruyen el filtro. Con menos agitación la extracción es más uniforme y la taza, más limpia.|Each pour stirs the bed and moves fines that clog the filter. With less agitation the extraction is more even and the cup cleaner.
Haz un vertido más|Do one more pour
Repartir el agua alarga el contacto y saca más dulzor.|Spreading out the water lengthens contact and brings out more sweetness.
Hay señales de falta y de exceso de extracción a la vez. Suele ser una extracción desigual.|There are signs of under- and over-extraction at once. It’s usually an uneven extraction.
El agua ha pasado demasiado deprisa y el café se ha quedado corto de extracción.|The water passed too quickly and the coffee is under-extracted.
La acidez sale primero y el dulzor después. La extracción se ha quedado corta.|Acidity comes out first and sweetness later. The extraction fell short.
El agua ha tardado demasiado y ha arrastrado compuestos amargos.|The water took too long and pulled out bitter compounds.
Se ha extraído de más: aparecen los compuestos amargos y secantes del final.|It’s over-extracted: the bitter, drying compounds from the end are showing.
Demasiados finos o demasiada agitación mezclan los sabores.|Too many fines or too much agitation muddles the flavours.
La extracción parece correcta, pero hay poca concentración.|The extraction seems right, but it’s too weak.
La extracción parece correcta, pero hay demasiada concentración.|The extraction seems right, but it’s too concentrated.
Necesito una pista más.|I need one more clue.
Con la valoración sola no sé hacia dónde ir.|The rating alone doesn’t tell me where to go.
Marca lo que has notado, por ejemplo acidez, amargor o falta de cuerpo, y te propongo un cambio concreto.|Tick what you noticed, such as acidity, bitterness or lack of body, and I’ll suggest one specific change.
Has probado los cambios más claros.|You’ve tried the most obvious changes.
Las variaciones evidentes ya han empeorado la taza. Vuelve a la versión mejor valorada y prueba otra agua, otro filtro u otro objetivo de sabor.|The obvious variations have already made the cup worse. Go back to your best-rated version and try another water, filter or flavour goal.
Más dulzor y una acidez mejor integrada.|More sweetness and better-integrated acidity.
Un final más limpio, con menos amargor.|A cleaner finish, with less bitterness.
Más cuerpo e intensidad.|More body and intensity.
Una taza más ligera y abierta.|A lighter, more open cup.
Sabores más limpios y definidos.|Cleaner, more defined flavours.
30.204 $|$30,204
Es lo que se pagó por un kilo del café en verde más caro de la historia: un Geisha lavado de Hacienda La Esmeralda, en Panamá, en 2025.|That’s what was paid for a kilo of the most expensive green coffee in history: a washed Geisha from Hacienda La Esmeralda, Panama, in 2025.
2.000 cerezas|2,000 cherries
Es lo que da un cafeto en todo un año. Con ellas sale menos de medio kilo de café tostado.|That’s what one coffee tree gives in a whole year. It makes less than half a kilo of roasted coffee.
98,7 % agua|98.7% water
Eso es una taza de filtro bien hecha. Todo el sabor cabe en el 1,3 % que queda.|That’s a well-made cup of filter. All the flavour fits in the remaining 1.3%.
Papel secante|Blotting paper
El primer filtro de café salió del cuaderno del hijo de Melitta Bentz. Lo registró en Alemania en 1908.|The first coffee filter came out of Melitta Bentz’s son’s notebook. She registered it in Germany in 1908.
Oficina Alemana de Patentes|German Patent Office
80 puntos|80 points
Es la nota mínima, sobre 100, para que un café se considere de especialidad.|The minimum score, out of 100, for a coffee to count as specialty.
124 especies|124 species
De café hay muchas más que arábica y robusta. Y el 60 % de las silvestres está en peligro.|There’s far more to coffee than arabica and robusta. And 60% of wild species are threatened.
Una gota de agua|A drop of water
Humedecer un poco el grano antes de molerlo reduce la electricidad estática. En espresso puede sacar más sabor.|Dampening the beans slightly before grinding cuts static. In espresso it can bring out more flavour.
Estudio en iScience, 2024|iScience study, 2024
No tiene que ver con Japón. El nombre viene de Gesha, una zona de bosque del suroeste de Etiopía.|Nothing to do with Japan. The name comes from Gesha, a forest area in south-west Ethiopia.
Al congelador|In the freezer
El grano frío se rompe en trozos más pequeños e iguales. Por eso hay baristas que muelen café congelado.|Cold beans break into smaller, more even pieces. That’s why some baristas grind frozen coffee.
Es una fruta|It’s a fruit
El grano de café no es un grano, es la semilla de una cereza. Normalmente hay dos en cada una.|A coffee bean isn’t a bean, it’s the seed of a cherry. There are usually two in each.
Hijo de robusta|Child of robusta
El arábica nació hace más de 350.000 años, al cruzarse solos el robusta y otra especie, Coffea eugenioides.|Arabica was born over 350,000 years ago, when robusta and another species, Coffea eugenioides, crossed on their own.
3 de mayo de 2015|3 May 2015
Ese día se tomó el primer espresso en el espacio. Lo preparó la astronauta italiana Samantha Cristoforetti.|The day the first espresso was drunk in space. Italian astronaut Samantha Cristoforetti made it.
La mitad|Half
Es la cafeína que tiene, más o menos, el Laurina: una mutación natural del Bourbon de la isla de Reunión.|That’s roughly how much caffeine Laurina has: a natural Bourbon mutation from the island of Réunion.
Caracolillo|Peaberry
Cerca de un 5 % de las cerezas trae un solo grano, redondo, en lugar de dos.|About 5% of cherries hold a single round bean instead of two.
18.004 $ el kilo|$18,004 a kilo
Fue el café más caro de la subasta Best of Panama de 2026: un Geisha lavado de la familia Lamastus.|The most expensive coffee at the 2026 Best of Panama auction: a washed Geisha from the Lamastus family.
De 200 a 1.000|From 200 to 1,000
El grano verde tiene unos 200 compuestos aromáticos. Al tostarlo pasa de los 1.000.|Green coffee has around 200 aroma compounds. Roasting takes it past 1,000.
Estudio en PubMed Central|Study in PubMed Central
12 kilos|12 kilos
Es más o menos el café que gasta cada finlandés al año. Es el país donde más se bebe por persona.|Roughly how much coffee each Finn gets through a year. No country drinks more per person.
Yahoo, con datos de la ICO|Yahoo, with ICO data
Un solo árbol|A single tree
Todo el SL28, el famoso café de Kenia, viene de una única planta elegida en 1935.|All SL28, Kenya’s famous coffee, comes from a single plant selected in 1935.
Es la mujer que dio nombre al café de especialidad. Usó la expresión por primera vez en 1974.|The woman who gave specialty coffee its name. She first used the term in 1974.
3 años|3 years
Es lo que tarda un cafeto en dar sus primeras cerezas. A pleno ritmo no llega hasta los cinco.|How long a coffee tree takes to give its first cherries. It doesn’t reach full speed until five.
Universidad de California|University of California
Dado por perdido|Given up for lost
El café stenophylla reapareció en Sierra Leona en 2018. Sabe parecido al arábica y aguanta más calor.|Stenophylla coffee turned up again in Sierra Leone in 2018. It tastes like arabica and stands more heat.
El nombre junta a sus padres: Pacas y Maragogype. Se creó en El Salvador y salió en 1958.|The name joins its parents: Pacas and Maragogype. It was created in El Salvador and released in 1958.
1 de cada 3|1 in 3
Cerca de un tercio de todo el café del mundo sale de Brasil.|About a third of all the world’s coffee comes from Brazil.
Moca|Mocha
Antes que una bebida con chocolate fue un puerto de Yemen, desde el que el café salió al mundo.|Before it was a chocolate drink it was a port in Yemen, from which coffee reached the world.
De 18 a 22 %|18 to 22%
Es la parte del café molido que conviene disolver. Por debajo suele quedar flojo; por encima, amargo.|The share of ground coffee you want to dissolve. Below that it’s usually weak; above it, bitter.
En 2018 fue la primera mujer en ganar el Campeonato Mundial de Baristas. El primero fue en el año 2000.|In 2018 she became the first woman to win the World Barista Championship. The first one was held in 2000.
Para no dormir|To stay awake
En el siglo XV, los sufíes de Yemen ya bebían café para aguantar despiertos sus rezos de noche.|In the 15th century, Sufis in Yemen were already drinking coffee to stay awake for night prayers.
Defensa propia|Self-defence
La planta fabrica cafeína para protegerse de las plagas. Las variedades con poca sufren más.|The plant makes caffeine to protect itself from pests. Varieties with little of it suffer more.
El gran mercado de seguros de Londres empezó siendo una cafetería, en el siglo XVII.|London’s great insurance market began as a coffee house in the 17th century.
Bosque etíope|Ethiopian forest
El arábica todavía crece silvestre en los bosques altos de Etiopía, su casa.|Arabica still grows wild in Ethiopia’s highland forests, its home.
4 a 1|4 to 1
Hacen falta unos cuatro kilos de cerezas para sacar uno de café en verde.|It takes about four kilos of cherries to get one of green coffee.
44 cromosomas|44 chromosomes
El arábica tiene el doble que el robusta, porque conserva los de sus dos padres.|Arabica has twice as many as robusta, because it keeps both parents’ sets.
Es un Bourbon que se quedó bajito. Una mutación natural encontrada en Brasil.|A Bourbon that stayed short. A natural mutation found in Brazil.
Ese año se presentó la AeroPress en una feria de Seattle. La inventó el ingeniero Alan Adler.|The year the AeroPress was launched at a Seattle trade show. Engineer Alan Adler invented it.
La diseñó un químico alemán, Peter Schlumbohm, y la patentó en 1941.|A German chemist, Peter Schlumbohm, designed it and patented it in 1941.
Tu racha|Your streak
día de racha|day streak
días de racha|day streak
día seguido|day in a row
días seguidos|days in a row
SEGUIR|CONTINUE
Todavía no|Not yet
Usuario|Username
Sobre ti|About you
Filtro por la mañana, cortado por la tarde|Filter in the morning, cortado in the afternoon
Así te encuentran tus amigos. Tu correo no se enseña nunca.|This is how friends find you. Your email is never shown.
Mi perfil|My profile
Elige tu usuario|Choose your username
Ese usuario ya está cogido.|That username is taken.
Entre 3 y 20 letras, números, puntos o guiones bajos.|3 to 20 letters, numbers, dots or underscores.
Falta tu nombre.|Your name is missing.
No se ha encontrado a esa persona.|That person couldn’t be found.
Ese código no es correcto.|That code isn’t right.
Ese código ya se ha usado en otras cuentas.|That code has already been used on other accounts.
Has llegado al tope de hoy. Prueba mañana.|You’ve reached today’s limit. Try tomorrow.
Primero elige tu usuario.|Choose your username first.
Escribe algo o añade una foto.|Write something or add a photo.
Esa publicación ya no está.|That post is gone.
No ha salido bien. Vuelve a intentarlo.|That didn’t work. Try again.
Apunto mis cafés y mis recetas en Saturday Cafe. Entra con mi enlace:|I keep my coffees and recipes in Saturday Cafe. Join with my link:
Enlace copiado|Link copied
Solicitud enviada|Request sent
Di algo, si quieres|Say something, if you like
¿Qué quieres contar?|What do you want to share?
Lo ven|Visible to
Amigos|Friends
COMPARTIR|SHARE
Compartir|Share
Compartido|Shared
Compartir receta|Share recipe
Guardada en tus recetas|Saved to your recipes
GUARDAR EN MIS RECETAS|SAVE TO MY RECIPES
Guardar receta|Save recipe
Publicación|Post
Eliminar publicación|Delete post
Está bien, dejarla|It’s fine, keep it
Revisada|Reviewed
Denunciar|Report
Gracias. Ya no la verás.|Thanks. You won’t see it again.
No veréis nada el uno del otro.|You won’t see anything from each other.
Bloquear|Block
Bloqueado|Blocked
Bloqueados|Blocked
Desbloquear|Unblock
solo amigos|friends only
Revisa la conexión.|Check your connection.
Tus amigos aún no han compartido nada|Your friends haven’t shared anything yet
Todavía no hay nada|Nothing here yet
Ver mi perfil|See my profile
Para compartir y que te encuentren|To share and be found
Nombre o usuario|Name or username
Buscar personas|Search people
Enviada|Sent
Aceptar|Accept
ACEPTAR|ACCEPT
Nadie con ese nombre.|Nobody by that name.
Tus amigos|Your friends
Busca a alguien o mándale tu enlace.|Search for someone or send them your link.
INVITAR|INVITE
Invitar|Invite
Solicitudes enviadas|Requests sent
Este perfil no está|This profile isn’t here
Puede que ya no exista.|It may no longer exist.
No hay conexión|No connection
Prueba en un momento.|Try again in a moment.
Editar mi perfil|Edit my profile
recetas|recipes
receta|recipe
amigo|friend
Tú|You
amigos|friends
Todavía no ha compartido nada.|Nothing shared yet.
Código|Code
USAR CÓDIGO|USE CODE
Tengo un código|I have a code
Para quien lleva la app|For whoever runs the app
La IA es tuya para siempre|The AI is yours forever
La IA es tuya|The AI is yours
Para siempre, sin límite de tiempo.|Forever, with no time limit.
Para siempre|Forever
Un año de IA|A year of AI
Invita a cinco,|Invite five,
un año de IA|get a year of AI
Con diez, para siempre. La IA crea y corrige tus recetas y contesta tus dudas.|With ten, forever. The AI creates and fixes your recipes and answers your questions.
de 10. Conseguido.|of 10. Done.
Hay 1 amigo que aún no ha apuntado su primer café.|1 friend hasn’t logged their first coffee yet.
MANDAR MI ENLACE|SEND MY LINK
Cuenta cuando tu amigo crea su cuenta con tu enlace y apunta su primer café.|It counts once your friend creates an account with your link and logs their first coffee.
Denuncias|Reports
Todo en orden|All good
Nadie ha denunciado nada.|Nobody has reported anything.
Publicaciones que alguien ha señalado|Posts someone has flagged
Se gana invitando|Earned by inviting
Con 5 amigos la tienes un año. Con 10, para siempre.|With 5 friends you get it for a year. With 10, forever.
Tu acceso a la IA ha terminado.|Your access to the AI has ended.
Con 5 amigos, un año de IA|With 5 friends, a year of AI
Receta compartida por otra persona.|Recipe shared by someone else.
`;
export const words = Object.fromEntries(T.trim().split('\n').map(l => l.split('|')));
export const rules = [
  [/^(.+): foto$/, '$1: photo'],  [/^Ver todos \((\d+)\)$/, 'See all ($1)'], [/^Solicitudes enviadas \((\d+)\)$/, 'Sent requests ($1)'], [/^Bloqueados \((\d+)\)$/, 'Blocked ($1)'], [/^Ver (\d+) más de ti$/, 'See $1 more of yours'], [/^Ver (\d+) más de (.+)$/, 'See $1 more from $2'], [/^Receta: (.+)$/, 'Recipe: $1'],
  [/^(\d+) de (\d+)$/, '$1 of $2'], [/^(\d+) usos$/, '$1 uses'],
  [/^Hola, (.+), ¿qué te preparas hoy\?$/, 'Hi, $1, what are you brewing today?'], [/^Menos (.+)$/, 'Less $1'], [/^Más (.+)$/, 'More $1'],
  [/^Mejor café: (.+)$/, 'Best coffee: $1'], [/^Mejor receta: (.+)$/, 'Best recipe: $1'], [/^Quitar (.+)$/, 'Remove $1'], [/^([\d.,]+) de 5$/, '$1 out of 5'], [/^(.+): otro$/, '$1: other'],
  [/^Versión (\d+)$/, 'Version $1'], [/^Versión (\d+): (.+)$/, 'Version $1: $2'], [/^Abrir versión (\d+)$/, 'Open version $1'], [/^(v\d+), la mejor$/, '$1, the best'],
  [/^Versión (\d+) guardada\. La original sigue ahí\.$/, 'Version $1 saved. The original is still there.'], [/^Guardada como versión (\d+)$/, 'Saved as version $1'],
  [/^1 café en 1 día\.$/, '1 coffee in 1 day.'], [/^(\d+) cafés en 1 día\.$/, '$1 coffees in 1 day.'], [/^(\d+) cafés en (\d+) días\.$/, '$1 coffees in $2 days.'], [/^1 café en (\d+) días\.$/, '1 coffee in $1 days.'],
  [/^(\d+) (?:café|cafés)$/, '$1 coffees'], [/^1 café probado$/, '1 coffee tried'], [/^(\d+) cafés probados$/, '$1 coffees tried'], [/^(.+): nada apuntado$/, '$1: nothing logged'], [/^(.+): sin café$/, '$1: no coffee'], [/^(.+): (\d+) cafés?$/, '$1: $2 coffees'],
  [/^1 elemento$/, '1 item'], [/^(\d+) elementos$/, '$1 items'], [/^1 colección$/, '1 collection'], [/^(\d+) colecciones$/, '$1 collections'], [/^1 cafetería$/, '1 café'], [/^(\d+) cafeterías$/, '$1 cafés'],
  [/^(\d+) datos? de la etiqueta\. Revísalos\.$/, '$1 details from the label. Check them.'], [/^Filtros, (\d+) activos$/, 'Filters, $1 on'], [/^Fragancia: (.+)$/, 'Fragrance: $1'], [/^Predomina: (.+)$/, 'Mainly: $1'], [/^Paquete de (.+)$/, 'Bag of $1'],
  [/^Se eliminará la ficha de (.+)\. Tus recetas y preparaciones se conservan\.$/, '$1 will be deleted. Your recipes and brews are kept.'], [/^Se eliminará (.+) de tu diario\.$/, '$1 will be deleted from your journal.'],
  [/^¿Eliminar (\d+) recetas\?$/, 'Delete $1 recipes?'], [/^(\d+) recetas eliminadas$/, '$1 recipes deleted'], [/^ELIMINAR (\d+)$/, 'DELETE $1'], [/^Guardado en (.+)$/, 'Saved to $1'],
  [/^(.+) \(copia\)$/, '$1 (copy)'], [/^(.+) para (cortado|flat white|cappuccino|latte|ristretto|lungo|americano)$/, '$1 for $2'], [/^(.+) \(copia\) (v\d+)$/, '$1 (copy) $2'],
  [/^Cambio respecto a la versión anterior\. (.+?): de (.+) a (.+)\.$/, 'Changed from the previous version. $1: from $2 to $3.'], [/^Cambio respecto a la versión anterior\. (.+?): (.+)\.$/, 'Changed from the previous version. $1: $2.'],
  [/^Agua vertida: (.+)$/, 'Water poured: $1'], [/^([\d.,]+) g en (\d\d:\d\d)$/, '$1 g at $2'], [/^El agua acumulada tiene que subir en cada vertido: revisa (.+)$/, 'Total water must go up with each pour: check $1'], [/^Los vertidos suman (.+) g y la receta pide (.+) g$/, 'The pours add up to $1 g and the recipe asks for $2 g'],
  [/^(.+), de ([\d.,]+) a ([\d.,]+)$/, '$1, from $2 to $3'], [/^, de$/, ', from'], [/^([\d.,]+) a ([\d.,]+) ?(clics|vueltas)$/, '$1 to $2 $3'], [/^([\d.,]+) (?:clics|clic)$/, '$1 clicks'], [/^([\d.,]+) vueltas$/, '$1 turns'], [/^([\d.,]+(?: clics| vueltas)?) a ([\d.,]+(?: clics| vueltas)?)$/, '$1 to $2'],
  [/^Molienda: (.+)$/, 'Grind: $1'], [/^Molienda (media|media-fina|media-gruesa|gruesa|fina)$/, 'Grind: $1'], [/^Yo cambiaría (.+)$/, 'I’d change $1'], [/^Tiempo ([\d:]+)$/, 'Time $1'], [/^de ([\d:]+)$/, 'of $1'], [/^en ([\d:]+)$/, 'in $1'],
  [/^Vierte hasta (.+) g$/, 'Pour to $1 g'], [/^Corta en (.+) g$/, 'Stop at $1 g'], [/^Vertido (\d+)$/, 'Pour $1'], [/^Después: hasta (.+) g$/, 'Next: to $1 g'], [/^hasta (.+) g$/, 'to $1 g'], [/^Después$/, 'Next'], [/^Primero$/, 'First'], [/^(.+), ([\d.,]+ g)$/, '$1, $2'], [/^Segundos de (.+)$/, 'Seconds for $1'], [/^Gramos de (.+)$/, 'Grams for $1'], [/^corrección de (.+)$/, '$1 correction'],
  [/^Valoraciones de (.+) a (.+) en tus últimas (\d+) preparaciones$/, 'Ratings from $1 to $2 in your last $3 brews'], [/^Ciudad de (.+)$/, 'City in $1'], [/^Todo (.+)$/, 'All of $1'], [/^Buscar «(.+)» en la ciudad$/, 'Search “$1” in the city'], [/^Paso (\d+)$/, 'Step $1'],
  [/^Son estimaciones, según (.+)\. Dos molinos iguales pueden estar calibrados distinto\.$/, 'These are estimates, from $1. Two identical grinders can be calibrated differently.'], [/^Son estimaciones, según$/, 'These are estimates, from'], [/^\. Dos molinos iguales pueden estar calibrados distinto\.$/, '. Two identical grinders can be calibrated differently.'],
  [/^Es el ajuste de tu mejor preparación de este café con este molino \((.+)\)\.$/, 'It’s the setting from your best brew of this coffee with this grinder ($1).'], [/^Es el ajuste de tu mejor (.+) con este molino \((.+)\)\.$/, 'It’s the setting from your best $1 with this grinder ($2).'],
  [/^El (.+) no muele lo bastante fino para espresso\.$/, 'The $1 doesn’t grind fine enough for espresso.'], [/^No hay datos fiables del (.+) para (.+)\. Busca una molienda (.+), anota tu número y desde ahí la app ajustará en tu escala\.$/, 'There’s no reliable data for the $1 with $2. Aim for a $3 grind, note your number and the app will adjust from there on your scale.'],
  [/^Estimación: el punto publicado es (.+?), según (.+)\. Tu molino puede estar calibrado distinto\.$/, 'Estimate: the published setting is $1, from $2. Your grinder may be calibrated differently.'], [/^Estimación: el margen publicado va de (.+?) a (.+?), según (.+)\. Tu molino puede estar calibrado distinto\.$/, 'Estimate: the published range is $1 to $2, from $3. Your grinder may be calibrated differently.'],
  [/^En un (.+) bajo la temperatura para que la fermentación no tape el resto\.$/, 'With this process ($1) I lower the temperature so the fermentation doesn’t cover everything else.'], [/^A (\d+) m el grano es más denso\. Un grado más ayuda a sacar dulzor\.$/, 'At $1 m the bean is denser. One more degree helps bring out sweetness.'],
  [/^Lleva (\d+) días tostado y aún tiene mucho gas\.$/, 'It was roasted $1 days ago and still holds a lot of gas.'], [/^Lleva (\d+) días tostado\.$/, 'It was roasted $1 days ago.'], [/^Me acerco a la media de tus (\d+) preparaciones con 4 o más estrellas\.$/, 'I’m moving closer to the average of your $1 brews with 4 stars or more.'], [/^Receta equilibrada para (.+)\.$/, 'A balanced recipe for $1.'],
  [/^La versión anterior te gustó más, así que parto de ella \((v\d+)\)\.$/, 'You liked the previous version more, so I’m starting from it ($1).'],
  [/^Apunta el café de hoy y serán (\d+)\.$/, 'Log today’s coffee and make it $1.'], [/^Tu mejor racha: (.+)$/, 'Your best streak: $1'], [/^(.+) te invita a Saturday Cafe\.$/, '$1 invites you to Saturday Cafe.'], [/^1 amigo$/, '1 friend'], [/^(\d+) amigos$/, '$1 friends'], [/^(\d+) de 10 amigos$/, '$1 of 10 friends'],
  [/^Te faltan (\d+) para un año$/, '$1 to go for a year'], [/^Te faltan (\d+) para tenerla siempre$/, '$1 to go to keep it forever'], [/^Activa hasta el$/, 'Active until'], [/^Hay (\d+) amigos que aún no han apuntado su primer café\.$/, '$1 friends haven’t logged their first coffee yet.'], [/^Amigos, (\d+) solicitud(?:es)?$/, 'Friends, $1 requests'], [/^1 denuncia$/, '1 report'], [/^(\d+) denuncias$/, '$1 reports'],
  [/^Comentar, (\d+)$/, 'Comment, $1'], [/^Ver los (\d+) comentarios$/, 'See all $1 comments'], [/^1 persona en común$/, '1 person in common'], [/^(\d+) personas en común$/, '$1 people in common'], [/^(\d+) cuentas nuevas$/, '$1 new accounts'], [/^(\d+) hoy$/, '$1 today'], [/^Mirar 1 denuncia$/, 'Check 1 report'], [/^Mirar (\d+) denuncias$/, 'Check $1 reports'], [/^Parece (.+)\. Todavía no hay recetas para eso\.$/, 'Looks like $1. There are no recipes for that yet.'], [/^¡Nuevo récord: (\d+)!$/, 'New best: $1!'], [/^Has hecho (\d+)\. Tu récord, (\d+)\.$/, 'You got $1. Your best, $2.'], [/^Récord: (\d+)$/, 'Best: $1'], [/^Puntos: (\d+)$/, 'Points: $1'], [/^Aciertos: (\d+)$/, 'Correct: $1'], [/^(\d+) de 10$/, '$1 of 10'], [/^Hoy toca: (.+)$/, 'Today’s game: $1'], [/^Hoy: (.+)$/, 'Today: $1'], [/^Ahora sale: (.+)$/, 'Now showing: $1'], [/^(\d+) puntos$/, '$1 points'], [/^Intentos: (\d+)$/, 'Tries: $1'], [/^Palabras: (\d+)$/, 'Words: $1'], [/^(\d+) mensajes nuevos$/, '$1 new messages'], [/^(\d+) mensajes anónimos$/, '$1 anonymous messages'], [/^Feedback: (\d+) sin leer$/, 'Feedback: $1 unread'], [/^(\d+)\.º de (\d+)$/, '$1 of $2'], [/^1 voto$/, '1 vote'], [/^(\d+) votos$/, '$1 votes'], [/^¿Quitar la nota de (.+)\?$/, 'Remove $1’s rating?'], [/^(\d+) personas ya están$/, '$1 people are in'], [/^Queda 1 día$/, '1 day left'], [/^Quedan (\d+) días$/, '$1 days left'], [/^Quedan? (\d+) (h|min)$/, '$1 $2 left'], [/^El próximo: (.+)$/, 'Next: $1'], [/^Próximo: (.+)$/, 'Next: $1'], [/^Tu foto · (.+)$/, 'Your photo · $1'], [/^(\d): (.+)$/, '$1: $2'], [/^Seguir a (.+)$/, 'Follow $1'], [/^Dejar de seguir a (.+)$/, 'Unfollow $1'], [/^Sigues a (.+)$/, 'You follow $1'], [/^1 solicitud de amistad$/, '1 friend request'], [/^(\d+) solicitudes de amistad$/, '$1 friend requests'], [/^Foto de hoy de (.+)$/, 'Today’s photo by $1'], [/^Ver a (.+)$/, 'See $1'], [/^Opciones del comentario de (.+)$/, 'Options for $1’s comment'], [/^Me gusta, (\d+)$/, 'Like, $1'], [/^¿Bloquear a (.+)\?$/, 'Block $1?'], [/^Bloquear a (.+)$/, 'Block $1'], [/^Foto de (.+)$/, 'Photo by $1'], [/^Añadir a (.+)$/, 'Add $1'], [/^Aceptar a (.+)$/, 'Accept $1'], [/^Rechazar a (.+)$/, 'Decline $1'], [/^Opciones de (.+)$/, 'Options for $1'], [/^Cancelar solicitud a (.+)$/, 'Cancel request to $1'],
  [/^1 foto$/, '1 photo'], [/^(\d+) fotos$/, '$1 photos'], [/^(\d+) días de racha$/, '$1-day streak'], [/^Hoy es (.+)$/, 'Today is $1'], [/^([\d.,]+) de 5$/, '$1 out of 5'], [/^Borrar lo que ha subido \((\d+)\)$/, 'Delete what they’ve uploaded ($1)'], [/^Puntuar la foto de (.+)$/, 'Rate $1’s photo'], [/^Ver la foto de (.+)$/, 'See $1’s photo'], [/^Quedan (\d+) días$/, '$1 days left'], [/^(\d+) notas$/, '$1 ratings'], [/^Dar (\d) de 5$/, 'Give $1 out of 5'], [/^Reto: (.+)$/, 'Challenge: $1'], [/^Le da un ([\d.,]+) a tu foto$/, 'Gave your photo a $1'], [/^Regalado a (.+)$/, 'Given to $1'], [/^Tu foto del (.+)$/, 'Your photo from $1'],
];
