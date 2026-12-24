// id:{n nombre, g grupo, p músculos principales, s secundarios, q material que hace falta, m movimiento, k tipo de carga}
const EXT=`press_banca|Press de banca|pecho|pi,ps|tr,da|bar,bench|bench|bar
press_mancuernas|Press de banca con mancuernas|pecho|pi,ps|tr,da|db,bench|benchdb|db
press_inclinado|Press inclinado con mancuernas|pecho|ps|pi,da,tr|db,bench|incline|db
press_suelo|Press en el suelo con mancuernas|pecho|pi|tr,da|db|floor|db
flexiones|Flexiones|pecho|pi,ps|tr,da,ab||push|bw
flex_incl|Flexiones con manos elevadas|pecho|pi|tr,da||pushinc|bw
flex_decl|Flexiones con pies elevados|pecho|ps,da|pi,tr,ab||pushdec|bw
aperturas|Aperturas en polea|pecho|pi|da|gym|fly|mac
fondos|Fondos en paralelas|pecho|pi,tr|da|gym|dip|bw
press_inc_barra|Press inclinado con barra|pecho|ps|pi,da,tr|bar,bench|inclinebar|bar
aperturas_manc|Aperturas con mancuernas|pecho|pi|da,ps|db,bench|flydb|db
press_maquina|Press de pecho en máquina|pecho|pi|tr,da|gym|chestpress|mac
contractora|Contractora de pecho|pecho|pi|ps,da|gym|pecdeck|mac
cruce_alto|Cruce de poleas de arriba abajo|pecho|pi|da,se|gym|crossover|mac
press_goma|Press de pecho con goma|pecho|pi|tr,da|band|bandpress|bw
flex_abiertas|Flexiones abiertas|pecho|pi|da,tr,se||pushwide|bw
flex_rodillas|Flexiones de rodillas|pecho|pi|tr,da||pushknee|bw
dominadas|Dominadas|espalda|la|bi,tm,fo|pull|pullup|bw
jalon|Jalón al pecho|espalda|la|bi,tm|gym|pulldown|mac
remo_barra|Remo con barra|espalda|la,tm|bi,lu,dp|bar|row|bar
remo_mancuerna|Remo a una mano|espalda|la,tm|bi,dp|db|row1|db
remo_doble|Remo con dos mancuernas|espalda|tm,la|bi,dp,lu|db|rowdb|db
remo_polea|Remo en polea baja|espalda|tm,la|bi,dp|gym|rowc|mac
remo_goma|Remo sentado con goma|espalda|tm,la|bi,dp|band|rowb|bw
remo_mochila|Remo con mochila cargada|espalda|la,tm|bi,dp||rowdb|bw
superman|Superman|espalda|lu|gl,tm,is||superman|bw
pullover|Pull-over|espalda|la|pi,tr|db,bench|pullover|db
dominadas_sup|Dominadas supinas|espalda|la,bi|tm,fo|pull|chinup|bw
jalon_estrecho|Jalón con agarre estrecho|espalda|la|bi,tm|gym|pullclose|mac
pullover_polea|Pull-over en polea|espalda|la|tr,se|gym|straightpull|mac
remo_invertido|Remo invertido|espalda|tm,la|bi,dp|pull|invrow|bw
encogimientos|Encogimientos con mancuernas|espalda|tp|fo|db|shrug|db
hiperextension|Hiperextensiones en banco|espalda|lu|gl,is|gym|backext|bw
perro_pajaro|Perro pájaro|espalda|lu|gl,dp,ab||birddog|bw
paseo_granjero|Paseo del granjero|espalda|tp,fo|ab,gm|db|farmer|time
press_militar|Press militar|hombros|da,dl|tr,tp|bar|press|bar
press_hombro|Press de hombro sentado|hombros|da,dl|tr,tp|db,bench|pressd|db
press_pie|Press de hombro de pie|hombros|da,dl|tr,tp,ab|db|pressst|db
laterales|Elevaciones laterales|hombros|dl|da,tp|db|lateral|db
laterales_goma|Elevaciones laterales con goma|hombros|dl|da,tp|band|lateralb|bw
pajaros|Pájaros|hombros|dp|tm,es|db|rear|db
face_pull|Face pull|hombros|dp,es|tm,bi|gym|face|mac
pica|Flexiones en pica|hombros|da,dl|tr,ps||pike|bw
press_arnold|Press Arnold|hombros|da,dl|tr,tp|db,bench|arnold|db
frontales|Elevaciones frontales|hombros|da|dl,ps|db|frontal|db
press_goma_hombro|Press de hombro con goma|hombros|da,dl|tr|band|pressband|bw
press_maq_hombro|Press de hombro en máquina|hombros|da,dl|tr,tp|gym|pressmach|mac
laterales_polea|Elevaciones laterales en polea|hombros|dl|da,tp|gym|lateralc|mac
remo_menton|Remo al mentón|hombros|dl,tp|bi,da|bar|upright|bar
rotacion_goma|Rotación externa con goma|hombros|es|dp|band|extrot|bw
apertura_goma|Aperturas de espalda con goma|hombros|dp,tm|es|band|apart|bw
curl_barra|Curl con barra|biceps|bi|fo|bar|curl|bar
curl_mancuerna|Curl con mancuernas|biceps|bi|fo|db|curld|db
curl_martillo|Curl martillo|biceps|bi,fo||db|curlh|db
curl_goma|Curl con goma|biceps|bi|fo|band|curlb|bw
curl_mochila|Curl con mochila cargada|biceps|bi|fo||curld|bw
curl_inclinado|Curl en banco inclinado|biceps|bi|fo|db,bench|curlinc|db
curl_concentrado|Curl concentrado|biceps|bi|fo|db|curlconc|db
curl_predicador|Curl predicador|biceps|bi|fo|gym|preacher|bar
curl_polea|Curl en polea|biceps|bi|fo|gym|curlcable|mac
curl_inverso|Curl inverso con barra|biceps|fo,bi||bar|curlrev|bar
ext_polea|Extensión de tríceps en polea|triceps|tr||gym|pushdown|mac
press_frances|Press francés|triceps|tr||bar,bench|skull|bar
ext_cabeza|Extensión sobre la cabeza|triceps|tr||db|overext|db
patada|Patada de tríceps|triceps|tr|dp|db|kick|db
fondos_banco|Fondos entre banco y suelo|triceps|tr|da,pi||benchdip|bw
flex_diamante|Flexiones diamante|triceps|tr|pi,da||diam|bw
press_cerrado|Press de banca cerrado|triceps|tr|pi,da|bar,bench|benchclose|bar
frances_manc|Press francés con mancuernas|triceps|tr||db,bench|skulldb|db
ext_polea_alta|Extensión sobre la cabeza en polea|triceps|tr||gym|overcable|mac
ext_goma|Extensión sobre la cabeza con goma|triceps|tr||band|overband|bw
ext_tri_goma|Extensión de tríceps con goma|triceps|tr||band|pushband|bw
plancha|Plancha|abdomen|ab|ob,da||plank|time
crunch_suelo|Crunch en el suelo|abdomen|ab|ob||crunchf|bw
elev_tumbado|Elevación de piernas tumbado|abdomen|ab|ob||legsf|bw
escaladores|Escaladores|abdomen|ab,ob|da,qu||climb|bw
crunch|Crunch en polea|abdomen|ab|ob|gym|crunch|mac
elev_piernas|Elevación de piernas colgado|abdomen|ab|ob,fo|pull|legraise|bw
plancha_lateral|Plancha lateral|abdomen|ob|gm,dl,ab||sideplank|time
giro_ruso|Giro ruso con peso|abdomen|ob|ab|db|russian|db
bicicleta|Bicicleta|abdomen|ab,ob|qu||bicycle|bw
bicho_muerto|Bicho muerto|abdomen|ab|ob||deadbug|bw
hueco|Posición hueca|abdomen|ab|ob,qu||hollow|time
navaja|Abdominales en V|abdomen|ab|qu,ob||vup|bw
crunch_inverso|Crunch inverso|abdomen|ab|ob||revcrunch|bw
abdominal|Abdominal completo|abdomen|ab|ob,qu||situp|bw
toque_talones|Toque de talones|abdomen|ob|ab||heeltap|bw
pallof|Press Pallof|abdomen|ob|ab,se|gym|pallof|mac
lenador|Leñador en polea|abdomen|ob|ab,dl|gym|chop|mac
sentadilla|Sentadilla con barra|cuadriceps|qu,gl|ad,lu|bar|squat|bar
goblet|Sentadilla goblet|cuadriceps|qu|gl,ad,ab|db|goblet|db
sentadilla_libre|Sentadilla sin peso|cuadriceps|qu|gl,ad||air|bw
zancadas|Zancadas con mancuernas|cuadriceps|qu,gl|is,ad|db|lunge|db
zancadas_libre|Zancadas sin peso|cuadriceps|qu,gl|is,ad||lungef|bw
bulgara|Sentadilla búlgara|cuadriceps|qu,gl|is|db|split|db
prensa|Prensa|cuadriceps|qu|gl,ad|gym|legpress|mac
ext_cuad|Extensión de cuádriceps|cuadriceps|qu||gym|legext|mac
sent_frontal|Sentadilla frontal|cuadriceps|qu|gl,ab|bar|frontsq|bar
sent_sumo|Sentadilla sumo|cuadriceps|qu,ad|gl|db|sumo|db
sent_goma|Sentadilla con goma|cuadriceps|qu|gl|band|bandsq|bw
subida_cajon|Subida al cajón|cuadriceps|qu,gl|is,ge|db|stepup|db
zancada_lateral|Zancada lateral|cuadriceps|qu,ad|gl,gm|db|sidelunge|db
zancada_atras|Zancada hacia atrás|cuadriceps|qu,gl|is,ad||backlunge|bw
silla_pared|Sentadilla en la pared|cuadriceps|qu|gl||wallsit|time
sent_salto|Sentadilla con salto|cuadriceps|qu,gl|ge||jumpsq|bw
peso_muerto_r|Peso muerto rumano|isquios|is|gl,lu|bar|rdl|bar
rdl_manc|Peso muerto rumano con mancuernas|isquios|is|gl,lu|db|rdldb|db
peso_muerto|Peso muerto|isquios|is,gl,lu|qu,la,tp|bar|dead|bar
curl_toalla|Curl femoral con toalla|isquios|is|gl,ge||slide|bw
curl_femoral|Curl femoral en máquina|isquios|is|ge|gym|legcurl|mac
buenos_dias|Buenos días con barra|isquios|is,lu|gl|bar|goodm|bar
muerto_sumo|Peso muerto sumo|isquios|gl,ad,is|qu,lu|bar|sumodead|bar
muerto_una|Peso muerto a una pierna|isquios|is|gl,gm,lu|db|rdl1|db
balanceo|Balanceo con mancuerna|isquios|is,gl|lu,da|db|swing|db
femoral_sentado|Curl femoral sentado|isquios|is|ge|gym|legcurls|mac
hip_thrust|Hip thrust con barra|gluteos|gl|is|bar,bench|thrust|bar
hip_manc|Hip thrust con mancuerna|gluteos|gl|is|db|thrustdb|db
puente|Puente de glúteo|gluteos|gl|is,lu||bridge|bw
patada_gluteo|Patada de glúteo|gluteos|gl|is,lu||donkey|bw
puente_una|Puente a una pierna|gluteos|gl|is,gm||bridge1|bw
puente_rana|Puente de rana|gluteos|gl,gm|ad||frog|bw
patada_pie|Patada atrás de pie|gluteos|gl|is||kickback|bw
abduccion_pie|Elevación lateral de pierna|gluteos|gm|gl,ob||sideleg|bw
pasos_goma|Pasos laterales con goma|gluteos|gm|gl,qu|band|bandwalk|bw
abductora|Abductores en máquina|gluteos|gm|gl|gym|abduct|mac
aductora|Aductores en máquina|gluteos|ad||gym|adduct|mac
gemelo_pie|Gemelo de pie con mancuernas|gemelos|ge|so|db|calf|db
gemelo_libre|Gemelo de pie|gemelos|ge|so||calff|bw
gemelo_sent|Gemelo sentado|gemelos|so|ge|gym|calfs|mac
gemelo_barra|Gemelo de pie con barra|gemelos|ge|so|bar|calfbar|bar
gemelo_una|Gemelo a una pierna|gemelos|ge|so||calf1|bw
gemelo_prensa|Gemelo en prensa|gemelos|ge|so|gym|calfpress|mac`;
const EX=Object.fromEntries(EXT.split('\n').map(l=>{const[i,n,g,p,s,q,m,k]=l.split('|'),a=x=>x?x.split(','):[];return[i,{n,g,p:a(p),s:a(s),q:a(q),m,k}]}));
// Grupos que elige la persona: [nombre, músculos que se iluminan, horas de recuperación]
const MUS={pecho:['Pecho','pi,ps',48],espalda:['Espalda','la,tm,tp,es,lu',48],hombros:['Hombros','da,dl,dp',36],biceps:['Bíceps','bi',36],triceps:['Tríceps','tr',36],abdomen:['Abdomen','ab,ob,se',24],cuadriceps:['Cuádriceps','qu',60],isquios:['Isquios','is',60],gluteos:['Glúteos','gl,gm,ad',48],gemelos:['Gemelos','ge,so',36]};
const EQ={db:'Mancuernas',bench:'Banco',bar:'Barra y discos',pull:'Barra de dominadas',band:'Goma elástica'};
// Variante siguiente cuando un ejercicio sin peso se queda corto
const HARD={flex_rodillas:'flexiones',puente_una:'hip_manc',gemelo_una:'gemelo_pie',zancada_atras:'zancadas',bicho_muerto:'bicicleta',crunch_inverso:'elev_tumbado',abdominal:'navaja',sent_goma:'goblet',press_goma:'press_suelo',curl_goma:'curl_mancuerna',flex_incl:'flexiones',flexiones:'flex_decl',puente:'hip_manc',sentadilla_libre:'goblet',zancadas_libre:'zancadas',gemelo_libre:'gemelo_pie',crunch_suelo:'elev_tumbado',elev_tumbado:'elev_piernas',curl_toalla:'rdl_manc',remo_mochila:'remo_doble',curl_mochila:'curl_mancuerna'};
const PHASES=[['Adaptación','Aprende bien el gesto y termina con fuerzas de sobra.',0],['Más repeticiones','Mismo peso, busca una repetición más por serie.',0],['Más peso','Si completas las repeticiones, toca subir.',0],['Descarga','Una serie menos. Recuperas y llegas fuerte al mes siguiente.',-1]];
const TIPS={inclinebar:"Banco a unos 30 grados. Baja la barra a la parte alta del pecho. Sin ayudante, no apures.",flydb:"Codos algo doblados. Abre hasta notar el pecho estirado, sin bajar más.",chestpress:"Agarres a la altura del pecho. Empuja sin despegar la espalda.",pecdeck:"Junta los brazos delante del pecho, aguanta un segundo y vuelve lento.",crossover:"Un paso al frente. Lleva las manos abajo y al centro.",bandpress:"Pasa la goma por la espalda y empuja al frente. Revisa que no esté agrietada.",pushwide:"Manos más abiertas que los hombros y cuerpo recto.",pushknee:"Rodillas en el suelo y línea recta hasta la cabeza. No saques la cadera.",chinup:"Palmas hacia ti. Sube el pecho a la barra y baja del todo, sin balanceo.",pullclose:"Pecho alto. Lleva las manos a la parte alta del pecho.",straightpull:"Brazos casi estirados. Baja las manos hasta las piernas en arco.",invrow:"Cuerpo recto bajo una barra fija. Lleva el pecho a la barra.",shrug:"Sube los hombros hacia las orejas y baja lento. Sin girarlos.",backext:"Cadera en el borde. Sube hasta quedar recto, sin arquearte de más.",birddog:"Estira el brazo y la pierna contrarios sin girar la cadera. Cambia de lado.",farmer:"Camina con pasos cortos, hombros atrás y abdomen firme.",arnold:"Empieza con las palmas hacia ti y gíralas al subir.",frontal:"Sube hasta la altura del hombro, sin impulso.",pressband:"Pisa la goma y empuja hacia arriba con el abdomen firme.",pressmach:"Espalda apoyada. Empuja sin bloquear los codos de golpe.",lateralc:"Sube hasta la altura del hombro. Poco peso y lento.",upright:"Agarre no muy cerrado. Sube los codos solo hasta la altura del hombro.",extrot:"Codos pegados al cuerpo. Separa las manos girando los brazos.",apart:"Brazos al frente. Abre la goma juntando las escápulas.",curlinc:"Espalda apoyada y brazos colgando. Codos quietos al subir.",curlconc:"Codo apoyado en el muslo. Sube lento y aprieta arriba. Cambia de brazo.",preacher:"Brazos apoyados. No estires el codo de golpe abajo.",curlcable:"Codos quietos junto al cuerpo. Vuelve despacio.",curlrev:"Palmas hacia abajo y muñecas rectas. Usa menos peso.",benchclose:"Manos a la anchura de los hombros y codos cerca. Sin ayudante, no apures.",skulldb:"Brazos fijos. Baja las mancuernas a los lados de la cabeza.",overcable:"De espaldas a la polea. Estira los codos sin mover los brazos.",overband:"Pisa la goma por detrás y estira los brazos hacia arriba.",pushband:"Engancha la goma arriba. Codos pegados y estira del todo.",sideplank:"Cuerpo en línea recta y cadera alta. Haz los dos lados.",russian:"Gira el tronco, no solo los brazos. Espalda recta.",bicycle:"Lleva el codo hacia la rodilla contraria, sin tirar del cuello.",deadbug:"Espalda baja pegada al suelo. Baja brazo y pierna contrarios.",hollow:"Espalda baja pegada al suelo. Sube las piernas si se despega.",vup:"Sube brazos y piernas a la vez y baja con control.",revcrunch:"Lleva las rodillas al pecho y despega un poco la cadera.",situp:"Sube con el abdomen, sin tirar del cuello ni dar tirones.",heeltap:"Hombros despegados. Toca un talón y luego el otro.",pallof:"Ponte de lado a la polea. Estira los brazos sin dejar que te gire.",chop:"De arriba abajo en diagonal, girando tronco y cadera a la vez.",frontsq:"Codos altos y tronco recto. Baja lo que te permita la espalda.",sumo:"Pies muy abiertos y puntas hacia fuera. Rodillas hacia los pies.",bandsq:"Pisa la goma y sujétala en los hombros. Baja con control.",stepup:"Cajón firme. Sube empujando con la pierna de arriba.",sidelunge:"Paso amplio al lado, dobla una pierna y estira la otra.",backlunge:"Da el paso atrás y baja en vertical. Cambia de pierna.",wallsit:"Espalda en la pared y rodillas a 90 grados. Respira.",jumpsq:"Salta suave y cae con las rodillas dobladas, sin ruido.",goodm:"Muy poco peso. Cadera atrás y espalda recta.",sumodead:"Pies abiertos y brazos por dentro. Espalda firme y empuja el suelo.",rdl1:"Cadera recta y espalda plana. Apóyate en algo si pierdes el equilibrio.",swing:"La fuerza sale de la cadera, no de los brazos. Espalda recta.",legcurls:"Lleva los talones hacia atrás y vuelve lento.",donkey:"Sube la pierna apretando el glúteo, sin arquear la espalda.",bridge1:"Una pierna estirada. Sube la cadera sin que se incline.",frog:"Plantas de los pies juntas y rodillas abiertas. Aprieta arriba.",kickback:"Lleva la pierna atrás sin inclinarte de más. Apóyate si hace falta.",sideleg:"Sube la pierna al lado con el tronco recto. Cambia de lado.",bandwalk:"Goma por encima de las rodillas. Pasos cortos sin juntar los pies.",abduct:"Abre las rodillas con control y vuelve despacio.",adduct:"Junta las rodillas con control. Empieza con poco peso.",calfbar:"Sube todo lo que puedas y baja lento.",calf1:"Apoya una mano en la pared. Recorrido completo.",calfpress:"Solo se mueven los tobillos. Rodillas casi rectas.",bench:'Hombros atrás y pies firmes. Baja la barra al pecho con control. Sin ayudante, no apures la última repetición.',benchdb:'Hombros atrás y pies firmes. Baja hasta notar que estira el pecho y sube juntando las manos.',floor:'Baja hasta que los codos toquen el suelo con suavidad y empuja.',incline:'Banco a unos 30 grados. Baja despacio, sin rebotar.',fly:'Codos algo doblados todo el rato. Junta las manos delante del pecho.',push:'Cuerpo recto de la cabeza a los talones. Pecho cerca del suelo.',pushinc:'Cuanto más alto apoyes las manos, más fácil. Comprueba que el apoyo no resbale.',pushdec:'Cuerpo recto y abdomen firme. Cuanto más alto los pies, más trabaja la parte de arriba.',diam:'Manos juntas bajo el pecho y codos cerca del cuerpo.',pike:'Cadera alta. Baja la cabeza por delante de las manos y empuja.',dip:'Baja solo hasta donde el hombro esté cómodo.',benchdip:'Usa un banco o silla que no se mueva. Codos hacia atrás, sin bajar demasiado.',pullup:'Baja primero los hombros y lleva el pecho hacia la barra.',pulldown:'Pecho alto. Lleva la barra a la clavícula tirando con los codos.',row:'Espalda recta e inclinada. Lleva el peso hacia el ombligo.',rowdb:'Espalda recta. Sube los codos pegados al cuerpo y junta las escápulas.',row1:'Apoya una mano en un banco o silla firme. Sube el codo pegado al cuerpo.',rowc:'Tira hacia el abdomen y junta las escápulas sin balancearte.',rowb:'Pasa la goma por los pies y tira hacia el abdomen. Revisa que no esté agrietada.',pullover:'Baja el peso por detrás de la cabeza con los codos casi estirados.',superman:'Eleva pecho y piernas a la vez, aguanta dos segundos y baja lento.',press:'Aprieta abdomen y glúteos. Empuja en vertical sin arquear la espalda.',pressst:'Abdomen firme. Sube sin arquear la espalda.',pressd:'Espalda recta. Baja las mancuernas a la altura de las orejas.',lateral:'Sube hasta la altura del hombro, con poco peso y sin impulso.',lateralb:'Pisa la goma y sube hasta la altura del hombro, sin impulso.',rear:'Tronco inclinado. Abre los brazos llevando los codos arriba.',face:'Lleva la cuerda hacia la cara separando las manos.',curl:'Codos quietos junto al cuerpo. Baja despacio.',curld:'Codos quietos. Gira la palma hacia arriba al subir y baja despacio.',curlh:'Palmas enfrentadas todo el recorrido y codos quietos.',curlb:'Pisa la goma, codos quietos y baja despacio.',pushdown:'Codos pegados. Estira del todo y vuelve hasta los 90 grados.',skull:'Brazos fijos, solo se doblan los codos. Baja hacia la frente con control.',overext:'Codos cerca de la cabeza. Baja el peso por detrás sin arquear la espalda.',kick:'Codo alto y quieto. Estira el brazo del todo y vuelve lento.',plank:'Línea recta, abdomen y glúteos apretados. Para si se hunde la cadera.',climb:'Hombros sobre las manos. Lleva la rodilla al pecho sin subir la cadera.',crunch:'De rodillas, acerca las costillas a la cadera. No tires con los brazos.',crunchf:'Despega solo los hombros y no tires del cuello.',legsf:'Espalda baja pegada al suelo. Si se despega, baja menos.',legraise:'Sube las piernas sin balancearte y baja despacio.',squat:'Rodillas en la dirección de los pies y espalda firme. Empuja el suelo.',goblet:'Mancuerna pegada al pecho. Baja entre las rodillas con la espalda recta.',air:'Baja como si te sentaras y sube empujando el suelo.',legpress:'Espalda baja siempre apoyada. No bloquees las rodillas arriba.',lunge:'Paso largo y tronco erguido. La rodilla de atrás baja cerca del suelo.',lungef:'Paso largo y tronco erguido. La rodilla de atrás baja cerca del suelo.',split:'Pie trasero en un banco o silla firme. Baja en vertical.',legext:'Estira sin tirones, aguanta un segundo y baja despacio.',rdl:'Cadera atrás, espalda recta y barra pegada a las piernas.',rdldb:'Cadera atrás, espalda recta y mancuernas cerca de las piernas.',dead:'Barra pegada al cuerpo y espalda firme. Empuja el suelo.',legcurl:'Cadera pegada al banco. Lleva los talones hacia el glúteo.',slide:'Talones sobre una toalla en suelo liso. Cadera alta y acerca los pies.',thrust:'Espalda alta en el banco. Sube la cadera y aprieta el glúteo.',thrustdb:'Espalda alta en un sofá o banco firme. Mancuerna sobre la cadera.',bridge:'Empuja con los talones y aprieta el glúteo arriba dos segundos.',calf:'Sube todo lo que puedas, aguanta un segundo y baja lento.',calff:'Sube todo lo que puedas. En un escalón el recorrido es mayor.',calfs:'Recorrido completo y lento.'};
const LOOK0={quien:'mani',piel:'#c68f6e',pelo:'#2a1a12',corte:'corto',ropa:'#23262d',zapas:'#f2f3f5'};
const IC={dots:'M5 12h.01M12 12h.01M19 12h.01',drag:'M5 8h14M5 12h14M5 16h14',chart:'M4 19h16M6 16l4-5 3 3 5-8',fire:'M12 3c1 3.500 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2.200 1-3.800 2.200-5 .3 1.700 1 2.300 1.800 2.500C10.500 8.500 10.500 5.500 12 3Z',drop:'M12 3.500c3 4 6 6.800 6 10.300a6 6 0 0 1-12 0c0-3.500 3-6.300 6-10.300Z',star:'m12 4 2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.700L7 19l1.100-5.500L4 9.700 9.600 9Z',cup:'M8 4h8v5a4 4 0 0 1-8 0ZM8 6H5a3 3 0 0 0 3.300 4M16 6h3a3 3 0 0 1-3.300 4M12 13v4M8.500 20h7M10 17h4',search:'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM16 16l4 4',shirt:'M8.500 4 4 7l2 4 2-1v10h8V10l2 1 2-4-4.500-3a3.500 3.500 0 0 1-7 0Z',clock:'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM12 8v4l3 2',hoy:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z',plan:'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM4 11h16M8 3v4M16 3v4',food:'M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 3c-2 1-2.500 4-2.500 7 0 2 1 3 2.500 3v8M17 3v18',coach:'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800ZM18.500 16l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8Z',yo:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20c.5-3.500 3.500-5 7-5s6.500 1.500 7 5',l:'m15 5-7 7 7 7',r:'m9 5 7 7-7 7',x:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',minus:'M5 12h14',ok:'m5 12 5 5 9-10',play:'M8 5v14l11-7Z',pause:'M9 5v14M15 5v14',prev:'M18 5v14L8 12ZM6 5v14',next:'M6 5v14l10-7ZM18 5v14',cam:'M4 8h4l2-3h4l2 3h4v11H4ZM12 16.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6',send:'M12 20V5M5 11l7-7 7 7',up:'M12 19V6M6 12l6-6 6 6',moon:'M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10Z',swap:'M4 8h15l-4-4M20 16H5l4 4',home:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z',gym:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',edit:'M4 20h4L19 9l-4-4L4 16Z',info:'M12 11v6M12 7.500v.1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',rot:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5'};
