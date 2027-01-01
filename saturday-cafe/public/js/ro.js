/* Textos en rumano: español|rumano, en el mismo orden que en.js. Un texto nuevo necesita su línea en los dos.
   En las reglas, «~» detrás de un número pone «de» cuando el rumano lo pide: 5 cafele, 20 de cafele. */
const T = `
También en rumano|Și în română
Se cambia en Perfil, en Ajustes.|Se schimbă din Profil, la Setări.
Más|Mai mult
Empezar|Începe
Dime qué café tienes y te digo cómo hacerlo|Spune-mi ce cafea ai și îți zic cum să o faci
Foto de la bolsa|Poză cu punga
La IA lee la etiqueta por ti|IA citește eticheta în locul tău
Con la IA. Se gana invitando a 5 amigos|Cu IA. O câștigi dacă inviți 5 prieteni
Uno de los míos|Una dintre ale mele
Más datos|Mai multe detalii
Fecha de tueste|Data prăjirii
Tu café|Cafeaua ta
¿Qué café tienes?|Ce cafea ai?
Marca lo que sepas.|Alege ce știi.
¿Cómo lo haces?|Cum o faci?
SIGUIENTE|MAI DEPARTE
NO LO SÉ, SEGUIR|NU ȘTIU, CONTINUĂ
No he podido leer la etiqueta. Márcalo tú.|Nu am putut citi eticheta. Alege tu.
Guardar este café en mis cafés|Salvează cafeaua asta la cafelele mele
Mis cafés|Cafelele mele
Hay novedades|Sunt noutăți
¿Qué receta?|Ce rețetă?
Aún no tienes recetas|Încă nu ai rețete
Crear|Creează
Comentario|Comentariu
Comentarios|Comentarii
Gracias. Ya no lo verás.|Mulțumim. Nu îl vei mai vedea.
No se ha podido cargar. Reintentar|Nu s-a putut încărca. Încearcă din nou
Nadie ha comentado todavía.|Încă nu a comentat nimeni.
Tu comentario|Comentariul tău
Escribe un comentario|Scrie un comentariu
Enviar comentario|Trimite comentariul
Tu foto|Poza ta
Avisos|Notificări
Avisos, hay nuevos|Notificări, sunt unele noi
Receta|Rețetă
Busca a alguien o invita a los tuyos.|Caută pe cineva sau invită-ți prietenii.
Buscar amigos|Caută prieteni
Cuando alguien comente lo tuyo, saldrá aquí.|Când cineva comentează la tine, apare aici.
Esa publicación ya no está|Postarea nu mai există
Puede que la hayan borrado.|Poate a fost ștearsă.
Nombre, @usuario o enlace|Nume, @utilizator sau link
Borrar búsqueda|Șterge căutarea
Buscando…|Se caută…
Nadie con ese nombre|Nimeni cu numele ăsta
Si aún no está en la app, mándale tu enlace. Al crear su cuenta ya seréis amigos.|Dacă încă nu e în aplicație, trimite-i linkul tău. Când își face cont, sunteți deja prieteni.
Ya sois amigos|Acum sunteți prieteni
Invitar a un amigo|Invită un prieten
Por WhatsApp o donde quieras|Pe WhatsApp sau unde vrei
Quizá conozcas a|Poate cunoști
Aún no tienes. Búscalos arriba o mándales tu enlace.|Încă nu ai. Caută-i mai sus sau trimite-le linkul tău.
No puedes hacer eso.|Nu poți face asta.
de|din
Español|Español
Cafés to Buy|Cafele de cumpărat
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
Chocolate|Ciocolată
Mango|Mango
Café turco|Cafea turcească
Volver|Înapoi
Cerrar|Închide
Cancelar|Anulează
Elegir|Alege
Eliminar|Șterge
Editar|Editează
Listo|Gata
LISTO|GATA
GUARDAR|SALVEAZĂ
Buscar|Caută
Añadir|Adaugă
Ver|Vezi
Ver más|Vezi mai mult
Ver todos|Vezi pe toți
Ver todas|Vezi toate
Otro|Altul
Otra|Alta
Ninguno|Niciunul
Nombre|Nume
Fecha|Data
Peso|Greutate
Precio|Preț
Datos|Detalii
Todas|Toate
Todos|Toți
Favoritas|Favorite
Favorito|Favorit
Favoritos|Favorite
Deshacer|Anulează
Reintentar|Încearcă din nou
Eliminado|Șters
Quitar|Scoate
Más opciones|Mai multe opțiuni
Quitado de favoritos|Scos de la favorite
Guardado en favoritos|Salvat la favorite
Escríbelo|Scrie
Escribe y pulsa Intro|Scrie și apasă Enter
Sin indicar|Nespecificat
necesario|obligatoriu
Añadir foto|Adaugă o poză
Quitar foto|Scoate poza
Foto guardada|Poză salvată
Guardando…|Se salvează…
Valoración con decimales|Notă cu zecimale
Valoración|Notă
Falta un dato necesario|Lipsește ceva obligatoriu
Nada por aquí.|Nimic pe aici.
No se ha podido guardar la foto. Prueba con otra o revisa la conexión.|Poza nu s-a putut salva. Încearcă alta sau verifică conexiunea.
Secciones|Secțiuni
Sin conexión. Los cambios se guardan aquí y se subirán después.|Fără conexiune. Modificările rămân aici și se încarcă mai târziu.
No se han podido guardar los últimos cambios. Se reintentará.|Ultimele modificări nu s-au putut salva. Încercăm din nou.
No se puede abrir tu biblioteca|Biblioteca ta nu se poate deschide
Tu biblioteca está llena.|Biblioteca ta e plină.
Ese texto es demasiado largo para guardarse.|Textul e prea lung ca să fie salvat.
Abre esta página con tu sesión de Claude iniciada para ver tu biblioteca.|Deschide pagina cu sesiunea ta Claude pornită ca să îți vezi biblioteca.
No se puede llegar a tus datos ahora mismo. Se sigue intentando.|Datele tale nu pot fi accesate acum. Încercăm în continuare.
Se ha perdido la conexión con tus datos. Vuelve a abrir la página.|S-a pierdut legătura cu datele tale. Deschide din nou pagina.
No se ha podido guardar el último cambio.|Ultima modificare nu s-a putut salva.
Ya hay una cuenta con ese correo. Inicia sesión.|Există deja un cont cu acest e-mail. Intră în cont.
El correo o la contraseña no coinciden.|E-mailul sau parola nu se potrivesc.
El código no corresponde a ese correo.|Codul nu corespunde acestui e-mail.
Revisa el correo: no parece válido.|Verifică e-mailul: nu pare valid.
Demasiados intentos. Espera un rato y vuelve a probar.|Prea multe încercări. Așteaptă puțin și încearcă din nou.
No hay conexión con el servidor.|Nu există conexiune cu serverul.
Iniciar sesión|Intră în cont
Entrar|Intră
Crear cuenta|Creează cont
CREAR CUENTA|CREEAZĂ CONT
Recuperar acceso|Recuperează accesul
Cambiar contraseña|Schimbă parola
Guarda este código|Salvează acest cod
Es la única forma de recuperar tu cuenta si olvidas la contraseña. No se vuelve a mostrar.|E singura cale de a-ți recupera contul dacă uiți parola. Nu se mai arată a doua oară.
Código copiado|Cod copiat
Selecciona el código y cópialo|Selectează codul și copiază-l
Copiar código|Copiază codul
Ya lo he guardado|L-am salvat
La contraseña necesita al menos 8 caracteres.|Parola trebuie să aibă cel puțin 8 caractere.
Algo ha fallado. Vuelve a intentarlo.|Ceva nu a mers. Încearcă din nou.
Ya tengo cuenta|Am deja cont
Correo|E-mail
Código de recuperación|Cod de recuperare
Contraseña|Parolă
Contraseña nueva|Parolă nouă
Un momento…|O clipă…
Olvidé la contraseña|Am uitat parola
Hola, ¿qué te preparas hoy?|Bună, ce cafea îți faci azi?
¿Qué te preparas?|Ce îți faci?
Curiosidad del día|Curiozitatea zilei
Subir foto|Pune o poză
Hacer café|Fă o cafea
Una foto al día|O poză pe zi
Subir la foto de hoy|Încarcă poza de azi
Puntuar|Dă notă
Sin notas|Fără note
1 nota|1 notă
Compartida|Distribuită
Ya está en tu perfil|E deja în profilul tău
Reto de la semana|Provocarea săptămânii
Último día|Ultima zi
Sube tu foto. Gana la mejor puntuada.|Încarcă poza ta. Câștigă cea cu nota cea mai bună.
Ya participas. Puntúa las de los demás.|Participi deja. Dă note celorlalți.
Subir foto al reto|Încarcă o poză la provocare
Subir otra|Încarcă alta
PARTICIPAR|PARTICIPĂ
Corazón|Inimă
Hoja|Frunză
Tulipán|Lalea
Cisne|Lebădă
Dibujo libre|Desen liber
Café con leche|Cafea cu lapte
Se quita para todos.|Se șterge pentru toată lumea.
No se pueden cargar las fotos|Pozele nu se pot încărca
Aquí saldrán las fotos de los demás|Aici vor apărea pozele celorlalți
Mándales tu enlace o mira las de todos.|Trimite-le linkul tău sau uită-te la ale tuturor.
Sube la tuya e invita a los tuyos.|Încarcă poza ta și invită-ți prietenii.
Gente de la comunidad|Oameni din comunitate
Todavía no ha subido fotos.|Încă nu a încărcat poze.
Qué ver|Ce vrei să vezi
Fotos|Poze
de media|în medie
foto|poză
fotos|poze
Regalarle algo|Oferă-i ceva
En mi perfil|În profilul meu
Dime qué café tienes|Spune-mi ce cafea ai
Y te digo cómo hacerlo|Și îți zic cum să o faci
Tus recetas|Rețetele tale
Las recetas que hagas se guardan aquí.|Rețetele pe care le faci se salvează aici.
¿Dónde?|Unde?
En una cafetería|Într-o cafenea
Cerca o de viaje|Aproape sau în călătorie
Tus fotos|Pozele tale
Tu foto del|Poza ta din
foto subida|poză încărcată
fotos subidas|poze încărcate
nota media|nota medie
nota que has puesto|notă dată
notas que has puesto|note date
comentario|comentariu
comentarios|comentarii
Te ha hecho un regalo|Ți-a făcut un cadou
Aquí salen tus solicitudes, notas y comentarios.|Aici apar cererile, notele și comentariile tale.
Mensaje del CEO|Mesaj de la CEO
Quitar mensaje|Scoate mesajul
No puedes puntuar tu foto.|Nu poți da notă pozei tale.
Elige qué regalas.|Alege ce oferi.
Panel de CEO|Panou CEO
Códigos, regalos, mensajes y cómo va|Coduri, cadouri, mesaje și cum merge
Mis fotos|Pozele mele
Así ven tu perfil los demás|Așa îți văd ceilalți profilul
Avisos, tu semana, juego y curiosidad|Notificări, săptămâna ta, joc și curiozitate
Segundo material|Al doilea material
Cordón|Șnur
Perlas|Perle
Brillantes|Briliante
Moneda|Monedă
Laurel|Laur
Mejorarlo|Îmbunătățește-l
CAMBIAR ESTE DISEÑO|SCHIMBĂ ACEST DESIGN
Se cambia también a quien ya lo tiene.|Se schimbă și la cine îl are deja.
Guardar como nuevo|Salvează ca nou
Cambiado para quien lo tiene|Schimbat pentru cine îl are
Tu etiqueta|Eticheta ta
Lo que pone junto a tu nombre|Ce scrie lângă numele tău
Qué pone|Ce scrie
Estilo|Stil
Dorada|Aurie
Blanca|Albă
Borde|Contur
Solo texto|Doar text
Oculta|Ascunsă
Etiqueta cambiada|Etichetă schimbată
Color|Culoare
Fondos|Fundaluri
DISEÑAR UN FONDO|CREEAZĂ UN FUNDAL
Taller de fondos|Atelier de fundaluri
Diseña fondos que nadie más tiene|Creează fundaluri pe care nu le mai are nimeni
Para regalar marcos, fondos o Premium|Ca să oferi rame, fundaluri sau Premium
Clásico|Clasic
Marco clásico|Ramă clasică
Color del fondo|Culoarea fundalului
Ondas rosas|Valuri roz
Destellos|Sclipiri
Amanecer|Răsărit
Círculos|Cercuri
Vapor|Abur
Ondas de café|Valuri de cafea
Cielo de plata|Cer de argint
Eclipse|Eclipsă
Haz|Fascicul
Ondas|Valuri
Cielo|Cer
Rayos|Raze
Rayas|Dungi
Cuadrícula|Caroiaj
Sin color|Fără culoare
Siguiendo|Urmărești
SIGUIENDO|URMĂREȘTI
AMIGOS|PRIETENI
Seguir|Urmărește
Seguir también|Urmărește și tu
Dejar de seguir|Nu mai urmări
Has dejado de seguir|Nu mai urmărești pe
Quitar de mis seguidores|Scoate de la urmăritori
Ya no te sigue|Nu te mai urmărește
Ya te sigue|Acum te urmărește
Te siguen|Te urmăresc
Sigues a|Tu urmărești
Quieren seguirte|Vor să te urmărească
Quiere seguirte|Vrea să te urmărească
Ha empezado a seguirte|A început să te urmărească
También te sigue: ya sois amigos|Te urmărește și pe tine: sunteți prieteni
seguidor|urmăritor
seguidores|urmăritori
Seguidores|Urmăritori
Sigue a alguien|Urmărește pe cineva
Busca a alguien|Caută pe cineva
Así te encuentran los demás. Tu correo no se enseña nunca.|Așa te găsesc ceilalți. E-mailul tău nu se arată niciodată.
Cualquiera ve tus fotos y puede seguirte.|Oricine îți vede pozele și te poate urmări.
Te sigue y ve tus fotos solo quien aceptes.|Te urmărește și îți vede pozele doar cine accepți tu.
Privada: solo quien aceptes|Privat: doar cine accepți tu
Quienes sigues aún no han subido fotos|Cei pe care îi urmărești încă nu au încărcat poze
Cuando dos personas se siguen, son amigos. Busca a los tuyos arriba o mándales tu enlace.|Când doi oameni se urmăresc reciproc, sunt prieteni. Caută-i mai sus sau trimite-le linkul tău.
Solo sus seguidores ven sus fotos.|Doar urmăritorii îi văd pozele.
Sigue a quien quieras. Si te sigue también, ya sois amigos.|Urmărește pe cine vrei. Dacă te urmărește și pe tine, sunteți prieteni.
Tu nota y seguidores|Nota și urmăritorii tăi
Los números de tu perfil|Cifrele din profilul tău
Tu nota, de 5|Nota ta, din 5
Si dejas uno vacío, sale el de verdad.|Dacă lași un câmp gol, apare cifra reală.
La nota va de 0 a 5. Por ejemplo, 4,7.|Nota merge de la 0 la 5. De exemplu, 4,7.
Escribe los seguidores así: 950, 10K o 1,5M.|Scrie urmăritorii așa: 950, 10K sau 1,5M.
Cuenta nueva|Cont nou
Solo lo ves tú|Doar tu vezi asta
Se borran una hora después de verlos.|Se șterg la o oră după ce le vezi.
No tienes avisos nuevos. Aquí salen tus solicitudes, notas y comentarios.|Nu ai notificări noi. Aici apar cererile, notele și comentariile tale.
Personas|Oameni
Sin usuario todavía|Încă fără nume de utilizator
Cuáles|Care
Suspendidas|Suspendate
Nadie por aquí.|Nimeni pe aici.
Últimas en entrar|Ultimele venite
La comunidad|Comunitatea
Aviso a una persona|Notificare pentru o persoană
Mandarle un aviso|Trimite-i o notificare
Solo lo verá esta persona, en sus avisos|O vede doar această persoană, în notificările ei
¡Gracias por entrar! ¿Qué te parece?|Mulțumim că ai venit! Cum ți se pare?
Aviso mandado|Notificare trimisă
Avisarme de cuentas nuevas|Anunță-mă când apar conturi noi
Solo te llega a ti|Îți vine doar ție
Registro abierto|Înscrieri deschise
Cualquiera puede crear una cuenta|Oricine își poate face cont
Nadie puede crear una cuenta|Nimeni nu își poate face cont
¿Cerrar el registro?|Închizi înscrierile?
Nadie nuevo podrá crear una cuenta, tampoco con tu enlace. Quien ya la tiene sigue igual.|Nimeni nou nu își va putea face cont, nici cu linkul tău. Cine are deja cont rămâne la fel.
Ahora mismo no se pueden crear cuentas nuevas. Vuelve a probar más adelante.|Acum nu se pot crea conturi noi. Încearcă mai târziu.
Reto cambiado|Provocare schimbată
Vuelve el reto de siempre|Revine provocarea obișnuită
Vale para esta semana. El lunes sigue el orden de siempre.|Valabil săptămâna asta. De luni continuă ordinea obișnuită.
Ideas|Idei
O escribe el tuyo|Sau scrie-o pe a ta
Volver al de siempre|Înapoi la cea obișnuită
Ahora en Inicio:|Acum pe Home:
Entró el|A intrat pe
Avisos con fecha|Notificări care expiră
Se borran solos una hora después de verlos.|Se șterg singure la o oră după ce le vezi.
Hoy|Azi
Ayer|Ieri
Hoy aún no hay fotos. Sube la primera.|Azi încă nu sunt poze. Încarcă prima.
Fotos por días|Poze pe zile
Arriba, las de hoy. Abajo, las de cada día.|Sus, cele de azi. Jos, cele din fiecare zi.
¿En otra casa?|Ești în altă casă?
Haz una foto de su máquina y la receta se adapta.|Fă o poză aparatului lor și rețeta se adaptează.
Solo para esta receta|Doar pentru rețeta asta
Solo para esta receta. Tu equipo guardado no cambia.|Doar pentru rețeta asta. Echipamentul tău salvat nu se schimbă.
Con una foto|Cu o poză
Foto del equipo|Poză cu echipamentul
Mirando qué es…|Mă uit ce este…
La IA lee qué máquina o molino es|IA citește ce aparat sau râșniță este
Estoy en otra casa|Sunt în altă casă
No reconozco el equipo. Prueba más cerca, con el logotipo a la vista.|Nu recunosc echipamentul. Încearcă mai de aproape, cu logoul la vedere.
Esto es lo que veo. Cámbialo si no es.|Asta văd. Schimbă dacă nu e corect.
No estoy seguro del modelo. Revísalo.|Nu e sigur ce model este. Verifică-l.
Cafetera|Aparat de cafea
Mis molinos|Râșnițele mele
Otros molinos|Alte râșnițe
Ese molino no llega a espresso|Râșnița asta nu ajunge la espresso
USAR EN ESTA RECETA|FOLOSEȘTE ÎN REȚETA ASTA
Caza los granos|Prinde boabele
La taza voladora|Ceașca zburătoare
Rompe el azúcar|Sparge zahărul
La fila de granos|Șirul de boabe
Repite la comanda|Repetă comanda
¿Verdad o mentira?|Adevărat sau fals?
Junta los cafés|Unește cafelele
Clava el espresso|Nimerește espressoul
8 juegos nuevos|8 jocuri noi
Con récord. Elige el que quieras en Juego diario.|Cu record. Alege-l pe cel care îți place din Jocul zilei.
Más juegos|Mai multe jocuri
Juegos|Jocuri
Mover la taza|Mișcă ceașca
Mueve la taza. Granos sí, hielos no.|Mișcă ceașca. Boabe da, gheață nu.
Volar|Zboară
Toca para volar. No choques con las torres.|Atinge ca să zbori. Nu te lovi de turnuri.
Mover el platillo|Mișcă farfurioara
Mueve el platillo y no dejes caer el grano.|Mișcă farfurioara și nu lăsa boaba să cadă.
Mover la fila|Mișcă șirul
Desliza el dedo para girar. No te muerdas.|Glisează cu degetul ca să întorci. Nu te mușca.
Servir el espresso|Toarnă espressoul
Mantén pulsado para servir y suelta en los gramos justos.|Ține apăsat ca să torni și dă drumul la gramajul exact.
Busca|Țintește
Corto|Scurt
Largo|Lung
¡Clavado!|La fix!
Bien|Bine
Mira el orden y repítelo.|Uită-te la ordine și repet-o.
Ahora tú.|Rândul tău.
¡Bien! Una más.|Bine! Încă una.
Otra vez|Încă o dată
Te lo sabes todo.|Le știi pe toate.
Vas muy bien.|Mergi foarte bine.
La próxima, mejor.|Data viitoare iese mai bine.
Eso es.|Exact.
No.|Nu.
Verdad|Adevărat
Mentira|Fals
Siguiente|Următoarea
Ver mi nota|Vezi nota mea
Desliza para juntar|Glisează ca să unești
Desliza. Dos iguales hacen el siguiente café.|Glisează. Două la fel fac următoarea cafea.
Empezar de nuevo|Ia-o de la capăt
Molido|Măcinată
Capuchino|Cappuccino
¡Al suelo!|Pe jos!
Lo que cambies aquí lo ve todo el mundo.|Ce schimbi aici vede toată lumea.
El juego de hoy|Jocul de azi
El que toque|Cel care urmează
Dejar elegir otro juego|Lasă să se aleagă alt joc
Si no, solo el del día|Dacă nu, doar cel al zilei
Cuáles salen|Care apar
Probar|Încearcă
Deja al menos uno|Lasă cel puțin unul
El grano de café es la semilla de una fruta.|Boaba de cafea este sămânța unui fruct.
Es la semilla de una cereza. Suele haber dos en cada una.|Este sămânța unei cireșe. De obicei sunt două în fiecare.
Solo existen dos especies de café: arábica y robusta.|Există doar două specii de cafea: arabica și robusta.
Hay más de 120.|Sunt peste 120.
Una taza de filtro es casi toda agua.|O ceașcă de filtru este aproape numai apă.
Más o menos el 98,7 %.|Cam 98,7 %.
El Geisha se llama así por Japón.|Geisha se numește așa după Japonia.
Viene de Gesha, una zona de Etiopía.|Vine de la Gesha, o zonă din Etiopia.
Nadie ha tomado un espresso en el espacio.|Nimeni nu a băut un espresso în spațiu.
Samantha Cristoforetti, en 2015.|Samantha Cristoforetti, în 2015.
El primer filtro de papel salió de un cuaderno escolar.|Primul filtru de hârtie a ieșit dintr-un caiet de școală.
Era papel secante del hijo de Melitta Bentz.|Era sugativa fiului Melittei Bentz.
Un café es de especialidad a partir de 80 puntos sobre 100.|O cafea e de specialitate de la 80 de puncte din 100.
Esa es la nota mínima.|Asta e nota minimă.
El arábica nació de un cruce con el robusta.|Arabica s-a născut dintr-o încrucișare cu robusta.
Con otra especie, Coffea eugenioides.|Cu o altă specie, Coffea eugenioides.
El robusta tiene menos cafeína que el arábica.|Robusta are mai puțină cofeină decât arabica.
Al revés: tiene más.|Invers: are mai multă.
Un cafeto da unos cinco kilos de café tostado al año.|Un arbore de cafea dă cam cinci kilograme de cafea prăjită pe an.
Menos de medio kilo.|Mai puțin de jumătate de kilogram.
El Laurina tiene más o menos la mitad de cafeína.|Laurina are cam jumătate din cofeină.
Es una mutación natural del Bourbon.|E o mutație naturală a soiului Bourbon.
El café congelado se muele en trozos más iguales.|Cafeaua congelată se macină în bucăți mai egale.
Por eso hay baristas que lo hacen.|De asta unii barista fac așa.
Mojar un poco el grano antes de molerlo da más electricidad estática.|Dacă uzi puțin boabele înainte de măcinare, apare mai multă electricitate statică.
La quita.|Dispare.
Para French Press se muele más grueso que para espresso.|Pentru French Press se macină mai grosier decât pentru espresso.
Tarda minutos, no segundos.|Durează minute, nu secunde.
Si el café sale ácido y aguado, muele más grueso.|Dacă cafeaua iese acră și apoasă, macină mai grosier.
Más fino: le falta extracción.|Mai fin: îi lipsește extracție.
El bloom es el último vertido.|Bloom-ul este ultima turnare.
Es el primero, cuando el café burbujea.|E prima, când cafeaua face bule.
La Chemex la inventó un químico.|Chemex a fost inventată de un chimist.
Peter Schlumbohm.|Peter Schlumbohm.
El Bourbon toma su nombre de una isla.|Bourbon își ia numele de la o insulă.
La que hoy se llama Reunión.|Cea care azi se numește Réunion.
Un intento. Que valga.|O singură încercare. Să conteze.
A todo el mundo le toca lo mismo. Si sales a medias, cuenta lo que lleves.|Toată lumea primește același joc. Dacă ieși la jumătate, contează ce ai strâns.
Tu marca de hoy|Scorul tău de azi
Mañana tienes otro intento.|Mâine ai altă încercare.
Ver el ranking|Vezi clasamentul
Hoy en este juego|Azi, la jocul ăsta
Ranking|Clasament
Quién va primero|Cine e pe primul loc
Ya has jugado|Ai jucat deja
Prueba tuya. No puntúa.|Proba ta. Fără puncte.
El juego de hoy, igual para todos.|Jocul de azi, același pentru toți.
Sin puntos|Fără puncte
Moja todos los granos. Cuanto antes, más puntos.|Udă toate boabele. Cu cât mai repede, cu atât mai multe puncte.
Encuentra las iguales en pocos intentos.|Găsește perechile din cât mai puține încercări.
palabra|cuvânt
palabras|cuvinte
Saltar|Sari peste
Toca una letra para quitarla.|Atinge o literă ca să o scoți.
Convierte el grano en polvo.|Transformă boabele în pulbere.
La fruta donde crece el grano.|Fructul în care crește boaba.
Fuego que vuelve marrón el grano verde.|Căldura care face maro boaba verde.
Café, leche y chocolate.|Cafea, lapte și ciocolată.
El país donde nació el café arábica.|Țara în care s-a născut cafeaua arabica.
Cuánta agua por cada gramo de café.|Câtă apă la fiecare gram de cafea.
Sin ella, mides a ojo.|Fără el, măsori din ochi.
Un helado ahogado en espresso.|Înghețată înecată în espresso.
Lo que te despierta.|Ce te trezește.
El proceso que seca la cereza entera.|Procesul care usucă cireașa întreagă.
Probar sin gastar tu intento|Încearcă fără să-ți folosești șansa
Ya has jugado hoy a este.|Ai jucat deja azi la ăsta.
Hoy ese juego no está.|Azi jocul ăsta nu e.
Un intento al día en cada juego. Todos suman puntos.|O încercare pe zi la fiecare joc. Toate adună puncte.
Elige el que quieras en Juego diario.|Alege-l pe cel care îți place din Jocul zilei.
Todavía no ha jugado nadie. Sé el primer nombre de la lista.|Încă nu a jucat nimeni. Fii primul nume din listă.
Los demás no te ven en el ranking hasta que elijas tu usuario.|Ceilalți nu te văd în clasament până nu îți alegi numele de utilizator.
No se ha podido guardar tu marca.|Scorul tău nu s-a putut salva.
Hace falta una cuenta.|Ai nevoie de un cont.
Cada juego da hasta 1.000 puntos al día.|Fiecare joc dă până la 1.000 de puncte pe zi.
Empieza de cero cada lunes.|Pornește de la zero în fiecare luni.
Récords|Recorduri
Semana|Săptămâna
Siempre|Dintotdeauna
Cuándo|Când
JUGAR|JOACĂ
Cargando…|Se încarcă…
Deja tu feedback|Lasă-ți părerea
Un cambio, una idea o algo que no te guste. Lo que quieras sobre la app.|O schimbare, o idee sau ceva ce nu îți place. Orice despre aplicație.
Tu feedback|Părerea ta
Me gustaría que…|Mi-ar plăcea ca…
Es anónimo: tu nombre no se guarda ni se envía.|E anonim: numele tău nu se salvează și nu se trimite.
ENVIAR|TRIMITE
Gracias. Ha llegado sin tu nombre.|Mulțumim. A ajuns fără numele tău.
Hoy han llegado muchísimos. Prueba mañana.|Azi au venit foarte multe. Încearcă mâine.
No se ha enviado. Vuelve a intentarlo.|Nu s-a trimis. Încearcă din nou.
¿Eliminar este mensaje?|Ștergi acest mesaj?
No se puede recuperar.|Nu se poate recupera.
Todavía no ha escrito nadie.|Încă nu a scris nimeni.
Todavía no ha escrito nadie|Încă nu a scris nimeni
No se sabe quién ha escrito cada uno.|Nu se știe cine a scris fiecare mesaj.
Eliminar mensaje|Șterge mesajul
Nuevo|Nou
Feedback|Feedback
Es anónimo|E anonim
Ese regalo ya no está disponible.|Cadoul nu mai este disponibil.
Para el CEO|Pentru CEO
Para ti|Pentru tine
Saturday Cafe, ir a Inicio|Saturday Cafe, mergi la Home
Está en Inicio. Es anónimo.|E pe Home. E anonim.
Se apaga en Perfil, en Ajustes.|Se oprește din Profil, la Setări.
Todo más tranquilo|Totul mai liniștit
Las páginas cambian al momento, sin deslizarse.|Paginile se schimbă pe loc, fără să alunece.
Feedback anónimo|Feedback anonim
1 mensaje nuevo|1 mesaj nou
1 mensaje anónimo|1 mesaj anonim
El Sábado|Sâmbăta
Cada semana, un café. Lo hacemos todos el mismo día.|O cafea pe săptămână. O facem toți în aceeași zi.
VER EL SÁBADO|VEZI SÂMBĂTA
Para ver las de los demás, primero sube la tuya.|Ca să le vezi pe ale celorlalți, încarcă întâi poza ta.
Haz el café que toca y sube la foto antes de las 21:00.|Fă cafeaua săptămânii și încarcă poza înainte de 21:00.
Puntúa|Dă note
Salen las tres mejores. Quien gana lleva un marco especial.|Apar cele mai bune trei. Cine câștigă poartă o ramă specială.
Novedad especial|Noutate specială
Cómo funciona|Cum funcționează
Este sábado, todos el mismo café.|Sâmbăta asta, toți aceeași cafea.
Ya estás dentro. Puntúa las demás.|Participi deja. Dă note celorlalte.
Es hoy. Sube la tuya para ver las demás.|E azi. Încarcă poza ta ca să le vezi pe celelalte.
Ya hay resultado. Mira las mejores.|Avem rezultatul. Vezi cele mai bune.
Ver el resultado|Vezi rezultatul
día|zi
días|zile
para empezar|până începe
para cerrar|până se închide
Es hoy. Haz el tuyo y sube la foto.|E azi. Fă-o pe a ta și încarcă poza.
Has ganado tú. El marco es tuyo toda la semana.|Ai câștigat. Rama e a ta toată săptămâna.
Estas son las que más han gustado.|Acestea au plăcut cel mai mult.
Este sábado no ha habido votos.|Sâmbăta asta nu au fost voturi.
Este sábado no ha habido fotos.|Sâmbăta asta nu au fost poze.
1 persona ya está|1 persoană participă deja
sábado seguido|sâmbătă la rând
sábados seguidos|sâmbete la rând
Fotos tapadas|Poze acoperite
Sube la tuya para verlas|Încarcă poza ta ca să le vezi
Las de hoy|Cele de azi
En El Sábado las notas no se cambian.|La Sâmbăta notele nu se schimbă.
En El Sábado las notas se ven, pero no se cambian.|La Sâmbăta notele se văd, dar nu se schimbă.
Toca las estrellas para cambiar una nota. Tocar la misma la quita.|Atinge stelele ca să schimbi o notă. Dacă atingi aceeași notă, o scoți.
Deja de contar en tu media.|Nu mai contează la media ta.
Nadie ha puntuado esta foto todavía.|Încă nu a dat nimeni notă acestei poze.
Ver quién ha puntuado|Vezi cine a dat note
Quién ha puntuado|Cine a dat note
Ver las notas|Vezi notele
Tu puesto|Locul tău
Sin votos|Fără voturi
De momento solo está la tuya. Vuelve en un rato.|Deocamdată e doar poza ta. Revino peste puțin timp.
El sábado que viene, otra vez todos juntos.|Sâmbăta viitoare, din nou toți împreună.
El sábado pasado|Sâmbăta trecută
El viernes|Vineri
Te recordamos qué café toca.|Îți amintim ce cafea urmează.
El sábado|Sâmbătă
Haz el tuyo y sube la foto antes de las 21:00.|Fă-o pe a ta și încarcă poza înainte de 21:00.
Por la noche|Seara
Salen las tres mejores. Quien gana lleva un marco especial toda la semana.|Apar cele mai bune trei. Cine câștigă poartă o ramă specială toată săptămâna.
Te avisaremos cada sábado|Te anunțăm în fiecare sâmbătă
¿Te avisamos?|Te anunțăm?
En el iPhone, primero añade la app a tu pantalla de inicio: toca Compartir y luego «Añadir a pantalla de inicio». Ábrela desde ahí y vuelve aquí.|Pe iPhone, adaugă întâi aplicația pe ecranul principal: atinge Partajați și apoi „Adăugați la ecranul principal”. Deschide-o de acolo și revino aici.
Los avisos están bloqueados|Notificările sunt blocate
Actívalos en los ajustes del móvil, en Notificaciones.|Activează-le din setările telefonului, la Notificări.
Te avisamos cada sábado|Te anunțăm în fiecare sâmbătă
Avisarme cada sábado|Anunță-mă în fiecare sâmbătă
Subir mi foto del sábado|Încarcă poza mea de sâmbătă
SUBIR LA MÍA|ÎNCARCĂ POZA MEA
Ver una prueba|Vezi o probă
Prueba con gente inventada. Solo la ves tú.|Probă cu oameni inventați. O vezi doar tu.
Momento|Moment
Viernes|Vineri
Sábado|Sâmbătă
Noche|Seara
Así llega al móvil|Așa ajunge pe telefon
SUBIR UNA DE MENTIRA|ÎNCARCĂ UNA DE PROBĂ
Qué café hacemos todos el sábado|Ce cafea facem toți sâmbătă
Café cambiado|Cafea schimbată
Vuelve el orden de siempre|Revine ordinea obișnuită
Volver al orden de siempre|Înapoi la ordinea obișnuită
Tu cuenta es privada: la verán tus seguidores.|Contul tău e privat: o vor vedea urmăritorii tăi.
La verán quienes suban la suya.|O vor vedea cei care o încarcă pe a lor.
Ya estás dentro|Participi deja
Solo se puede el sábado, hasta las 21:00.|Se poate doar sâmbăta, până la 21:00.
Ya has subido la tuya este sábado.|Ai încărcat-o deja pe a ta sâmbăta asta.
Latte art|Latte art
Café con hielo|Cafea cu gheață
Tu taza favorita|Ceașca ta preferată
No se ha podido cargar.|Nu s-a putut încărca.
Los marcos solo se regalan|Ramele se primesc doar cadou
No se compran ni se eligen.|Nu se cumpără și nu se aleg.
Los hace el CEO y te llegan con un código.|Le face CEO-ul și le primești cu un cod.
Luz|Lumină
Arco|Arc
Fundido|Estompat
Línea|Linie
Estrella|Stea
Grano|Boabă
Taza|Ceașcă
Flor|Floare
Luna|Lună
Rayo|Fulger
Diamante|Diamant
DISEÑAR UNO NUEVO|CREEAZĂ UNUL NOU
Marco de oro|Ramă de aur
Marcas|Gradații
Luz de oro|Lumină de aur
Arco de oro|Arc de aur
Línea de oro|Linie de aur
Vino|Vin
Hogar|Cămin
Plata fundida|Argint estompat
Línea de plata|Linie de argint
Dibujo|Desen
Objeto|Obiect
Grabado en el aro|Gravat pe inel
Un nombre, una fecha|Un nume, o dată
Qué diseñas|Ce creezi
GUARDAR DISEÑO|SALVEAZĂ DESIGNUL
Taller|Atelier
Platino|Platină
Cobre|Cupru
Perla|Perlă
Rubí|Rubin
Esmeralda|Smarald
Zafiro|Safir
Material|Material
Doble|Dublu
Acabado|Finisaj
Ver las de todos|Vezi-le pe ale tuturor
Tus diseños|Designurile tale
Tu diseño|Designul tău
CREAR CÓDIGO PARA REGALARLO|CREEAZĂ UN COD CA SĂ-L OFERI
Ver cómo lo recibe|Vezi cum îl primește
Ponérmelo yo|Îl port eu
Edición Saturday|Ediția Saturday
Premium|Premium
Taller de marcos|Atelier de rame
Diseña aros y fondos que nadie más tiene|Creează inele și fundaluri pe care nu le mai are nimeni
Gestionar personas|Gestionează oameni
Su perfil, sus marcos y sus permisos|Profilul, ramele și permisiunile lor
Gestionar su perfil|Gestionează-i profilul
Tienes un regalo|Ai un cadou
Abrir el regalo|Deschide cadoul
Solo se consigue así: no está en ningún otro sitio de la app.|Se obține doar așa: nu e nicăieri altundeva în aplicație.
ABRIR|DESCHIDE
Quién ve tu cuenta|Cine îți vede contul
Pública: cualquiera|Public: oricine
Uno|Unu
Tres|Trei
Cuántos|Câte
Sin nota|Fără notă
Aquí ves a todo el mundo que tiene la cuenta pública.|Aici vezi pe toți cei care au contul public.
La tuya es pública|Al tău e public
La tuya es privada|Al tău e privat
Pública|Public
Privada|Privat
Cualquiera ve tus fotos y sales en Todos.|Oricine îți vede pozele și apari la Toți.
Solo tus amigos ven tus fotos.|Doar prietenii tăi îți văd pozele.
No sales en Todos.|Nu apari la Toți.
Tu cuenta es privada|Contul tău e privat
Tu cuenta es pública|Contul tău e public
Cuenta privada|Cont privat
Elegir mi usuario|Alege-mi numele de utilizator
Subir fotos|Încarcă poze
Comentar|Comentează
Salir en Todos|Apare la Toți
Premium y Barista IA|Premium și Barista IA
Toca uno para quitárselo.|Atinge unul ca să i-l iei.
Suspender la cuenta|Suspendă contul
Lo que puede hacer|Ce poate face
Lo que tiene|Ce are
REGALARLE ALGO|OFERĂ-I CEVA
Cambiar nombre, usuario o texto|Schimbă numele, utilizatorul sau textul
Ver su perfil|Vezi-i profilul
Quitar su foto de perfil|Scoate-i poza de profil
Perfil cambiado|Profil schimbat
Cambiar su perfil|Schimbă-i profilul
¿Quitárselo?|I-l iei?
Deja de tenerlo y de llevarlo puesto.|Nu îl mai are și nu îl mai poartă.
Quitado|Scos
¿Quitar su foto de perfil?|Îi scoți poza de profil?
Podrá poner otra.|Va putea pune alta.
¿Borrar todo lo que ha subido?|Ștergi tot ce a încărcat?
Se borran sus fotos y recetas compartidas, con sus notas y comentarios.|Se șterg pozele și rețetele distribuite, cu notele și comentariile lor.
Borrar todo|Șterge tot
Todo borrado|Totul a fost șters
Ya puede volver a entrar|Poate intra din nou
¿Suspender esta cuenta?|Suspenzi acest cont?
Se cierra su sesión y no podrá entrar hasta que tú quieras.|I se închide sesiunea și nu va putea intra până nu vrei tu.
No se borra nada.|Nu se șterge nimic.
Suspender|Suspendă
Cuenta suspendida|Cont suspendat
Sobre esta persona|Despre această persoană
También lleva la app: no se puede gestionar.|Și această persoană conduce aplicația: nu poate fi gestionată.
Aún no le has regalado nada.|Încă nu i-ai oferit nimic.
Dejarle entrar otra vez|Lasă să intre din nou
Buscar a una persona|Caută o persoană
¿Eliminar este diseño?|Ștergi acest design?
Quien ya lo tiene se lo queda.|Cine îl are deja îl păstrează.
Diseño eliminado|Design șters
El oro es solo tuyo: no se puede regalar.|Aurul e doar al tău: nu se poate oferi.
El oro es solo tuyo: te lo puedes poner, pero no regalar.|Aurul e doar al tău: îl poți purta, dar nu îl poți oferi.
Así le llega|Așa îl primește
Le mandas el enlace|Trimiți linkul
Tienes un regalo en Saturday Cafe.|Ai un cadou în Saturday Cafe.
Ábrelo aquí:|Deschide-l aici:
O pon este código en tu perfil:|Sau pune acest cod în profilul tău:
Regalo copiado|Cadou copiat
Lo toca y entra|Îl atinge și intră
Si no tiene cuenta, la crea y el regalo le espera.|Dacă nu are cont, și-l face și cadoul așteaptă.
Abre la caja y se lo pone|Deschide cutia și îl poartă
No puede cambiarlo: solo llevarlo o quitárselo.|Nu îl poate schimba: doar îl poartă sau îl scoate.
PROBARLO|ÎNCEARCĂ
Escuchando tu audio…|Îți ascult mesajul…
Escribe o cuéntamelo|Scrie sau spune-mi
Los audios se pasan a texto en Cloudflare y no se guardan.|Mesajele vocale se transformă în text la Cloudflare și nu se păstrează.
Cancelar el audio|Anulează mesajul vocal
Enviar el audio|Trimite mesajul vocal
Mandar un audio|Trimite un mesaj vocal
La voz no está disponible ahora.|Vocea nu e disponibilă acum.
Escríbelo.|Scrie, te rog.
No se ha podido escuchar el audio.|Mesajul vocal nu s-a putut asculta.
No se ha oído nada.|Nu s-a auzit nimic.
Prueba otra vez.|Încearcă din nou.
Da permiso al micrófono en los ajustes de tu móvil.|Permite microfonul din setările telefonului.
El CEO te ha quitado este permiso.|CEO-ul ți-a retras această permisiune.
Tu cuenta está suspendida.|Contul tău este suspendat.
Tienes un regalo.|Ai un cadou.
Entra o crea tu cuenta y se abre solo.|Intră sau fă-ți cont și se deschide singur.
Desliza el dedo por las estrellas: 4,5 también vale.|Glisează cu degetul peste stele: merge și 4,5.
Toca el micrófono y manda un audio.|Atinge microfonul și trimite un mesaj vocal.
Pública o privada|Public sau privat
Elige en tu perfil quién ve tu cuenta.|Alege în profil cine îți vede contul.
En tu perfil, Marcos y códigos.|În profilul tău, la Rame și coduri.
Los marcos solo llegan de regalo.|Ramele se primesc doar cadou.
Quién ha subido foto|Cine a încărcat o poză
Avisos, racha, juego y curiosidad|Notificări, serie, joc și curiozitate
Qué se ve en la app|Ce se vede în aplicație
Es de Premium|E din Premium
Pregúntale por tus cafés y recetas|Întreabă despre cafelele și rețetele tale
Busca en tus cafés, recetas y tazas.|Caută în cafelele, rețetele și ceștile tale.
¿Cuál es mi mejor café?|Care e cea mai bună cafea a mea?
Tu marco|Rama ta
Tu fondo|Fundalul tău
Grosor|Grosime
Fino|Subțire
Grueso|Gros
Que se mueva|Cu mișcare
Brillo alrededor|Strălucire în jur
¿Tienes un código?|Ai un cod?
Cada código abre marcos y fondos nuevos.|Fiecare cod deschide rame și fundaluri noi.
Degradado de oro|Degrade de aur
Pareja|Cuplu
Dos anillos|Două inele
Rubor|Roz pal
Terciopelo|Catifea
Porcelana|Porțelan
Tinta|Cerneală
Raya diplomática|Dungi fine
El Barista IA y lo demás, para siempre|Barista IA și restul, pentru totdeauna
Le llega un aviso y ya lo tiene, sin código.|Primește o notificare și îl are deja, fără cod.
Buscar a quién regalar|Caută cui să oferi
Lo verá todo el mundo arriba en Inicio|O să vadă toată lumea, sus pe Home
Este sábado, cata a las 11|Sâmbăta asta, degustare la 11
MANDAR A TODOS|TRIMITE TUTUROR
Quitar el mensaje|Scoate mesajul
Ya lo ven todos en Inicio|Îl văd deja toți pe Home
Mensaje quitado|Mesaj scos
Lo han usado:|L-au folosit:
Cómo va|Cum merge
personas|oameni
nuevas esta semana|noi săptămâna asta
fotos esta semana|poze săptămâna asta
notas esta semana|note săptămâna asta
denuncias|raportări
Crear un código|Creează un cod
Para regalar marcos o Premium|Ca să oferi rame sau Premium
Regalar a una persona|Oferă unei persoane
Sin código. Le llega un aviso|Fără cod. Primește o notificare
¿A quién?|Cui?
Mensaje para todos|Mesaj pentru toți
Sale arriba en Inicio|Apare sus pe Home
Las fotos, en grande.|Pozele, mari.
Las caras de arriba son las que te falta puntuar.|Fețele de sus sunt cele cărora încă nu le-ai dat notă.
Cada día que abres la app suma uno.|Fiecare zi în care deschizi aplicația adună una.
La tienes en tu perfil.|O ai în profilul tău.
Una al día. Puedes saltarte dos días al mes.|Una pe zi. Poți sări două zile pe lună.
Cada lunes, otro dibujo. En Friends.|În fiecare luni, alt desen. În Friends.
El barista responde más corto|Barista răspunde mai scurt
Y busca en tus cafés, recetas y tazas.|Și caută în cafelele, rețetele și ceștile tale.
Cafés y cafeterías juntos|Cafele și cafenele împreună
En Journal, Degustaciones.|În Journal, la Degustări.
Marcos a tu gusto|Rame pe gustul tău
Cambia grosor, giro y brillo. Y el fondo, aparte.|Schimbă grosimea, rotirea și strălucirea. Iar fundalul, separat.
Subo mis cafés a Saturday Cafe y nos los puntuamos. Entra con mi enlace:|Îmi pun cafelele pe Saturday Cafe și ne dăm note. Intră cu linkul meu:
Molino de espresso|Râșniță de espresso
Molino de filtro|Râșniță de filtru
Foto|Poză
Avisos en Inicio|Notificări pe Home
Solicitudes, me gusta, comentarios y tus cafés.|Cereri, aprecieri, comentarii și cafelele tale.
Cada código abre marcos y fondos distintos. En tu perfil.|Fiecare cod deschide rame și fundaluri diferite. În profilul tău.
Busca amigos desde el feed|Caută prieteni direct din feed
Escribe un nombre y añádelo ahí mismo.|Scrie un nume și adaugă-l chiar acolo.
Un feed más pequeño|Un feed mai mic
Todo lo que puedes añadir está en un solo botón.|Tot ce poți adăuga e într-un singur buton.
Tu receta en una imagen|Rețeta ta într-o imagine
Con Premium, para mandarla por WhatsApp.|Cu Premium, ca să o trimiți pe WhatsApp.
Amigos de ejemplo|Prieteni de probă
Para ver el feed con vida. En tu perfil, Cuenta.|Ca să vezi feedul plin de viață. În profilul tău, la Cont.
Familia|Familie
Audiovisual|Audiovizual
Música|Muzică
Clásicos|Clasice
Sello de oro|Sigiliu de aur
Anillo Saturday|Inel Saturday
Luz cálida|Lumină caldă
Corona|Coroană
Ónix|Onix
Mármol y oro|Marmură și aur
Corazones|Inimi
Oro rosa|Aur roz
Luces de casa|Lumini de casă
Película|Peliculă
Grabando|Se filmează
Celuloide|Celuloid
Diafragma|Diafragmă
Vinilo|Vinil
Ritmo|Ritm
Surcos|Șanțuri
Manómetro|Manometru
Marcos y códigos|Rame și coduri
Tu marco, tu fondo y tus códigos|Rama, fundalul și codurile tale
Elige tu marco|Alege-ți rama
Se abren con un código|Se deschid cu un cod
Escribe tu código|Scrie codul tău
Usar|Folosește
Código aceptado|Cod acceptat
Crear y regalar códigos|Creează și oferă coduri
Crear códigos|Creează coduri
Elige qué abre cada código. Puedes juntar varias colecciones.|Alege ce deschide fiecare cod. Poți combina mai multe colecții.
Quitar el marco|Scoate rama
Cada código abre marcos y fondos distintos. Los que consigas se quedan aquí.|Fiecare cod deschide rame și fundaluri diferite. Cele pe care le primești rămân aici.
Ya eres Premium|Acum ești Premium
Ver los demás|Vezi celelalte
Dar Premium|Oferă Premium
La IA y lo demás, para siempre|IA și restul, pentru totdeauna
Con Premium y sin límite, quien encuentre el código usará la IA a tu cargo. Mejor pon un tope.|Cu Premium și fără limită, oricine găsește codul folosește IA pe banii tăi. Mai bine pune o limită.
Un regalo para tu perfil de Saturday Cafe. En tu perfil, entra en «Marcos y códigos» y pon:|Un cadou pentru profilul tău din Saturday Cafe. În profilul tău, intră la „Rame și coduri” și scrie:
Crea y corrige tus recetas|Îți creează și corectează rețetele
Recetas como imagen|Rețete ca imagine
Para mandarlas por WhatsApp|Ca să le trimiți pe WhatsApp
Más huecos en tu perfil|Mai multe locuri în profil
Otra foto, tu cafetería y tu equipo|Încă o poză, cafeneaua ta și echipamentul tău
Más huecos con Premium|Mai multe locuri cu Premium
Invita a 5 amigos y lo tienes un año. Con 10, para siempre.|Invită 5 prieteni și îl ai un an. Cu 10, pentru totdeauna.
Eso es de Premium.|Asta e din Premium.
Eres Premium|Ești Premium
Con 5 amigos, un año de Premium|Cu 5 prieteni, un an de Premium
Un año de Premium|Un an de Premium
un año de Premium|un an de Premium
Con diez, para siempre.|Cu zece, pentru totdeauna.
Como imagen, para WhatsApp|Ca imagine, pentru WhatsApp
En el feed|În feed
Receta en imagen|Rețetă în imagine
Negro|Negru
Blanco|Alb
MANDAR|TRIMITE
Otra foto|Altă poză
Añadir otra foto|Adaugă altă poză
Mi cafetería|Cafeneaua mea
Mi equipo|Echipamentul meu
Aún no tienes cafeterías|Încă nu ai cafenele
Aún no has añadido tu equipo|Încă nu ți-ai adăugat echipamentul
Molinos, máquina y cafeteras|Râșnițe, aparat și metode de preparare
Cafés, favoritos y colecciones|Cafele, favorite și colecții
Avisos, racha, cafés, juego y curiosidad|Notificări, serie, cafele, joc și curiozitate
Idioma, nombre, sonido y animación|Limbă, nume, sunet și animație
Novedades, seguridad y tus datos|Noutăți, securitate și datele tale
Puestos. Toca para quitarlos|Puse. Atinge ca să le scoți
Para ver el feed con vida|Ca să vezi feedul plin de viață
Amigos de ejemplo. Solo los ves tú.|Prieteni de probă. Îi vezi doar tu.
Quitar los amigos de ejemplo|Scoate prietenii de probă
Ver un ejemplo con amigos|Vezi un exemplu cu prieteni
Busca a tus amigos|Caută-ți prietenii
Mándale tu enlace. Al crear su cuenta ya seréis amigos.|Trimite-i linkul tău. Când își face cont, sunteți deja prieteni.
Mandar mi enlace|Trimite linkul meu
Invitar por WhatsApp|Invită pe WhatsApp
Invitar y ganar Premium|Invită și câștigă Premium
Añadir al feed|Adaugă în feed
Quitar aviso|Scoate notificarea
Le gusta lo que has compartido|Îi place ce ai distribuit
Ha aceptado tu solicitud|Ți-a acceptat cererea
Ha entrado con tu enlace|A intrat cu linkul tău
¿Cómo quedó tu café?|Cum ți-a ieșit cafeaua?
Está en su mejor momento|E în cel mai bun moment
Tu mes ya está listo|Luna ta e gata
Aquí salen tus solicitudes, me gusta y comentarios.|Aici apar cererile, aprecierile și comentariile tale.
Personalizar|Personalizează
Marco|Ramă
Sin marco|Fără ramă
CEO|CEO
Oro|Aur
Plata|Argint
Granos|Boabe
Oro líquido|Aur lichid
Polvo de oro|Praf de aur
Seda negra|Mătase neagră
Marcos y fondos especiales|Rame și fundaluri speciale
Códigos de regalo|Coduri cadou
Crea códigos y regálalos|Creează coduri și oferă-le
Marcos y fondos que nadie puede tener sin un código.|Rame și fundaluri pe care nu le poate avea nimeni fără cod.
Cuánta gente puede usarlo|Câți oameni îl pot folosi
Una persona|O persoană
Sin límite|Fără limită
Tu propio código, si quieres|Codul tău propriu, dacă vrei
CREAR CÓDIGO|CREEAZĂ CODUL
Código creado|Cod creat
REGALAR|OFERĂ
Regalar|Oferă
Tus códigos|Codurile tale
1 uso|1 utilizare
¿Eliminar este código?|Ștergi acest cod?
Nadie más podrá usarlo. Quien ya lo usó se queda con su regalo.|Nimeni altcineva nu îl va putea folosi. Cine l-a folosit deja își păstrează cadoul.
Código eliminado|Cod șters
Solo para quien lleva la app|Doar pentru cine conduce aplicația
Si tienes un código, úsalo desde tu perfil.|Dacă ai un cod, folosește-l din profilul tău.
Todo es tuyo|Totul e al tău
Es para ti|E pentru tine
PONÉRMELO|ÎL PORT
Ahora no|Nu acum
Ya lo llevas puesto|Îl porți deja
Ese código ya no tiene usos.|Codul nu mai are utilizări.
Ya tienes un código igual.|Ai deja un cod la fel.
Entre 5 y 20 letras o números.|Între 5 și 20 de litere sau cifre.
Eso solo se consigue con un código.|Asta se obține doar cu un cod.
Un regalo para tu perfil de Saturday Cafe. Entra en tu perfil, toca «Tengo un código» y pon:|Un cadou pentru profilul tău din Saturday Cafe. Intră în profilul tău, atinge „Am un cod” și scrie:
Algo ha fallado aquí|Ceva nu a mers aici
El resto de la app sigue funcionando.|Restul aplicației merge în continuare.
APUNTAR EL DE HOY|NOTEAZĂ CAFEAUA DE AZI
Hoy ya cuenta|Ziua de azi contează deja
Juego diario|Jocul zilei
Nueva receta|Rețetă nouă
Compartir en el feed|Distribuie în feed
Añadir receta|Adaugă o rețetă
Añadir nota|Adaugă o notă
Esta semana|Săptămâna asta
Semana pasada|Săptămâna trecută
¿Qué has preparado?|Ce ai preparat?
De quién|Ale cui
Cargando|Se încarcă
No se puede cargar el feed|Feedul nu se poate încărca
Todavía no hay nada más|Încă nu mai e nimic
Se quita del feed para todos.|Se scoate din feed pentru toată lumea.
publicación|postare
publicaciones|postări
EDITAR MI PERFIL|EDITEAZĂ-MI PROFILUL
Verme como los demás|Vezi-mă ca ceilalți
Qué sale en Inicio|Ce apare pe Home
Mi racha|Seria mea
Fondo|Fundal
Liso|Simplu
Niebla|Ceață
Anillos|Inele
Puntos|Puncte
Líneas|Linii
Foto de perfil|Poză de profil
Cambiar foto de perfil|Schimbă poza de profil
Elegir foto|Alege o poză
Elegir otra foto|Alege altă poză
De tu galería o con la cámara|Din galerie sau cu camera
Quitar la foto|Scoate poza
Foto quitada|Poză scoasă
Añadir mi latte art|Adaugă latte art-ul meu
Mi latte art|Latte art-ul meu
Mejor café|Cea mai bună cafea
Mejor receta|Cea mai bună rețetă
Mi mejor café|Cea mai bună cafea a mea
Mi mejor receta|Cea mai bună rețetă a mea
Aún no tienes cafés guardados|Încă nu ai cafele salvate
Nota media|Nota medie
Añadir algo sobre ti|Adaugă ceva despre tine
He probado uno|Am gustat una
Nombre, sitio y nota|Nume, loc și notă
Un filtro en una cafetería, una cata, el espresso de un amigo. Aquí quedan todos.|Un filtru la o cafenea, o degustare, espressoul unui prieten. Aici rămân toate.
Añadir más datos|Adaugă mai multe detalii
Mi mes en café|Luna mea în cafea
Resumen de tu mes en café|Rezumatul lunii tale în cafea
Imagen guardada|Imagine salvată
El mejor|Cea mai bună
cafés|cafele
Hazlo por mí|Fă-o în locul meu
Empezar otra|Începe alta
Cambiar|Schimbă
Barista, en el centro|Barista, în centru
El botón blanco del menú. Está en todas partes.|Butonul alb din meniu. E peste tot.
Tu perfil|Profilul tău
Toca tu cara, arriba a la derecha. Pon tu foto, un fondo y tus favoritos.|Atinge-ți fața, sus în dreapta. Pune-ți poza, un fundal și favoritele.
Un feed más simple|Un feed mai simplu
Cuadraditos por semanas. Toca uno para verlo y comentar.|Pătrățele pe săptămâni. Atinge unul ca să-l vezi și să comentezi.
Tus recetas, por café|Rețetele tale, după cafea
Primero el origen y el nombre. Debajo, cómo se hace.|Întâi originea și numele. Dedesubt, cum se face.
Apuntar una degustación|Notează o degustare
Ahora es lo primero del Journal.|Acum e primul lucru din Journal.
Una imagen con tu mes para compartir. En Journal, Preparaciones.|O imagine cu luna ta, de distribuit. În Journal, la Preparări.
Filtro|Filtru
Mañana, otro distinto.|Mâine, altul.
Dibuja en tu café|Desenează în cafea
Taza de café para dibujar|Ceașcă de cafea pentru desenat
Despacio sale gordo. Rápido, fino.|Încet iese gros. Repede, subțire.
Otra taza|Altă ceașcă
Dibujo guardado|Desen salvat
Apila las tazas|Stivuiește ceștile
Soltar la taza|Lasă ceașca să cadă
Toca para soltar la taza justo encima.|Atinge ca să lași ceașca exact deasupra.
¡Al suelo! Toca y empieza otra torre.|Pe jos! Atinge și începe alt turn.
Moja todo el café|Udă toată cafeaua
Cama de café para mojar|Strat de cafea de udat
Bloom perfecto. Ni un grano seco.|Bloom perfect. Niciun grăunte uscat.
Vierte con el dedo, en círculos, hasta mojar todos los granos.|Toarnă cu degetul, în cercuri, până uzi toate boabele.
Otro café|Altă cafea
Encuentra la pareja|Găsește perechea
Carta tapada|Carte întoarsă
Todas emparejadas.|Toate sunt perechi.
Encuentra las cafeteras iguales.|Găsește cafetierele identice.
Repartir otra vez|Împarte din nou
Ordena las letras|Pune literele în ordine
La variedad más famosa de Panamá.|Cel mai faimos soi din Panama.
Una cafetera de cristal inventada por un químico.|O cafetieră de sticlă inventată de un chimist.
Quien está al otro lado de la barra.|Cine stă de partea cealaltă a barului.
El primer vertido, cuando el café burbujea.|Prima turnare, când cafeaua face bule.
Corto, intenso y a nueve bares.|Scurt, intens și la nouă bari.
Una variedad con nombre de isla.|Un soi cu nume de insulă.
Un cono de cerámica lleno de pliegues.|Un con de ceramică plin de pliuri.
Un espresso con un poco de leche.|Un espresso cu puțin lapte.
La especie con más cafeína.|Specia cu cea mai multă cofeină.
La capa dorada del espresso.|Stratul auriu al espressoului.
Un Bourbon que se quedó bajito.|Un Bourbon care a rămas scund.
Horas en agua fría.|Ore întregi în apă rece.
Una región cafetera de Colombia.|O regiune cafegie din Columbia.
Mucha leche y a veces un dibujo.|Mult lapte și uneori un desen.
Tu palabra|Cuvântul tău
Esa es.|Ăsta e.
Casi. Toca una letra para quitarla.|Aproape. Atinge o literă ca să o scoți.
Toca las letras en orden.|Atinge literele în ordine.
Otra palabra|Alt cuvânt
Novedades|Noutăți
Cerrar novedades|Închide noutățile
Mira qué hay nuevo en la app|Vezi ce e nou în aplicație
Tus recetas tienen su propio apartado en el menú.|Rețetele tale au locul lor în meniu.
La app también en inglés. Se cambia en Profile, en Ajustes.|Aplicația e și în engleză. Se schimbă din Profil, la Setări.
En casa|Acasă
Fuera|În oraș
Preparado|Preparată
Café|Cafea
Día sin café.|Zi fără cafea.
Nada apuntado.|Nimic notat.
Me tomé uno en casa|Am băut una acasă
Me tomé uno fuera|Am băut una în oraș
Quitar la marca|Scoate marcajul
Ese día no tomé|În ziua aia nu am băut
¿Qué fue?|Ce a fost?
APUNTAR|NOTEAZĂ
Mes anterior|Luna trecută
Mes siguiente|Luna următoare
Toca un día para apuntarlo.|Atinge o zi ca să o notezi.
¿De dónde es?|De unde este?
Proceso|Procesare
Tueste|Prăjire
Nombre, si quieres|Nume, dacă vrei
Mi café|Cafeaua mea
GUARDAR CAFÉ|SALVEAZĂ CAFEAUA
Rellenar la ficha completa|Completează fișa întreagă
Añadir un café|Adaugă o cafea
Añadir otro café|Adaugă altă cafea
Café añadido a este mes|Cafea adăugată la luna asta
Preparar con este café|Prepară cu cafeaua asta
Es el que estoy usando|E cea pe care o folosesc
En el molino|În râșniță
Ver su ficha|Vezi fișa
Quitar de este mes|Scoate din luna asta
Mis cafés de este mes|Cafelele mele din luna asta
¿Qué café tienes este mes?|Ce cafea ai luna asta?
Añadir café|Adaugă cafea
Tocando opciones|Atingând opțiuni
Mi colección|Colecția mea
Registrar nuevo café|Înregistrează o cafea nouă
Tu primera bolsa|Prima ta pungă
Registra el café que tienes abierto. Con el origen, el proceso y la fecha de tueste, las recetas salen mucho más afinadas.|Înregistrează cafeaua pe care o ai deschisă. Cu originea, procesarea și data prăjirii, rețetele ies mult mai exacte.
Nombre, origen, variedad o nota|Nume, origine, soi sau notă
Buscar cafés|Caută cafele
Filtros|Filtre
Quitar filtro|Scoate filtrul
Quitar filtros|Scoate filtrele
Filtrar y ordenar|Filtrează și ordonează
Ordenar|Ordonează
Recientes|Recente
Fecha de tueste|Data prăjirii
Mejor valorados|Cele mai apreciate
Menos de 2 semanas|Sub 2 săptămâni
De 2 a 6 semanas|Între 2 și 6 săptămâni
Más de 6 semanas|Peste 6 săptămâni
País|Țară
Tostador|Prăjitorie
Variedad|Soi
Variedades|Soiuri
Ver cafés|Vezi cafele
Estado|Stare
En uso|În folosință
Terminados|Terminate
Terminado|Terminată
Ningún café coincide con la búsqueda.|Nicio cafea nu corespunde căutării.
Cuando acabes una bolsa, márcala como terminada en su ficha.|Când termini o pungă, marcheaz-o ca terminată în fișa ei.
No tienes ningún café en uso.|Nu ai nicio cafea în folosință.
Este café ya no está|Cafeaua asta nu mai există
Puede que lo hayas eliminado en otro dispositivo.|Poate ai șters-o de pe alt dispozitiv.
Puede que la hayas eliminado en otro dispositivo.|Poate ai șters-o de pe alt dispozitiv.
Acidez|Aciditate
Dulzor|Dulceață
Cuerpo|Corp
Intensidad|Intensitate
Claridad|Claritate
Eliminar café|Șterge cafeaua
Tus recetas y preparaciones se conservan.|Rețetele și preparările tale se păstrează.
Añadir a una colección|Adaugă la o colecție
Usar como café actual|Folosește ca cafea curentă
Es tu café actual|E cafeaua ta curentă
Volver a ponerlo en uso|Pune-o din nou în folosință
Marcar como terminado|Marchează ca terminată
días de tueste|zile de la prăjire
tu media|media ta
preparación|preparare
preparaciones|preparări
quedan, aprox.|rămase, aprox.
PREPARAR|PREPARĂ
En taza|În ceașcă
Origen|Origine
Región|Regiune
Finca|Fermă
Productor|Producător
Altitud|Altitudine
Sin datos. Añádelos desde el lápiz y las recetas serán más precisas.|Fără date. Adaugă-le cu creionul și rețetele vor fi mai precise.
La bolsa|Punga
Tostado|Prăjită
Comprado|Cumpărată
Abierto|Deschisă
Molino|Râșniță
Método|Metodă
Máquina|Aparat
Agua|Apă
Filtros y accesorios|Filtre și accesorii
Tu mejor taza|Cea mai bună ceașcă a ta
Recetas|Rețete
Pulsa Preparar para crear la primera.|Apasă Prepară ca să o creezi pe prima.
Preparaciones|Preparări
General|General
Nombre del café|Numele cafelei
País de origen|Țara de origine
Altitud (m s. n. m.)|Altitudine (m deasupra mării)
Nivel de tueste|Nivel de prăjire
Compra|Cumpărare
Apertura|Deschidere
Notas de cata|Note de degustare
Perfil de sabor|Profil de gust
Fragancia|Aromă
Flores blancas, piel de limón|Flori albe, coajă de lămâie
Sabores predominantes|Arome predominante
Equipo|Echipament
Añade tu molino en Profile y aparecerá aquí.|Adaugă-ți râșnița din Profil și va apărea aici.
Máquina de espresso|Aparat de espresso
Comentarios|Comentarii
No he podido leer datos nuevos.|Nu am putut citi date noi.
Café registrado|Cafea înregistrată
Nuevo café|Cafea nouă
Editar café|Editează cafeaua
Solo el nombre es necesario. Lo demás puedes completarlo otro día.|Doar numele e necesar. Restul îl poți completa altă dată.
Los cambios se guardan solos.|Modificările se salvează singure.
Fotografía|Fotografie
Fotografías|Fotografii
Paquete|Pungă
Leyendo la etiqueta…|Citesc eticheta…
Rellenar con la foto|Completează cu poza
Lavado|Spălată
Anaeróbico|Anaerobă
Co-fermentado|Co-fermentată
Maceración carbónica|Macerare carbonică
Semilavado|Semi-spălată
Etiopía|Etiopia
Kenia|Kenya
Brasil|Brazilia
Panamá|Panama
México|Mexic
Perú|Peru
Ruanda|Rwanda
R. D. del Congo|R.D. Congo
Papúa Nueva Guinea|Papua Noua Guinee
Tailandia|Thailanda
Estados Unidos (Hawái)|Statele Unite (Hawaii)
Mezcla|Amestec
Melocotón|Piersică
Albaricoque|Caisă
Jazmín|Iasomie
Bergamota|Bergamotă
Limón|Lămâie
Naranja|Portocală
Mandarina|Mandarină
Pomelo|Grepfrut
Fresa|Căpșună
Frambuesa|Zmeură
Arándano|Afină
Mora|Mură
Cereza|Cireașă
Uva|Strugure
Manzana|Măr
Pera|Pară
Ciruela|Prună
Piña|Ananas
Maracuyá|Fructul pasiunii
Lichi|Litchi
Rosa|Trandafir
Té negro|Ceai negru
Miel|Miere
Caramelo|Caramel
Panela|Panela
Vainilla|Vanilie
Cacao|Cacao
Avellana|Alună
Almendra|Migdală
Canela|Scorțișoară
Vino tinto|Vin roșu
Ron|Rom
Afrutado|Fructat
Floral|Floral
Cítrico|Citric
Dulce|Dulce
Achocolatado|Ciocolatiu
Especiado|Condimentat
Fermentado|Fermentat
Limpio|Curat
Complejo|Complex
Claro|Deschisă
Medio claro|Medie spre deschisă
Medio|Medie
Medio oscuro|Medie spre închisă
Oscuro|Închisă
Equilibrio|Echilibru
Precisión 15 g|De precizie, 15 g
De serie, doble|Standard, dublă
De serie, simple|Standard, simplă
Presurizada|Presurizată
Demasiado ácido|Prea acră
Demasiado amargo|Prea amară
Demasiado astringente|Prea astringentă
Aguado|Apoasă
Demasiado intenso|Prea intensă
Poco dulce|Prea puțin dulce
Sin claridad de sabores|Arome neclare
Extracción demasiado rápida|Extracție prea rapidă
Extracción demasiado lenta|Extracție prea lentă
Perfecto|Perfect
Método eliminado|Metodă ștearsă
Papel cónico|Hârtie conică
Papel cónico 01|Hârtie conică 01
Papel cónico 02|Hârtie conică 02
Papel ondulado (wave)|Hârtie ondulată (wave)
Papel plano OREA|Hârtie plată OREA
Papel Chemex|Hârtie Chemex
Papel Wave 185|Hârtie Wave 185
Papel Wave 155|Hârtie Wave 155
Papel AeroPress|Hârtie AeroPress
Metálico|Metalic
Doble papel|Hârtie dublă
Malla metálica|Plasă metalică
Sin filtro|Fără filtru
Papel inferior|Hârtie dedesubt
Papel y puck screen|Hârtie și puck screen
Tazas|Cești
Café molido|Cafea măcinată
dosis|doză
café en taza|cafea în ceașcă
agua|apă
Tiempo|Timp
Molienda|Măcinare
Tu molino no llega|Râșnița ta nu ajunge atât de fin
Añadir mi molino|Adaugă-mi râșnița
Temperatura|Temperatură
Presión|Presiune
Preinfusión|Preinfuzie
segundos|secunde
Volver a los valores recomendados|Înapoi la valorile recomandate
Más detalles|Mai multe detalii
Qué buscas en la taza|Ce cauți în ceașcă
Objetivo|Obiectiv
Sin molino|Fără râșniță
Cesta|Sită
Papel o pantalla|Hârtie sau puck screen
Que la haga la IA|Să o facă IA
Con IA|Cu IA
El barista está preparando tu receta…|Barista îți pregătește rețeta…
Calculando…|Se calculează…
Tipo|Tip
MARCA LAS QUE SOBREN|MARCHEAZĂ CE E ÎN PLUS
Elegida|Aleasă
Sin elegir|Nealeasă
No hay recetas aquí todavía.|Încă nu sunt rețete aici.
Aún no hay recetas|Încă nu sunt rețete
Elige un café y un método. La receta queda guardada para repetirla cuando quieras.|Alege o cafea și o metodă. Rețeta se salvează ca să o repeți oricând.
Crear receta|Creează o rețetă
¿Eliminar esta receta?|Ștergi această rețetă?
Se eliminan con todas sus versiones.|Se șterg cu toate versiunile lor.
Tus preparaciones se conservan en el Journal.|Preparările tale rămân în Journal.
Receta eliminada|Rețetă ștearsă
Evolución|Evoluție
Versión|Versiune
Nota|Notă
la mejor|cea mai bună
Rendimiento|Cantitate în ceașcă
Dosis|Doză
Vertidos|Turnări
Preparación del puck|Pregătirea puck-ului
Esta receta ya no está|Rețeta asta nu mai există
Eliminar receta|Șterge rețeta
Se elimina solo esta versión. Tus preparaciones se conservan en el Journal.|Se șterge doar versiunea asta. Preparările tale rămân în Journal.
Registrar sin temporizador|Notează fără cronometru
Duplicar como receta nueva|Duplică drept rețetă nouă
café|cafea
en taza|în ceașcă
ratio|raport
temperatura|temperatură
tiempo|timp
EMPEZAR|ÎNCEPE
Anotar mi ajuste|Notează reglajul meu
Paso a paso|Pas cu pas
Por qué así|De ce așa
Receta del AI Barista a partir de tu ficha.|Rețetă de la AI Barista, pornind de la fișa ta.
Receta editada por ti.|Rețetă modificată de tine.
Receta calculada por la app con reglas de extracción, sin IA.|Rețetă calculată de aplicație cu reguli de extracție, fără IA.
Detalles|Detalii
Receta no encontrada|Rețeta nu a fost găsită
Dosis, agua y temperatura tienen que ser mayores que cero|Doza, apa și temperatura trebuie să fie mai mari decât zero
Añade al menos un paso|Adaugă cel puțin un pas
Ajuste anotado por ti.|Reglaj notat de tine.
Receta guardada|Rețetă salvată
Editar receta|Editează rețeta
Ya la has preparado, así que se guardará como versión nueva y la original queda intacta.|Ai preparat-o deja, așa că se salvează ca versiune nouă, iar originalul rămâne neatins.
TDS del agua|TDS-ul apei
Agua utilizada|Apa folosită
Distribución y preparación del puck|Distribuirea și pregătirea puck-ului
Pasos|Pași
Añadir paso|Adaugă un pas
Paso nuevo|Pas nou
Paso|Pas
Quitar paso|Scoate pasul
Segundo|Secunda
Báscula al acabar|Cântarul la final
gramos acumulados|grame în total
GUARDAR VERSIÓN NUEVA|SALVEAZĂ VERSIUNEA NOUĂ
Preparación|Preparare
Mapa de sabor|Harta gustului
Ácido|Acru
Amargo|Amar
Intenso|Intens
Equilibrado|Echilibrat
Mueve el punto|Mută punctul
Esta preparación ya no está|Prepararea asta nu mai există
Eliminar preparación|Șterge prepararea
Desaparece del Journal y de tus estadísticas.|Dispare din Journal și din statisticile tale.
¿Cómo ha quedado?|Cum a ieșit?
Ver la receta|Vezi rețeta
Ver el café|Vezi cafeaua
Tu valoración|Nota ta
Qué has notado|Ce ai observat
Sensaciones|Senzații
Lo que quieras recordar de esta taza|Ce vrei să ții minte despre ceașca asta
Dejarlo para luego|Lasă pe mai târziu
Perfil|Profil
Cómo se preparó|Cum s-a preparat
Receta|Rețetă
Tiempo real|Timp real
Molienda real|Măcinare reală
Sin número|Fără număr
Corrige lo que cambiaste sobre la marcha. La app usa estos números para tus próximas recetas.|Corectează ce ai schimbat pe parcurs. Aplicația folosește aceste cifre pentru următoarele tale rețete.
Falta la receta|Lipsește rețeta
Esta preparación ya no tiene receta, así que no hay nada que ajustar.|Prepararea asta nu mai are rețetă, așa că nu e nimic de ajustat.
El barista está analizando tu taza…|Barista îți analizează ceașca…
Analizando tu taza…|Se analizează ceașca…
la molienda|măcinarea
la temperatura|temperatura
el agua|apa
lo que cae en taza|cât curge în ceașcă
la dosis|doza
el tiempo|timpul
los vertidos|turnările
el rendimiento|cantitatea din ceașcă
PROBAR EL CAMBIO|ÎNCEARCĂ SCHIMBAREA
Guardar para otro día|Păstrează pentru altă zi
AÑADIR DETALLES|ADAUGĂ DETALII
Receta en favoritos|Rețetă adăugată la favorite
GUARDAR COMO FAVORITA|SALVEAZĂ LA FAVORITE
Repetirla|Repet-o
¿Por qué?|De ce?
Lo propone el Barista IA.|Propunere de la Barista IA.
Lo proponen las reglas de la app, sin IA.|Propunere din regulile aplicației, fără IA.
Volver a preguntar a la IA|Întreabă din nou IA
Elige otra para empezar.|Alege alta ca să începi.
Reiniciar|Repornește
El tiempo vuelve a cero y se recuperan los pasos de la receta.|Timpul revine la zero și se refac pașii rețetei.
Ajustar pasos|Ajustează pașii
Los cambios valen para esta preparación y quedan en su registro.|Modificările sunt valabile pentru prepararea asta și rămân în înregistrarea ei.
Guardado en tu Journal|Salvat în Journal
Salir de la preparación|Ieși din preparare
Se detiene el temporizador y no se guarda nada.|Cronometrul se oprește și nu se salvează nimic.
Salir|Ieși
Prepara el equipo|Pregătește echipamentul
EN PAUSA|ÎN PAUZĂ
Sonido|Sunet
Báscula|Cântar
Vierte ahora|Toarnă acum
Enjuaga el filtro y precalienta|Clătește filtrul și preîncălzește
Precalienta|Preîncălzește
Cuando termine de caer, guárdalo.|Când termină de picurat, salvează.
TERMINAR|TERMINĂ
PAUSAR|PAUZĂ
REANUDAR|REIA
COMENZAR|ÎNCEPE
Siguiente paso|Pasul următor
Terminar ya|Termină acum
Degustaciones|Degustări
Cafeterías|Cafenele
Cafetería|Cafenea
Estadísticas|Statistici
Añadir cafetería|Adaugă o cafenea
Apartados|Secțiuni
Aquí queda todo lo que preparas|Aici rămâne tot ce prepari
Cada vez que termines el temporizador, la preparación se guarda sola con su receta, molienda y tiempo.|De fiecare dată când termini cronometrul, prepararea se salvează singură cu rețeta, măcinarea și timpul.
Preparar café|Prepară cafea
Café, método o comentario|Cafea, metodă sau comentariu
Buscar preparaciones|Caută preparări
Sin valorar|Fără notă
Nada coincide con la búsqueda.|Nimic nu corespunde căutării.
Café, cafetería, tostador o nota|Cafea, cafenea, prăjitorie sau notă
Buscar degustaciones|Caută degustări
Este registro ya no está|Înregistrarea asta nu mai există
Eliminar degustación|Șterge degustarea
Añadido a tu colección|Adăugată în colecția ta
Lo he comprado, pasar a mis cafés|Am cumpărat-o, mut-o la cafelele mele
de 5|din 5
tu valoración|nota ta
Notas|Note
Qué me ha gustado|Ce mi-a plăcut
Qué mejoraría|Ce aș îmbunătăți
Bebida|Băutură
El café|Cafeaua
Cafetería guardada|Cafenea salvată
Otro lugar|Alt loc
Dónde lo has probado|Unde ai gustat-o
Nombre de la cafetería|Numele cafenelei
Al guardar se añade también a tus cafeterías.|Când salvezi, se adaugă și la cafenelele tale.
Tu opinión|Părerea ta
Valoración general|Nota generală
Reseña|Recenzie
Muy limpio, buena acidez, mucho dulzor y un final muy agradable|Foarte curată, aciditate bună, multă dulceață și un final foarte plăcut
Guardado en tu diario|Salvat în jurnalul tău
Café probado|Cafea gustată
Editar registro|Editează înregistrarea
Sin ciudad|Fără oraș
BUSCAR CAFETERÍAS|CAUTĂ CAFENELE
Las cafeterías que visitas|Cafenelele pe care le vizitezi
Estés en casa o de viaje: elige la ciudad, toca la cafetería y apunta lo que te tomaste.|Acasă sau în călătorie: alege orașul, atinge cafeneaua și notează ce ai băut.
Escribirla a mano|Scrie-o de mână
Nombre o ciudad|Nume sau oraș
Buscar cafeterías|Caută cafenele
Sin cafés apuntados|Fără cafele notate
Esta cafetería ya no está|Cafeneaua asta nu mai există
Eliminar cafetería|Șterge cafeneaua
Los cafés que probaste allí se conservan en tu diario.|Cafelele pe care le-ai gustat acolo rămân în jurnalul tău.
Lo que he probado aquí|Ce am gustat aici
Todavía nada.|Încă nimic.
Todavía nada|Încă nimic
Dirección|Adresă
Visita|Vizită
Cómo llegar|Cum ajungi
Abrir en Google Maps|Deschide în Google Maps
Cafetería guardada en tu mes|Cafenea salvată în luna ta
Nueva cafetería|Cafenea nouă
Editar cafetería|Editează cafeneaua
Ciudad|Oraș
Fecha de visita|Data vizitei
Web o Instagram|Site sau Instagram
@cafeteria|@cafenea
Aún no hay números|Încă nu sunt cifre
Con tu primera preparación empezarás a ver métodos, orígenes y cómo mejoran tus tazas.|După prima preparare vei începe să vezi metode, origini și cum se îmbunătățesc ceștile tale.
valoración media|nota medie
café probado fuera|cafea gustată în oraș
cafés probados fuera|cafele gustate în oraș
media fuera|media în oraș
Evolución de tus tazas|Evoluția ceștilor tale
Métodos|Metode
Orígenes|Origini
Cafés mejor valorados|Cafele cu cele mai bune note
Recetas que mejor te salen|Rețetele care îți ies cel mai bine
Falta el nombre de la cafetería|Lipsește numele cafenelei
Toca qué te tomaste|Atinge ce ai băut
Apuntado en tu mes|Notat în luna ta
¿Qué te tomaste?|Ce ai băut?
¿De dónde era el café?|De unde era cafeaua?
¿A qué te supo?|Ce gust avea?
¿Qué nota le das?|Ce notă îi dai?
Solo guardar la cafetería|Salvează doar cafeneaua
Otra cafetería|Altă cafenea
No aparece. Puedes añadirla con «Otra cafetería».|Nu apare. O poți adăuga cu „Altă cafenea”.
No hay conexión.|Nu există conexiune.
Has llegado al tope de búsquedas de hoy.|Ai atins limita de căutări de azi.
El buscador de cafeterías no responde ahora mismo.|Căutarea de cafenele nu răspunde acum.
¿Dónde estás?|Unde ești?
Elige una ciudad y te enseñamos sus cafeterías.|Alege un oraș și îți arătăm cafenelele lui.
Ciudad o país|Oraș sau țară
No encuentro ese sitio. Prueba con la ciudad grande más cercana.|Nu găsesc locul ăsta. Încearcă cel mai apropiat oraș mare.
Donde ya has estado|Unde ai mai fost
Ideas de viaje|Idei de călătorie
Cambiar ciudad|Schimbă orașul
Buscar cafetería|Caută o cafenea
Si no está en la lista|Dacă nu e în listă
Buscando cafeterías…|Se caută cafenele…
La búsqueda online funciona en la app web. Aquí puedes añadir la cafetería a mano.|Căutarea online merge în aplicația web. Aici poți adăuga cafeneaua de mână.
Datos de|Date de la
y sus colaboradores.|și colaboratorii săi.
¿Qué receta me va mejor hoy?|Ce rețetă mi se potrivește cel mai bine azi?
¿Por qué me sale ácido el espresso?|De ce îmi iese espressoul acru?
¿Qué café debería comprar?|Ce cafea ar trebui să cumpăr?
Barista IA|Barista IA
Hazme una receta|Fă-mi o rețetă
Elige el café y el método|Alege cafeaua și metoda
Arregla mi última taza|Repară-mi ultima ceașcă
Tu última preparación|Ultima ta preparare
Lee la etiqueta de una bolsa|Citește eticheta unei pungi
Haz una foto y rellena la ficha|Fă o poză și completează fișa
La IA está apagada|IA e oprită
Falta poner la clave de Claude en Cloudflare. En cuanto esté, este botón se enciende solo.|Lipsește cheia Claude în Cloudflare. Imediat ce e pusă, butonul se aprinde singur.
Claude no está disponible en esta vista.|Claude nu e disponibil în această vizualizare.
Para quien lleva la app: secreto ANTHROPIC_API_KEY en los ajustes del Worker.|Pentru cine conduce aplicația: secretul ANTHROPIC_API_KEY în setările Worker-ului.
Volver a comprobar|Verifică din nou
Mientras tanto, con las reglas de la app|Până atunci, cu regulile aplicației
Conoce tus cafés, tu molino y tus tazas.|Îți cunoaște cafelele, râșnița și ceștile.
Pensando…|Se gândește…
Tu pregunta|Întrebarea ta
Pregunta lo que quieras|Întreabă orice
Enviar|Trimite
Tus preguntas y los datos de tus cafés se envían a Claude. Puede equivocarse.|Întrebările și datele cafelelor tale se trimit la Claude. Se poate înșela.
No has dado permiso para usar Claude.|Nu ai permis folosirea Claude.
Has llegado al tope de consultas de hoy.|Ai atins limita de întrebări de azi.
La IA está saturada.|IA e supraîncărcată.
La IA no está configurada.|IA nu e configurată.
La clave de la IA no funciona.|Cheia IA nu funcționează.
La IA no ha respondido bien.|IA nu a răspuns bine.
La propuesta de la IA no era válida.|Propunerea IA nu era validă.
La IA proponía un cambio demasiado grande.|IA propunea o schimbare prea mare.
He usado el cálculo de la app.|Am folosit calculul aplicației.
Cafés|Cafele
Molinos|Râșnițe
Colección nueva|Colecție nouă
Crear y añadir|Creează și adaugă
Elige un café|Alege o cafea
Mi molino|Râșnița mea
Mi máquina|Aparatul meu
Mis cafeteras|Metodele mele de preparare
Molino para espresso|Râșniță pentru espresso
Molino para filtro|Râșniță pentru filtru
Añadir otro molino|Adaugă altă râșniță
Toca la tuya|Atinge-o pe a ta
Puedo ajustar la presión|Pot regla presiunea
Puedo ajustar la preinfusión|Pot regla preinfuzia
Al hacer un filtro verás solo estas.|Când faci un filtru le vei vedea doar pe acestea.
Más equipo|Mai mult echipament
Todos mis molinos|Toate râșnițele mele
Agua y accesorios|Apă și accesorii
Métodos propios|Metode proprii
Sin añadir|Neadăugat
Guardado|Salvat
Colecciones|Colecții
Ajustes|Setări
Idioma|Limbă
Quitar idioma|Scoate limba
No se ha podido cambiar el idioma|Limba nu s-a putut schimba
Mi nombre|Numele meu
¿Cómo te llamas?|Cum te cheamă?
Mi taza ideal|Ceașca mea ideală
Lo que suelo buscar en una taza.|Ce caut de obicei într-o ceașcă.
Sonido en cada paso|Sunet la fiecare pas
Vibración en cada paso|Vibrație la fiecare pas
Vibración al tocar|Vibrație la atingere
Animación al abrir|Animație la deschidere
Ver la animación|Vezi animația
Cuenta|Cont
Lo último que ha cambiado en la app|Ultimele schimbări din aplicație
Activo|Pornit
Apagado|Oprit
Cuenta y seguridad|Cont și securitate
Cerrar sesión o eliminar la cuenta|Ieși din cont sau șterge contul
Exportar mis datos|Exportă-mi datele
Copiar mis datos|Copiază-mi datele
Todo tu registro en JSON, sin las fotos|Tot jurnalul tău în JSON, fără poze
Al pedir una receta, un ajuste o hacerle una pregunta se envían a Claude los datos de tus cafés, tu molino y tus valoraciones.|Când ceri o rețetă, o ajustare sau pui o întrebare, se trimit la Claude datele cafelelor, râșniței și notelor tale.
Datos copiados|Date copiate
No se ha podido copiar|Nu s-a putut copia
Molino añadido|Râșniță adăugată
Otro molino|Altă râșniță
Escribe la escala tal como la ves en el molino. No la convertiremos a la de otros modelos.|Scrie scala exact cum o vezi pe râșniță. Nu o vom transforma în scala altor modele.
Faltan la marca y el modelo|Lipsesc marca și modelul
Revisa la escala: el máximo debe superar al mínimo|Verifică scala: maximul trebuie să fie mai mare decât minimul
GUARDAR MOLINO|SALVEAZĂ RÂȘNIȚA
Añadir molino|Adaugă o râșniță
Marca o modelo|Marcă sau model
Buscar molino|Caută râșnița
Mazzer Mini, Eureka o el que tengas|Mazzer Mini, Eureka sau ce ai tu
Marca|Marcă
Modelo|Model
Eléctrico|Electrică
Manual|Manuală
Eléctrico, de casa|Electrică, de casă
Eléctrico, comercial|Electrică, comercială
Muelas|Cuțite
Planas, 64 mm|Plate, 64 mm
Planas, 54 mm|Plate, 54 mm
Planas, 65 mm|Plate, 65 mm
Planas, 71 mm|Plate, 71 mm
Planas, 80 mm|Plate, 80 mm
Planas, 98 mm|Plate, 98 mm
Planas cerámicas, 54 mm|Plate ceramice, 54 mm
Cónicas, 38 mm|Conice, 38 mm
Cónicas, 39 mm|Conice, 39 mm
Cónicas, 40 mm|Conice, 40 mm
Cónicas, 48 mm|Conice, 48 mm
Cónicas, 63 mm|Conice, 63 mm
Sistema de ajuste|Sistem de reglare
Sin pasos|Fără trepte
La escala cuenta|Scala numără
Números del dial|Numerele discului
Clics|Clicuri
Vueltas|Ture
Mínimo|Minim
Máximo|Maxim
Ajuste más pequeño|Cel mai mic reglaj
V60 y Origami|V60 și Origami
Filtro en general|Filtru în general
Molino no encontrado|Râșnița nu a fost găsită
Quitar molino|Scoate râșnița
Las recetas que lo usan conservan su número de molienda.|Rețetele care o folosesc își păstrează numărul de măcinare.
Usar para espresso|Folosește pentru espresso
Usar para filtro|Folosește pentru filtru
Tu molino de espresso|Râșnița ta de espresso
Tu molino de filtro|Râșnița ta de filtru
Quitar de mi equipo|Scoate din echipamentul meu
Características|Caracteristici
Ajuste|Reglaj
Escala|Scală
Tus ajustes|Reglajele tale
El número que uses con cada café quedará aquí, y mandará sobre cualquier tabla.|Numărul pe care îl folosești cu fiecare cafea rămâne aici și are prioritate față de orice tabel.
Referencias publicadas|Referințe publicate
Dos molinos iguales pueden estar calibrados distinto.|Două râșnițe identice pot fi calibrate diferit.
No hay cifras fiables para este molino, y preferimos no inventarlas. Anota tu número en la primera receta y los siguientes ajustes saldrán de ahí.|Nu există cifre de încredere pentru râșnița asta și preferăm să nu le inventăm. Notează-ți numărul la prima rețetă și următoarele reglaje vor porni de acolo.
Tamaño de cada corrección|Mărimea fiecărei corecții
Cuántas posiciones del dial|Câte poziții ale discului
Cuánto|Cât
mover la molienda cuando la app sugiere un punto más fino o más grueso.|să se miște măcinarea când aplicația propune puțin mai fin sau mai grosier.
Editar método|Editează metoda
Nuevo método|Metodă nouă
Clever, Hario Switch, sifón|Clever, Hario Switch, sifon
Tipo de extracción|Tip de extracție
Vertido|Turnare
Inmersión|Imersie
Inmersión y presión|Imersie și presiune
Vertidos tras el bloom|Turnări după bloom
Ponle un nombre|Dă-i un nume
Revisa los valores. El tiempo mínimo es 60 s|Verifică valorile. Timpul minim este de 60 s
Método guardado|Metodă salvată
Aparecen en Filtro junto a los demás.|Apar la Filtru, alături de celelalte.
Añadir método|Adaugă o metodă
Lo que guardes aquí se sugiere al crear recetas y registrar cafés.|Ce salvezi aici îți este propus când creezi rețete și înregistrezi cafele.
Aguas|Ape
Agua del grifo filtrada|Apă de la robinet filtrată
Báscula, hervidor, WDT|Cântar, fierbător, WDT
Hervidor de cuello de cisne|Fierbător cu gât de lebădă
Tamper calibrado|Tamper calibrat
Toca el corazón en cualquier café, receta, preparación, cafetería o molino.|Atinge inima la orice cafea, rețetă, preparare, cafenea sau râșniță.
Crear colección|Creează o colecție
Colección no encontrada|Colecția nu a fost găsită
Eliminar colección|Șterge colecția
Lo que hay dentro no se borra.|Ce e înăuntru nu se șterge.
Terminar de editar|Termină editarea
Editar nombre y elementos|Editează numele și elementele
Vacía por ahora|Deocamdată goală
Abre cualquier ficha y, en los tres puntos, elige «Añadir a una colección».|Deschide orice fișă și, la cele trei puncte, alege „Adaugă la o colecție”.
Hay cambios sin subir. Conéctate antes de cerrar sesión.|Sunt modificări neîncărcate. Conectează-te înainte să ieși din cont.
La contraseña no es correcta.|Parola nu e corectă.
No se ha podido eliminar. Vuelve a intentarlo.|Nu s-a putut șterge. Încearcă din nou.
Cerrar sesión|Ieși din cont
Eliminar la cuenta|Șterge contul
Borra para siempre tus cafés, recetas, preparaciones, fotos y lo que hayas compartido. No se puede deshacer.|Șterge definitiv cafelele, rețetele, preparările, pozele și tot ce ai distribuit. Nu se poate anula.
Escribe tu contraseña para confirmar|Scrie-ți parola ca să confirmi
Eliminar mi cuenta|Șterge-mi contul
Quiero eliminarla|Vreau să îl șterg
media|medie
media-fina|medie-fină
media-gruesa|medie-grosieră
gruesa|grosieră
fina|fină
Dial con 31 posiciones|Disc cu 31 de poziții
Dial con 41 posiciones|Disc cu 41 de poziții
Solo filtro. No llega a espresso.|Doar filtru. Nu ajunge la espresso.
la guía de uso de Fellow|ghidul de utilizare Fellow
De espresso a prensa francesa.|De la espresso la presă franceză.
De casa y de dosis única. De espresso a cold brew.|De casă și pentru o singură doză. De la espresso la cold brew.
la guía de Mahlkönig (espresso, filtro y molienda gruesa)|ghidul Mahlkönig (espresso, filtru și măcinare grosieră)
Sin pasos, escala de 35 marcas|Fără trepte, scală cu 35 de gradații
De casa. Sirve para espresso y para filtro.|De casă. Bună pentru espresso și pentru filtru.
las preguntas frecuentes de Mahlkönig|întrebările frecvente Mahlkönig
Sin pasos, distancia entre muelas en micras|Fără trepte, distanța dintre cuțite în microni
De casa, para espresso. Dosifica por peso.|De casă, pentru espresso. Dozează după greutate.
Dos palancas, macro y micro|Două manete, macro și micro
De casa. Ya no se fabrica.|De casă. Nu se mai fabrică.
Para espresso.|Pentru espresso.
Dosifica por peso.|Dozează după greutate.
Se coordina con la máquina.|Se coordonează cu aparatul.
Para espresso, con mucho volumen.|Pentru espresso, la volum mare.
Sucesor del Peak.|Urmașa modelului Peak.
También vale para el K30 Vario y el Twin.|E valabil și pentru K30 Vario și Twin.
La versión baja del EK43.|Versiunea joasă a modelului EK43.
Con muelas de corte turco.|Cu cuțite cu tăietură turcească.
Un EK para todos los métodos.|Un EK pentru toate metodele.
Con escala exterior|Cu scală exterioară
Molino de tienda, para filtro.|Râșniță de magazin, pentru filtru.
La numeración cambia según el año, el dial y la alineación.|Numerotarea se schimbă după an, disc și aliniere.
Clics desde cero, unas 30 µm por clic|Clicuri de la zero, cam 30 µm pe clic
Con Red Clix hay el doble de clics: estas cifras no valen.|Cu Red Clix sunt de două ori mai multe clicuri: cifrele astea nu sunt valabile.
Comandante (espresso y filtro), Honest Coffee Guide (V60) y Barista Life (prensa)|Comandante (espresso și filtru), Honest Coffee Guide (V60) și Barista Life (presă)
Clics desde cero|Clicuri de la zero
Pensado para filtro.|Gândită pentru filtru.
Honest Coffee Guide y Complete Home Barista|Honest Coffee Guide și Complete Home Barista
Vueltas desde cero, unas 23 µm por paso|Ture de la zero, cam 23 µm pe treaptă
Ajuste más fino que el C3, útil para espresso.|Reglaj mai fin decât la C3, util pentru espresso.
Externo, 100 clics por vuelta, 20 µm por clic|Extern, 100 de clicuri pe tură, 20 µm pe clic
El dial tiene 10 números de 10 clics: el número 7 son 70 clics.|Discul are 10 numere a câte 10 clicuri: numărul 7 înseamnă 70 de clicuri.
Externo, 100 clics por vuelta, 8 µm por clic|Extern, 100 de clicuri pe tură, 8 µm pe clic
Muy buena resolución para espresso.|Rezoluție foarte bună pentru espresso.
Superior, 40 clics por vuelta, 12,5 µm por clic|Superior, 40 de clicuri pe tură, 12,5 µm pe clic
Sirve para espresso y filtro.|Bună pentru espresso și filtru.
Interno, 30 clics por vuelta, 25 µm por clic|Intern, 30 de clicuri pe tură, 25 µm pe clic
Pequeño, de viaje.|Mică, de călătorie.
Con pasos de unas 6 µm o sin pasos|Cu trepte de cam 6 µm sau fără trepte
Se vende con muelas I200D o I189D.|Se vinde cu cuțite I200D sau I189D.
una receta de Jack Simpson en BeanScene|o rețetă de Jack Simpson în BeanScene
40 posiciones: 1 a 20 finas, 21 a 40 de filtro|40 de poziții: 1 la 20 fine, 21 la 40 pentru filtru
Sus números no equivalen a los del Encore normal.|Numerele ei nu corespund cu cele de la Encore obișnuit.
el manual de Baratza|manualul Baratza
Dosis única.|O singură doză.
la guía de Niche Coffee|ghidul Niche Coffee
Los números dependen mucho de las muelas y de la calibración.|Numerele depind mult de cuțite și de calibrare.
Complete Home Barista, el margen es amplio|Complete Home Barista, intervalul e larg
Elige un molino para tener una referencia en su escala.|Alege o râșniță ca să ai o referință pe scala ei.
No recomendado|Nerecomandat
Baja presión, hasta ver las primeras gotas.|Presiune mică, până vezi primele picături.
Extracción|Extracție
Flujo continuo y fino.|Curgere continuă și subțire.
Para un poco antes: siguen cayendo gotas.|Oprește puțin mai devreme: mai cad picături.
Vierte en unos 15 segundos y moja todo el café.|Toarnă în cam 15 secunde și udă toată cafeaua.
Remueve|Amestecă
Tres vueltas suaves y pon el émbolo para que no gotee.|Trei ture ușoare, apoi pune pistonul ca să nu picure.
Presiona|Apasă
Despacio, unos 30 segundos. Para al oír el aire.|Încet, cam 30 de secunde. Oprește-te când auzi aerul.
Vierte toda el agua y moja todo el café.|Toarnă toată apa și udă toată cafeaua.
Rompe la costra|Sparge crusta
Remueve la superficie y retira la espuma.|Amestecă la suprafață și ia spuma.
Baja el émbolo y sirve|Coboară pistonul și servește
Solo hasta la superficie, sin apretar el poso.|Doar până la suprafață, fără să presezi zațul.
Moja todo el café y remueve con suavidad.|Udă toată cafeaua și amestecă ușor.
Segundo vertido|A doua turnare
Tercer vertido|A treia turnare
Cuarto vertido|A patra turnare
Quinto vertido|A cincea turnare
Sexto vertido|A șasea turnare
Último vertido|Ultima turnare
Vierte y gira un poco el cono para nivelar.|Toarnă și rotește puțin conul ca să nivelezi.
En círculos, con caudal constante.|În cercuri, cu un jet constant.
Fin de la extracción|Sfârșitul extracției
La cama debe quedar plana.|Stratul trebuie să rămână plat.
El tueste claro es denso y cuesta más extraerlo: agua algo más caliente.|Prăjirea deschisă e densă și se extrage mai greu: apă ceva mai caldă.
El tueste oscuro se extrae enseguida: agua más fría y molienda más gruesa para evitar amargor.|Prăjirea închisă se extrage repede: apă mai rece și măcinare mai grosieră, ca să eviți amăreala.
Los naturales sueltan más finos y son muy solubles: un grado menos y un punto más grueso.|Cafelele naturale lasă mai multe particule fine și sunt foarte solubile: un grad mai puțin și puțin mai grosier.
Reposo|Odihnă
Conviene esperar o alargar la preinfusión.|E bine să aștepți sau să prelungești preinfuzia.
Alargo el bloom.|Prelungesc bloom-ul.
Un poco más fino para recuperar intensidad.|Puțin mai fin, ca să recuperezi intensitate.
Para ganar claridad: más agua por gramo, menos vertidos y molienda algo más gruesa.|Pentru mai multă claritate: mai multă apă pe gram, mai puține turnări și măcinare puțin mai grosieră.
Para ganar dulzor busco una extracción un poco más alta.|Pentru mai multă dulceață caut o extracție puțin mai mare.
Para ganar cuerpo: menos agua por gramo, más fino y más vertidos.|Pentru mai mult corp: mai puțină apă pe gram, mai fin și mai multe turnări.
Tus gustos|Gusturile tale
Distribuye con WDT, nivela y prensa recto con presión constante.|Distribuie cu WDT, nivelează și presează drept, cu presiune constantă.
Ajuste elegido por ti.|Reglaj ales de tine.
Punto de partida|Punct de plecare
Completa la ficha del café (tueste, proceso y altitud) y será más precisa.|Completează fișa cafelei (prăjire, procesare și altitudine) și va fi mai precisă.
Taza equilibrada, con acidez y dulzor a la par.|Ceașcă echilibrată, cu aciditate și dulceață în egală măsură.
Taza limpia, con sabores bien separados.|Ceașcă curată, cu arome bine separate.
Taza redonda, con dulzor largo.|Ceașcă rotundă, cu dulceață lungă.
Taza con más textura e intensidad.|Ceașcă cu mai multă textură și intensitate.
Ajuste a partir de tu versión anterior.|Ajustare pornind de la versiunea ta anterioară.
Un punto más fino que la última vez|Puțin mai fin decât data trecută
Un punto más grueso que la última vez|Puțin mai grosier decât data trecută
No toques nada.|Nu schimba nimic.
La taza está donde la querías.|Ceașca e exact cum o voiai.
Cuando una receta funciona, repetirla igual es la mejor forma de saber que no fue casualidad.|Când o rețetă merge, s-o repeți la fel e cel mai bun mod de a ști că nu a fost noroc.
Todos los parámetros.|Toți parametrii.
El mismo resultado si mantienes agua, dosis y molienda.|Același rezultat dacă păstrezi apa, doza și măcinarea.
Muele un poco más fino|Macină puțin mai fin
Con partículas más pequeñas el agua encuentra más superficie y tarda más en pasar. Se disuelven más azúcares, que equilibran la acidez.|Cu particule mai mici, apa găsește mai multă suprafață și trece mai încet. Se dizolvă mai multe zaharuri, care echilibrează aciditatea.
Muele un poco más grueso|Macină puțin mai grosier
Con partículas más grandes el agua pasa antes y arrastra menos compuestos amargos y secantes, que son los últimos en salir.|Cu particule mai mari, apa trece mai repede și ia cu ea mai puțini compuși amari și astringenți, care ies ultimii.
Sube la temperatura|Crește temperatura
El agua más caliente disuelve antes los azúcares. Sube la extracción sin cambiar el flujo.|Apa mai caldă dizolvă mai repede zaharurile. Crește extracția fără să schimbe curgerea.
Baja la temperatura|Scade temperatura
El agua más fría extrae menos amargor y suaviza el final sin cambiar el flujo.|Apa mai rece extrage mai puțină amăreală și îndulcește finalul fără să schimbe curgerea.
Deja correr algo más el espresso|Lasă espressoul să curgă puțin mai mult
El tiempo ya es correcto. Más agua por el mismo café extrae más dulzor y baja la concentración de ácidos.|Timpul e deja corect. Mai multă apă prin aceeași cafea extrage mai multă dulceață și scade concentrația de acizi.
Alarga la infusión|Prelungește infuzia
En inmersión el tiempo manda: medio minuto más termina de sacar los azúcares.|La imersie, timpul decide: încă o jumătate de minut scoate și restul zaharurilor.
Corta antes el espresso|Oprește espressoul mai devreme
Lo último en salir es lo más amargo. Si cortas antes, se queda en la máquina.|Ce iese la final e cel mai amar. Dacă oprești mai devreme, rămâne în aparat.
Acorta la infusión|Scurtează infuzia
En inmersión el tiempo manda: medio minuto menos deja fuera parte del amargor.|La imersie, timpul decide: cu o jumătate de minut mai puțin, o parte din amăreală rămâne afară.
Reduce el rendimiento|Redu cantitatea din ceașcă
Usa menos agua|Folosește mai puțină apă
El sabor está bien pero diluido. Mantener la dosis y bajar el agua concentra la taza sin cambiar la molienda.|Gustul e bun, dar diluat. Dacă păstrezi doza și scazi apa, ceașca se concentrează fără să schimbi măcinarea.
Aumenta el rendimiento|Crește cantitatea din ceașcă
Usa más agua|Folosește mai multă apă
La concentración es alta. Con más agua para la misma dosis los sabores se abren.|Concentrația e mare. Cu mai multă apă la aceeași doză, aromele se deschid.
Cuida la preparación del puck|Ai grijă la pregătirea puck-ului
Deshaz los grumos con WDT hasta el fondo, nivela y prensa recto. Añade un papel inferior si lo tienes.|Desfă cocoloașele cu WDT până la fund, nivelează și presează drept. Adaugă o hârtie dedesubt, dacă ai.
Ácido y amargo a la vez suele ser canalización: el agua se cuela por un punto, que se quema, y deja el resto sin extraer.|Acru și amar în același timp înseamnă de obicei canalizare: apa trece printr-un punct, care se arde, și lasă restul neextras.
Haz un vertido menos|Fă o turnare mai puțin
Cada vertido remueve la cama y arrastra finos que obstruyen el filtro. Con menos agitación la extracción es más uniforme y la taza, más limpia.|Fiecare turnare răscolește stratul și mută particule fine care înfundă filtrul. Cu mai puțină agitare, extracția e mai uniformă, iar ceașca, mai curată.
Haz un vertido más|Fă o turnare în plus
Repartir el agua alarga el contacto y saca más dulzor.|Dacă împarți apa, contactul durează mai mult și iese mai multă dulceață.
Hay señales de falta y de exceso de extracción a la vez. Suele ser una extracción desigual.|Sunt semne și de extracție prea mică, și de extracție prea mare. De obicei e o extracție neuniformă.
El agua ha pasado demasiado deprisa y el café se ha quedado corto de extracción.|Apa a trecut prea repede și cafeaua a rămas subextrasă.
La acidez sale primero y el dulzor después. La extracción se ha quedado corta.|Aciditatea iese prima, iar dulceața după. Extracția a rămas scurtă.
El agua ha tardado demasiado y ha arrastrado compuestos amargos.|Apei i-a luat prea mult și a adus compuși amari.
Se ha extraído de más: aparecen los compuestos amargos y secantes del final.|S-a extras prea mult: apar compușii amari și astringenți de la final.
Demasiados finos o demasiada agitación mezclan los sabores.|Prea multe particule fine sau prea multă agitare amestecă aromele.
La extracción parece correcta, pero hay poca concentración.|Extracția pare corectă, dar concentrația e mică.
La extracción parece correcta, pero hay demasiada concentración.|Extracția pare corectă, dar concentrația e prea mare.
Necesito una pista más.|Mai am nevoie de un indiciu.
Con la valoración sola no sé hacia dónde ir.|Doar din notă nu știu încotro să merg.
Marca lo que has notado, por ejemplo acidez, amargor o falta de cuerpo, y te propongo un cambio concreto.|Marchează ce ai observat, de exemplu aciditate, amăreală sau lipsă de corp, și îți propun o schimbare concretă.
Has probado los cambios más claros.|Ai încercat schimbările cele mai clare.
Las variaciones evidentes ya han empeorado la taza. Vuelve a la versión mejor valorada y prueba otra agua, otro filtro u otro objetivo de sabor.|Variațiile evidente au stricat deja ceașca. Întoarce-te la versiunea cu nota cea mai bună și încearcă altă apă, alt filtru sau alt obiectiv de gust.
Más dulzor y una acidez mejor integrada.|Mai multă dulceață și o aciditate mai bine integrată.
Un final más limpio, con menos amargor.|Un final mai curat, cu mai puțină amăreală.
Más cuerpo e intensidad.|Mai mult corp și intensitate.
Una taza más ligera y abierta.|O ceașcă mai ușoară și mai deschisă.
Sabores más limpios y definidos.|Arome mai curate și mai definite.
30.204 $|30.204 $
Es lo que se pagó por un kilo del café en verde más caro de la historia: un Geisha lavado de Hacienda La Esmeralda, en Panamá, en 2025.|Atât s-a plătit pentru un kilogram din cea mai scumpă cafea verde din istorie: un Geisha spălat de la Hacienda La Esmeralda, din Panama, în 2025.
2.000 cerezas|2.000 de cireșe
Es lo que da un cafeto en todo un año. Con ellas sale menos de medio kilo de café tostado.|Atât dă un arbore de cafea într-un an întreg. Din ele iese mai puțin de jumătate de kilogram de cafea prăjită.
98,7 % agua|98,7 % apă
Eso es una taza de filtro bien hecha. Todo el sabor cabe en el 1,3 % que queda.|Asta e o ceașcă de filtru bine făcută. Tot gustul încape în cei 1,3 % care rămân.
Papel secante|Sugativă
El primer filtro de café salió del cuaderno del hijo de Melitta Bentz. Lo registró en Alemania en 1908.|Primul filtru de cafea a ieșit din caietul fiului Melittei Bentz. Ea l-a înregistrat în Germania în 1908.
Oficina Alemana de Patentes|Oficiul German de Brevete
80 puntos|80 de puncte
Es la nota mínima, sobre 100, para que un café se considere de especialidad.|E nota minimă, din 100, pentru ca o cafea să fie considerată de specialitate.
124 especies|124 de specii
De café hay muchas más que arábica y robusta. Y el 60 % de las silvestres está en peligro.|Există mult mai multe cafele decât arabica și robusta. Iar 60 % dintre cele sălbatice sunt în pericol.
Una gota de agua|O picătură de apă
Humedecer un poco el grano antes de molerlo reduce la electricidad estática. En espresso puede sacar más sabor.|Dacă umezești puțin boabele înainte de măcinare, scade electricitatea statică. La espresso poate scoate mai mult gust.
Estudio en iScience, 2024|Studiu în iScience, 2024
No tiene que ver con Japón. El nombre viene de Gesha, una zona de bosque del suroeste de Etiopía.|Nu are legătură cu Japonia. Numele vine de la Gesha, o zonă de pădure din sud-vestul Etiopiei.
Al congelador|La congelator
El grano frío se rompe en trozos más pequeños e iguales. Por eso hay baristas que muelen café congelado.|Boaba rece se sparge în bucăți mai mici și mai egale. De asta unii barista macină cafea congelată.
Es una fruta|E un fruct
El grano de café no es un grano, es la semilla de una cereza. Normalmente hay dos en cada una.|Boaba de cafea nu e o boabă, e sămânța unei cireșe. De obicei sunt două în fiecare.
Hijo de robusta|Urmaș al robustei
El arábica nació hace más de 350.000 años, al cruzarse solos el robusta y otra especie, Coffea eugenioides.|Arabica s-a născut acum peste 350.000 de ani, când robusta și o altă specie, Coffea eugenioides, s-au încrucișat singure.
3 de mayo de 2015|3 mai 2015
Ese día se tomó el primer espresso en el espacio. Lo preparó la astronauta italiana Samantha Cristoforetti.|Atunci s-a băut primul espresso în spațiu. L-a preparat astronauta italiană Samantha Cristoforetti.
La mitad|Jumătate
Es la cafeína que tiene, más o menos, el Laurina: una mutación natural del Bourbon de la isla de Reunión.|Cam atâta cofeină are Laurina: o mutație naturală a soiului Bourbon din insula Réunion.
Caracolillo|Peaberry
Cerca de un 5 % de las cerezas trae un solo grano, redondo, en lugar de dos.|Cam 5 % dintre cireșe au o singură boabă, rotundă, în loc de două.
18.004 $ el kilo|18.004 $ kilogramul
Fue el café más caro de la subasta Best of Panama de 2026: un Geisha lavado de la familia Lamastus.|A fost cea mai scumpă cafea la licitația Best of Panama din 2026: un Geisha spălat al familiei Lamastus.
De 200 a 1.000|De la 200 la 1.000
El grano verde tiene unos 200 compuestos aromáticos. Al tostarlo pasa de los 1.000.|Boaba verde are cam 200 de compuși aromatici. Prin prăjire trece de 1.000.
Estudio en PubMed Central|Studiu în PubMed Central
12 kilos|12 kilograme
Es más o menos el café que gasta cada finlandés al año. Es el país donde más se bebe por persona.|Cam atâta cafea consumă fiecare finlandez pe an. E țara unde se bea cel mai mult de persoană.
Yahoo, con datos de la ICO|Yahoo, cu date de la ICO
Un solo árbol|Un singur arbore
Todo el SL28, el famoso café de Kenia, viene de una única planta elegida en 1935.|Tot SL28, faimoasa cafea din Kenya, vine dintr-o singură plantă aleasă în 1935.
Es la mujer que dio nombre al café de especialidad. Usó la expresión por primera vez en 1974.|E femeia care a dat numele cafelei de specialitate. A folosit expresia pentru prima dată în 1974.
3 años|3 ani
Es lo que tarda un cafeto en dar sus primeras cerezas. A pleno ritmo no llega hasta los cinco.|Atât îi ia unui arbore de cafea să dea primele cireșe. La ritm complet ajunge abia la cinci.
Universidad de California|Universitatea din California
Dado por perdido|Crezută pierdută
El café stenophylla reapareció en Sierra Leona en 2018. Sabe parecido al arábica y aguanta más calor.|Cafeaua stenophylla a reapărut în Sierra Leone în 2018. Are gust asemănător cu arabica și rezistă la mai multă căldură.
El nombre junta a sus padres: Pacas y Maragogype. Se creó en El Salvador y salió en 1958.|Numele îi unește părinții: Pacas și Maragogype. A fost creat în El Salvador și lansat în 1958.
1 de cada 3|1 din 3
Cerca de un tercio de todo el café del mundo sale de Brasil.|Cam o treime din toată cafeaua lumii vine din Brazilia.
Moca|Mocha
Antes que una bebida con chocolate fue un puerto de Yemen, desde el que el café salió al mundo.|Înainte să fie o băutură cu ciocolată, a fost un port din Yemen, de unde cafeaua a pornit în lume.
De 18 a 22 %|De la 18 la 22 %
Es la parte del café molido que conviene disolver. Por debajo suele quedar flojo; por encima, amargo.|E partea din cafeaua măcinată care e bine să se dizolve. Sub ea iese de obicei slabă; peste ea, amară.
En 2018 fue la primera mujer en ganar el Campeonato Mundial de Baristas. El primero fue en el año 2000.|În 2018 a fost prima femeie care a câștigat Campionatul Mondial de Barista. Primul a avut loc în anul 2000.
Para no dormir|Ca să nu adormi
En el siglo XV, los sufíes de Yemen ya bebían café para aguantar despiertos sus rezos de noche.|În secolul al XV-lea, sufiții din Yemen beau deja cafea ca să stea treji la rugăciunile de noapte.
Defensa propia|Autoapărare
La planta fabrica cafeína para protegerse de las plagas. Las variedades con poca sufren más.|Planta produce cofeină ca să se apere de dăunători. Soiurile cu puțină suferă mai mult.
El gran mercado de seguros de Londres empezó siendo una cafetería, en el siglo XVII.|Marea piață de asigurări din Londra a început ca o cafenea, în secolul al XVII-lea.
Bosque etíope|Pădure etiopiană
El arábica todavía crece silvestre en los bosques altos de Etiopía, su casa.|Arabica încă mai crește sălbatic în pădurile înalte din Etiopia, casa ei.
4 a 1|4 la 1
Hacen falta unos cuatro kilos de cerezas para sacar uno de café en verde.|E nevoie de cam patru kilograme de cireșe ca să iasă unul de cafea verde.
44 cromosomas|44 de cromozomi
El arábica tiene el doble que el robusta, porque conserva los de sus dos padres.|Arabica are de două ori mai mulți decât robusta, pentru că îi păstrează pe ai ambilor părinți.
Es un Bourbon que se quedó bajito. Una mutación natural encontrada en Brasil.|E un Bourbon care a rămas scund. O mutație naturală găsită în Brazilia.
Ese año se presentó la AeroPress en una feria de Seattle. La inventó el ingeniero Alan Adler.|În acel an, AeroPress a fost prezentat la un târg din Seattle. L-a inventat inginerul Alan Adler.
La diseñó un químico alemán, Peter Schlumbohm, y la patentó en 1941.|A proiectat-o un chimist german, Peter Schlumbohm, și a brevetat-o în 1941.
Tu racha|Seria ta
día de racha|zi de serie
días de racha|zile de serie
día seguido|zi la rând
días seguidos|zile la rând
SEGUIR|CONTINUĂ
Todavía no|Încă nu
Usuario|Utilizator
Sobre ti|Despre tine
Filtro por la mañana, cortado por la tarde|Filtru dimineața, cortado după-amiaza
Así te encuentran tus amigos. Tu correo no se enseña nunca.|Așa te găsesc prietenii. E-mailul tău nu se arată niciodată.
Mi perfil|Profilul meu
Elige tu usuario|Alege-ți numele de utilizator
Ese usuario ya está cogido.|Numele de utilizator e deja luat.
Entre 3 y 20 letras, números, puntos o guiones bajos.|Între 3 și 20 de litere, cifre, puncte sau liniuțe de subliniere.
Falta tu nombre.|Lipsește numele tău.
No se ha encontrado a esa persona.|Persoana nu a fost găsită.
Ese código no es correcto.|Codul nu e corect.
Ese código ya se ha usado en otras cuentas.|Codul a fost deja folosit pe alte conturi.
Has llegado al tope de hoy. Prueba mañana.|Ai atins limita de azi. Încearcă mâine.
Primero elige tu usuario.|Alege-ți întâi numele de utilizator.
Escribe algo o añade una foto.|Scrie ceva sau adaugă o poză.
Esa publicación ya no está.|Postarea nu mai există.
No ha salido bien. Vuelve a intentarlo.|Nu a mers. Încearcă din nou.
Apunto mis cafés y mis recetas en Saturday Cafe. Entra con mi enlace:|Îmi notez cafelele și rețetele în Saturday Cafe. Intră cu linkul meu:
Enlace copiado|Link copiat
Solicitud enviada|Cerere trimisă
Di algo, si quieres|Spune ceva, dacă vrei
¿Qué quieres contar?|Ce vrei să povestești?
Lo ven|Văd postarea
Amigos|Prieteni
COMPARTIR|DISTRIBUIE
Compartir|Distribuie
Compartido|Distribuit
Compartir receta|Distribuie rețeta
Guardada en tus recetas|Salvată în rețetele tale
GUARDAR EN MIS RECETAS|SALVEAZĂ ÎN REȚETELE MELE
Guardar receta|Salvează rețeta
Publicación|Postare
Eliminar publicación|Șterge postarea
Está bien, dejarla|E în regulă, las-o
Revisada|Verificată
Denunciar|Raportează
Gracias. Ya no la verás.|Mulțumim. Nu o vei mai vedea.
No veréis nada el uno del otro.|Nu veți mai vedea nimic unul de la altul.
Bloquear|Blochează
Bloqueado|Blocat
Bloqueados|Blocați
Desbloquear|Deblochează
solo amigos|doar prieteni
Revisa la conexión.|Verifică conexiunea.
Tus amigos aún no han compartido nada|Prietenii tăi încă nu au distribuit nimic
Todavía no hay nada|Încă nu e nimic
Ver mi perfil|Vezi-mi profilul
Para compartir y que te encuentren|Ca să distribui și să fii găsit
Nombre o usuario|Nume sau utilizator
Buscar personas|Caută oameni
Enviada|Trimisă
Aceptar|Acceptă
ACEPTAR|ACCEPTĂ
Nadie con ese nombre.|Nimeni cu numele ăsta.
Tus amigos|Prietenii tăi
Busca a alguien o mándale tu enlace.|Caută pe cineva sau trimite-i linkul tău.
INVITAR|INVITĂ
Invitar|Invită
Solicitudes enviadas|Cereri trimise
Este perfil no está|Profilul nu e aici
Puede que ya no exista.|Poate nu mai există.
No hay conexión|Nu există conexiune
Prueba en un momento.|Încearcă peste puțin timp.
Editar mi perfil|Editează-mi profilul
recetas|rețete
receta|rețetă
amigo|prieten
Tú|Tu
amigos|prieteni
Todavía no ha compartido nada.|Încă nu a distribuit nimic.
Código|Cod
USAR CÓDIGO|FOLOSEȘTE CODUL
Tengo un código|Am un cod
Para quien lleva la app|Pentru cine conduce aplicația
La IA es tuya para siempre|IA e a ta pentru totdeauna
La IA es tuya|IA e a ta
Para siempre, sin límite de tiempo.|Pentru totdeauna, fără limită de timp.
Para siempre|Pentru totdeauna
Un año de IA|Un an de IA
Invita a cinco,|Invită cinci,
un año de IA|un an de IA
Con diez, para siempre. La IA crea y corrige tus recetas y contesta tus dudas.|Cu zece, pentru totdeauna. IA îți creează și corectează rețetele și îți răspunde la întrebări.
de 10. Conseguido.|din 10. Reușit.
Hay 1 amigo que aún no ha apuntado su primer café.|1 prieten încă nu și-a notat prima cafea.
MANDAR MI ENLACE|TRIMITE LINKUL MEU
Cuenta cuando tu amigo crea su cuenta con tu enlace y apunta su primer café.|Contează când prietenul tău își face cont cu linkul tău și își notează prima cafea.
Denuncias|Raportări
Todo en orden|Totul e în regulă
Nadie ha denunciado nada.|Nimeni nu a raportat nimic.
Publicaciones que alguien ha señalado|Postări pe care le-a semnalat cineva
Se gana invitando|Se câștigă cu invitații
Con 5 amigos la tienes un año. Con 10, para siempre.|Cu 5 prieteni o ai un an. Cu 10, pentru totdeauna.
Tu acceso a la IA ha terminado.|Accesul tău la IA s-a încheiat.
Con 5 amigos, un año de IA|Cu 5 prieteni, un an de IA
Receta compartida por otra persona.|Rețetă distribuită de altă persoană.
`;
export const words = Object.fromEntries(T.trim().split('\n').map(l => l.split('|')));
export const rules = [
  [/^1 café$/, '1 cafea'],
  [/^(.+): 1 café$/, '$1: 1 cafea'],
  [/^1 dato de la etiqueta\. Revísalos\.$/, '1 detaliu de pe etichetă. Verifică-l.'],
  [/^Amigos, 1 solicitud$/, 'Prieteni, 1 cerere'],
  [/^1 clics?$/, '1 clic'],
  [/^(.+): foto$/, '$1: poză'],
  [/^Ver todos \((\d+)\)$/, 'Vezi toate ($1)'],
  [/^Solicitudes enviadas \((\d+)\)$/, 'Cereri trimise ($1)'],
  [/^Bloqueados \((\d+)\)$/, 'Blocați ($1)'],
  [/^Ver (\d+) más de ti$/, 'Vezi încă $1 de la tine'],
  [/^Ver (\d+) más de (.+)$/, 'Vezi încă $1 de la $2'],
  [/^Receta: (.+)$/, 'Rețetă: $1'],
  [/^(\d+) de (\d+)$/, '$1 din $2'],
  [/^(\d+) usos$/, '$1~ utilizări'],
  [/^Hola, (.+), ¿qué te preparas hoy\?$/, 'Bună, $1, ce cafea îți faci azi?'],
  [/^Menos (.+)$/, 'Mai puțin: $1'],
  [/^Más (.+)$/, 'Mai mult: $1'],
  [/^Mejor café: (.+)$/, 'Cea mai bună cafea: $1'],
  [/^Mejor receta: (.+)$/, 'Cea mai bună rețetă: $1'],
  [/^Quitar (.+)$/, 'Scoate $1'],
  [/^([\d.,]+) de 5$/, '$1 din 5'],
  [/^(.+): otro$/, '$1: altul'],
  [/^Versión (\d+)$/, 'Versiunea $1'],
  [/^Versión (\d+): (.+)$/, 'Versiunea $1: $2'],
  [/^Abrir versión (\d+)$/, 'Deschide versiunea $1'],
  [/^(v\d+), la mejor$/, '$1, cea mai bună'],
  [/^Versión (\d+) guardada\. La original sigue ahí\.$/, 'Versiunea $1 e salvată. Originalul e tot acolo.'],
  [/^Guardada como versión (\d+)$/, 'Salvată ca versiunea $1'],
  [/^1 café en 1 día\.$/, '1 cafea într-o zi.'],
  [/^(\d+) cafés en 1 día\.$/, '$1~ cafele într-o zi.'],
  [/^(\d+) cafés en (\d+) días\.$/, '$1~ cafele în $2~ zile.'],
  [/^1 café en (\d+) días\.$/, '1 cafea în $1~ zile.'],
  [/^(\d+) (?:café|cafés)$/, '$1~ cafele'],
  [/^1 café probado$/, '1 cafea gustată'],
  [/^(\d+) cafés probados$/, '$1~ cafele gustate'],
  [/^(.+): nada apuntado$/, '$1: nimic notat'],
  [/^(.+): sin café$/, '$1: fără cafea'],
  [/^(.+): (\d+) cafés?$/, '$1: $2~ cafele'],
  [/^1 elemento$/, '1 element'],
  [/^(\d+) elementos$/, '$1~ elemente'],
  [/^1 colección$/, '1 colecție'],
  [/^(\d+) colecciones$/, '$1~ colecții'],
  [/^1 cafetería$/, '1 cafenea'],
  [/^(\d+) cafeterías$/, '$1~ cafenele'],
  [/^(\d+) datos? de la etiqueta\. Revísalos\.$/, '$1~ date de pe etichetă. Verifică-le.'],
  [/^Filtros, (\d+) activos$/, 'Filtre, $1 active'],
  [/^Fragancia: (.+)$/, 'Aromă: $1'],
  [/^Predomina: (.+)$/, 'Predomină: $1'],
  [/^Paquete de (.+)$/, 'Pungă de $1'],
  [/^Se eliminará la ficha de (.+)\. Tus recetas y preparaciones se conservan\.$/, 'Se va șterge fișa $1. Rețetele și preparările tale se păstrează.'],
  [/^Se eliminará (.+) de tu diario\.$/, '$1 se va șterge din jurnalul tău.'],
  [/^¿Eliminar (\d+) recetas\?$/, 'Ștergi $1~ rețete?'],
  [/^(\d+) recetas eliminadas$/, '$1~ rețete șterse'],
  [/^ELIMINAR (\d+)$/, 'ȘTERGE $1'],
  [/^Guardado en (.+)$/, 'Salvat în $1'],
  [/^(.+) \(copia\)$/, '$1 (copie)'],
  [/^(.+) para (cortado|flat white|cappuccino|latte|ristretto|lungo|americano)$/, '$1 pentru $2'],
  [/^(.+) \(copia\) (v\d+)$/, '$1 (copie) $2'],
  [/^Cambio respecto a la versión anterior\. (.+?): de (.+) a (.+)\.$/, 'Schimbare față de versiunea anterioară. $1: de la $2 la $3.'],
  [/^Cambio respecto a la versión anterior\. (.+?): (.+)\.$/, 'Schimbare față de versiunea anterioară. $1: $2.'],
  [/^Agua vertida: (.+)$/, 'Apă turnată: $1'],
  [/^([\d.,]+) g en (\d\d:\d\d)$/, '$1 g la $2'],
  [/^El agua acumulada tiene que subir en cada vertido: revisa (.+)$/, 'Apa totală trebuie să crească la fiecare turnare: verifică $1'],
  [/^Los vertidos suman (.+) g y la receta pide (.+) g$/, 'Turnările însumează $1 g, iar rețeta cere $2 g'],
  [/^(.+), de ([\d.,]+) a ([\d.,]+)$/, '$1, de la $2 la $3'],
  [/^, de$/, ', de la'],
  [/^([\d.,]+) a ([\d.,]+) ?(clics|vueltas)$/, '$1 la $2 $3'],
  [/^([\d.,]+) (?:clics|clic)$/, '$1~ clicuri'],
  [/^([\d.,]+) vueltas$/, '$1~ ture'],
  [/^([\d.,]+(?: clics| vueltas)?) a ([\d.,]+(?: clics| vueltas)?)$/, '$1 la $2'],
  [/^Molienda: (.+)$/, 'Măcinare: $1'],
  [/^Molienda (media|media-fina|media-gruesa|gruesa|fina)$/, 'Măcinare $1'],
  [/^Yo cambiaría (.+)$/, 'Aș schimba $1'],
  [/^Tiempo ([\d:]+)$/, 'Timp $1'],
  [/^de ([\d:]+)$/, 'din $1'],
  [/^en ([\d:]+)$/, 'în $1'],
  [/^Vierte hasta (.+) g$/, 'Toarnă până la $1 g'],
  [/^Corta en (.+) g$/, 'Oprește la $1 g'],
  [/^Vertido (\d+)$/, 'Turnarea $1'],
  [/^Después: hasta (.+) g$/, 'Apoi: până la $1 g'],
  [/^hasta (.+) g$/, 'până la $1 g'],
  [/^Después$/, 'Apoi'],
  [/^Primero$/, 'Întâi'],
  [/^(.+), ([\d.,]+ g)$/, '$1, $2'],
  [/^Segundos de (.+)$/, 'Secunde pentru $1'],
  [/^Gramos de (.+)$/, 'Grame pentru $1'],
  [/^corrección de (.+)$/, 'corecție pentru $1'],
  [/^Valoraciones de (.+) a (.+) en tus últimas (\d+) preparaciones$/, 'Note de la $1 la $2 în ultimele tale $3~ preparări'],
  [/^Ciudad de (.+)$/, 'Oraș din $1'],
  [/^Todo (.+)$/, 'Tot orașul $1'],
  [/^Buscar «(.+)» en la ciudad$/, 'Caută „$1” în oraș'],
  [/^Paso (\d+)$/, 'Pasul $1'],
  [/^Son estimaciones, según (.+)\. Dos molinos iguales pueden estar calibrados distinto\.$/, 'Sunt estimări, după $1. Două râșnițe identice pot fi calibrate diferit.'],
  [/^Son estimaciones, según$/, 'Sunt estimări, după'],
  [/^\. Dos molinos iguales pueden estar calibrados distinto\.$/, '. Două râșnițe identice pot fi calibrate diferit.'],
  [/^Es el ajuste de tu mejor preparación de este café con este molino \((.+)\)\.$/, 'E reglajul de la cea mai bună preparare a ta cu cafeaua și râșnița asta ($1).'],
  [/^Es el ajuste de tu mejor (.+) con este molino \((.+)\)\.$/, 'E reglajul de la cea mai bună preparare a ta ($1) cu râșnița asta ($2).'],
  [/^El (.+) no muele lo bastante fino para espresso\.$/, '$1 nu macină destul de fin pentru espresso.'],
  [/^No hay datos fiables del (.+) para (.+)\. Busca una molienda (.+), anota tu número y desde ahí la app ajustará en tu escala\.$/, 'Nu există date de încredere la $1 pentru $2. Caută o măcinare $3, notează-ți numărul și de acolo aplicația va ajusta pe scala ta.'],
  [/^Estimación: el punto publicado es (.+?), según (.+)\. Tu molino puede estar calibrado distinto\.$/, 'Estimare: punctul publicat este $1, după $2. Râșnița ta poate fi calibrată diferit.'],
  [/^Estimación: el margen publicado va de (.+?) a (.+?), según (.+)\. Tu molino puede estar calibrado distinto\.$/, 'Estimare: intervalul publicat este de la $1 la $2, după $3. Râșnița ta poate fi calibrată diferit.'],
  [/^En un (.+) bajo la temperatura para que la fermentación no tape el resto\.$/, 'La procesarea asta ($1) scad temperatura, ca fermentația să nu acopere restul.'],
  [/^A (\d+) m el grano es más denso\. Un grado más ayuda a sacar dulzor\.$/, 'La $1 m boaba e mai densă. Un grad în plus ajută să iasă dulceața.'],
  [/^Lleva (\d+) días tostado y aún tiene mucho gas\.$/, 'E prăjită de $1~ zile și încă are mult gaz.'],
  [/^Lleva (\d+) días tostado\.$/, 'E prăjită de $1~ zile.'],
  [/^Me acerco a la media de tus (\d+) preparaciones con 4 o más estrellas\.$/, 'Mă apropii de media celor $1~ preparări ale tale cu 4 stele sau mai mult.'],
  [/^Receta equilibrada para (.+)\.$/, 'Rețetă echilibrată pentru $1.'],
  [/^La versión anterior te gustó más, así que parto de ella \((v\d+)\)\.$/, 'Versiunea anterioară ți-a plăcut mai mult, așa că pornesc de la ea ($1).'],
  [/^Apunta el café de hoy y serán (\d+)\.$/, 'Notează cafeaua de azi și vor fi $1.'],
  [/^Tu mejor racha: (.+)$/, 'Cea mai bună serie a ta: $1'],
  [/^(.+) te invita a Saturday Cafe\.$/, '$1 te invită în Saturday Cafe.'],
  [/^1 amigo$/, '1 prieten'],
  [/^(\d+) amigos$/, '$1~ prieteni'],
  [/^(\d+) de 10 amigos$/, '$1 din 10 prieteni'],
  [/^Te faltan (\d+) para un año$/, 'Mai ai nevoie de $1 pentru un an'],
  [/^Te faltan (\d+) para tenerla siempre$/, 'Mai ai nevoie de $1 ca să o ai mereu'],
  [/^Activa hasta el$/, 'Activă până pe'],
  [/^Hay (\d+) amigos que aún no han apuntado su primer café\.$/, '$1~ prieteni încă nu și-au notat prima cafea.'],
  [/^Amigos, (\d+) solicitud(?:es)?$/, 'Prieteni, $1~ cereri'],
  [/^1 denuncia$/, '1 raportare'],
  [/^(\d+) denuncias$/, '$1~ raportări'],
  [/^Comentar, (\d+)$/, 'Comentează, $1'],
  [/^Ver los (\d+) comentarios$/, 'Vezi toate cele $1~ comentarii'],
  [/^1 persona en común$/, '1 persoană în comun'],
  [/^(\d+) personas en común$/, '$1~ persoane în comun'],
  [/^(\d+) cuentas nuevas$/, '$1~ conturi noi'],
  [/^(\d+) hoy$/, '$1 azi'],
  [/^Mirar 1 denuncia$/, 'Verifică 1 raportare'],
  [/^Mirar (\d+) denuncias$/, 'Verifică $1~ raportări'],
  [/^Parece (.+)\. Todavía no hay recetas para eso\.$/, 'Pare $1. Încă nu sunt rețete pentru asta.'],
  [/^¡Nuevo récord: (\d+)!$/, 'Record nou: $1!'],
  [/^Has hecho (\d+)\. Tu récord, (\d+)\.$/, 'Ai făcut $1. Recordul tău: $2.'],
  [/^Récord: (\d+)$/, 'Record: $1'],
  [/^Puntos: (\d+)$/, 'Puncte: $1'],
  [/^Aciertos: (\d+)$/, 'Corecte: $1'],
  [/^(\d+) de 10$/, '$1 din 10'],
  [/^Hoy toca: (.+)$/, 'Jocul de azi: $1'],
  [/^Hoy: (.+)$/, 'Azi: $1'],
  [/^Ahora sale: (.+)$/, 'Acum apare: $1'],
  [/^(\d+) puntos$/, '$1~ puncte'],
  [/^Intentos: (\d+)$/, 'Încercări: $1'],
  [/^Palabras: (\d+)$/, 'Cuvinte: $1'],
  [/^(\d+) mensajes nuevos$/, '$1~ mesaje noi'],
  [/^(\d+) mensajes anónimos$/, '$1~ mesaje anonime'],
  [/^Feedback: (\d+) sin leer$/, 'Feedback: $1 necitite'],
  [/^(\d+)\.º de (\d+)$/, '$1 din $2'],
  [/^1 voto$/, '1 vot'],
  [/^(\d+) votos$/, '$1~ voturi'],
  [/^¿Quitar la nota de (.+)\?$/, 'Scoți nota de la $1?'],
  [/^(\d+) personas ya están$/, '$1~ persoane participă deja'],
  [/^Queda 1 día$/, 'Încă 1 zi'],
  [/^Quedan (\d+) días$/, 'Încă $1~ zile'],
  [/^Quedan? (\d+) (h|min)$/, 'Încă $1 $2'],
  [/^El próximo: (.+)$/, 'Următoarea: $1'],
  [/^Próximo: (.+)$/, 'Următoarea: $1'],
  [/^Tu foto · (.+)$/, 'Poza ta · $1'],
  [/^(\d): (.+)$/, '$1: $2'],
  [/^Seguir a (.+)$/, 'Urmărește pe $1'],
  [/^Dejar de seguir a (.+)$/, 'Nu mai urmări pe $1'],
  [/^Sigues a (.+)$/, 'Urmărești pe $1'],
  [/^1 solicitud de amistad$/, '1 cerere de prietenie'],
  [/^(\d+) solicitudes de amistad$/, '$1~ cereri de prietenie'],
  [/^Foto de hoy de (.+)$/, 'Poza de azi de la $1'],
  [/^Ver a (.+)$/, 'Vezi pe $1'],
  [/^Opciones del comentario de (.+)$/, 'Opțiuni pentru comentariul de la $1'],
  [/^Me gusta, (\d+)$/, 'Îmi place, $1'],
  [/^¿Bloquear a (.+)\?$/, 'Blochezi pe $1?'],
  [/^Bloquear a (.+)$/, 'Blochează pe $1'],
  [/^Foto de (.+)$/, 'Poză de la $1'],
  [/^Añadir a (.+)$/, 'Adaugă pe $1'],
  [/^Aceptar a (.+)$/, 'Acceptă pe $1'],
  [/^Rechazar a (.+)$/, 'Respinge pe $1'],
  [/^Opciones de (.+)$/, 'Opțiuni pentru $1'],
  [/^Cancelar solicitud a (.+)$/, 'Anulează cererea către $1'],
  [/^1 foto$/, '1 poză'],
  [/^(\d+) fotos$/, '$1~ poze'],
  [/^(\d+) días de racha$/, '$1~ zile de serie'],
  [/^Hoy es (.+)$/, 'Azi e $1'],
  [/^([\d.,]+) de 5$/, '$1 din 5'],
  [/^Borrar lo que ha subido \((\d+)\)$/, 'Șterge ce a încărcat ($1)'],
  [/^Puntuar la foto de (.+)$/, 'Dă notă pozei de la $1'],
  [/^Ver la foto de (.+)$/, 'Vezi poza de la $1'],
  [/^Quedan (\d+) días$/, 'Încă $1~ zile'],
  [/^(\d+) notas$/, '$1~ note'],
  [/^Dar (\d) de 5$/, 'Dă $1 din 5'],
  [/^Reto: (.+)$/, 'Provocare: $1'],
  [/^Le da un ([\d.,]+) a tu foto$/, 'Ți-a dat nota $1 la poză'],
  [/^Regalado a (.+)$/, 'Oferit către $1'],
  [/^Tu foto del (.+)$/, 'Poza ta din $1'],
];
