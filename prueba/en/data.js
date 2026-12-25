// id:{n nombre, g grupo, p músculos principales, s secundarios, q material que hace falta, m movimiento, k tipo de carga}
const EXT=`press_banca|Bench press|pecho|pi,ps|tr,da|bar,bench|bench|bar
press_mancuernas|Dumbbell bench press|pecho|pi,ps|tr,da|db,bench|benchdb|db
press_inclinado|Incline dumbbell press|pecho|ps|pi,da,tr|db,bench|incline|db
press_suelo|Dumbbell floor press|pecho|pi|tr,da|db|floor|db
flexiones|Push-ups|pecho|pi,ps|tr,da,ab||push|bw
flex_incl|Incline push-ups|pecho|pi|tr,da||pushinc|bw
flex_decl|Decline push-ups|pecho|ps,da|pi,tr,ab||pushdec|bw
aperturas|Cable fly|pecho|pi|da|gym|fly|mac
fondos|Parallel bar dips|pecho|pi,tr|da|gym|dip|bw
press_inc_barra|Incline barbell press|pecho|ps|pi,da,tr|bar,bench|inclinebar|bar
aperturas_manc|Dumbbell fly|pecho|pi|da,ps|db,bench|flydb|db
press_maquina|Machine chest press|pecho|pi|tr,da|gym|chestpress|mac
contractora|Pec deck|pecho|pi|ps,da|gym|pecdeck|mac
cruce_alto|High-to-low cable crossover|pecho|pi|da,se|gym|crossover|mac
press_goma|Band chest press|pecho|pi|tr,da|band|bandpress|bw
flex_abiertas|Wide push-ups|pecho|pi|da,tr,se||pushwide|bw
flex_rodillas|Knee push-ups|pecho|pi|tr,da||pushknee|bw
dominadas|Pull-ups|espalda|la|bi,tm,fo|pull|pullup|bw
jalon|Lat pulldown|espalda|la|bi,tm|gym|pulldown|mac
remo_barra|Barbell row|espalda|la,tm|bi,lu,dp|bar|row|bar
remo_mancuerna|One-arm dumbbell row|espalda|la,tm|bi,dp|db|row1|db
remo_doble|Two-dumbbell row|espalda|tm,la|bi,dp,lu|db|rowdb|db
remo_polea|Seated cable row|espalda|tm,la|bi,dp|gym|rowc|mac
remo_goma|Seated band row|espalda|tm,la|bi,dp|band|rowb|bw
remo_mochila|Loaded backpack row|espalda|la,tm|bi,dp||rowdb|bw
superman|Superman|espalda|lu|gl,tm,is||superman|bw
pullover|Pullover|espalda|la|pi,tr|db,bench|pullover|db
dominadas_sup|Chin-ups|espalda|la,bi|tm,fo|pull|chinup|bw
jalon_estrecho|Close-grip pulldown|espalda|la|bi,tm|gym|pullclose|mac
pullover_polea|Straight-arm cable pulldown|espalda|la|tr,se|gym|straightpull|mac
remo_invertido|Inverted row|espalda|tm,la|bi,dp|pull|invrow|bw
encogimientos|Dumbbell shrugs|espalda|tp|fo|db|shrug|db
hiperextension|Back extensions|espalda|lu|gl,is|gym|backext|bw
perro_pajaro|Bird dog|espalda|lu|gl,dp,ab||birddog|bw
paseo_granjero|Farmer's walk|espalda|tp,fo|ab,gm|db|farmer|time
press_militar|Overhead press|hombros|da,dl|tr,tp|bar|press|bar
press_hombro|Seated shoulder press|hombros|da,dl|tr,tp|db,bench|pressd|db
press_pie|Standing shoulder press|hombros|da,dl|tr,tp,ab|db|pressst|db
laterales|Lateral raises|hombros|dl|da,tp|db|lateral|db
laterales_goma|Band lateral raises|hombros|dl|da,tp|band|lateralb|bw
pajaros|Rear delt fly|hombros|dp|tm,es|db|rear|db
face_pull|Face pull|hombros|dp,es|tm,bi|gym|face|mac
pica|Pike push-ups|hombros|da,dl|tr,ps||pike|bw
press_arnold|Arnold press|hombros|da,dl|tr,tp|db,bench|arnold|db
frontales|Front raises|hombros|da|dl,ps|db|frontal|db
press_goma_hombro|Band shoulder press|hombros|da,dl|tr|band|pressband|bw
press_maq_hombro|Machine shoulder press|hombros|da,dl|tr,tp|gym|pressmach|mac
laterales_polea|Cable lateral raises|hombros|dl|da,tp|gym|lateralc|mac
remo_menton|Upright row|hombros|dl,tp|bi,da|bar|upright|bar
rotacion_goma|Band external rotation|hombros|es|dp|band|extrot|bw
apertura_goma|Band pull-apart|hombros|dp,tm|es|band|apart|bw
curl_barra|Barbell curl|biceps|bi|fo|bar|curl|bar
curl_mancuerna|Dumbbell curl|biceps|bi|fo|db|curld|db
curl_martillo|Hammer curl|biceps|bi,fo||db|curlh|db
curl_goma|Band curl|biceps|bi|fo|band|curlb|bw
curl_mochila|Loaded backpack curl|biceps|bi|fo||curld|bw
curl_inclinado|Incline bench curl|biceps|bi|fo|db,bench|curlinc|db
curl_concentrado|Concentration curl|biceps|bi|fo|db|curlconc|db
curl_predicador|Preacher curl|biceps|bi|fo|gym|preacher|bar
curl_polea|Cable curl|biceps|bi|fo|gym|curlcable|mac
curl_inverso|Reverse barbell curl|biceps|fo,bi||bar|curlrev|bar
ext_polea|Cable triceps pushdown|triceps|tr||gym|pushdown|mac
press_frances|Skull crusher|triceps|tr||bar,bench|skull|bar
ext_cabeza|Overhead triceps extension|triceps|tr||db|overext|db
patada|Triceps kickback|triceps|tr|dp|db|kick|db
fondos_banco|Bench dips|triceps|tr|da,pi||benchdip|bw
flex_diamante|Diamond push-ups|triceps|tr|pi,da||diam|bw
press_cerrado|Close-grip bench press|triceps|tr|pi,da|bar,bench|benchclose|bar
frances_manc|Dumbbell skull crusher|triceps|tr||db,bench|skulldb|db
ext_polea_alta|Overhead cable extension|triceps|tr||gym|overcable|mac
ext_goma|Overhead band extension|triceps|tr||band|overband|bw
ext_tri_goma|Band triceps pushdown|triceps|tr||band|pushband|bw
plancha|Plank|abdomen|ab|ob,da||plank|time
crunch_suelo|Floor crunch|abdomen|ab|ob||crunchf|bw
elev_tumbado|Lying leg raise|abdomen|ab|ob||legsf|bw
escaladores|Mountain climbers|abdomen|ab,ob|da,qu||climb|bw
crunch|Cable crunch|abdomen|ab|ob|gym|crunch|mac
elev_piernas|Hanging leg raise|abdomen|ab|ob,fo|pull|legraise|bw
plancha_lateral|Side plank|abdomen|ob|gm,dl,ab||sideplank|time
giro_ruso|Weighted Russian twist|abdomen|ob|ab|db|russian|db
bicicleta|Bicycle crunch|abdomen|ab,ob|qu||bicycle|bw
bicho_muerto|Dead bug|abdomen|ab|ob||deadbug|bw
hueco|Hollow hold|abdomen|ab|ob,qu||hollow|time
navaja|V-ups|abdomen|ab|qu,ob||vup|bw
crunch_inverso|Reverse crunch|abdomen|ab|ob||revcrunch|bw
abdominal|Sit-up|abdomen|ab|ob,qu||situp|bw
toque_talones|Heel taps|abdomen|ob|ab||heeltap|bw
pallof|Pallof press|abdomen|ob|ab,se|gym|pallof|mac
lenador|Cable woodchop|abdomen|ob|ab,dl|gym|chop|mac
sentadilla|Barbell squat|cuadriceps|qu,gl|ad,lu|bar|squat|bar
goblet|Goblet squat|cuadriceps|qu|gl,ad,ab|db|goblet|db
sentadilla_libre|Bodyweight squat|cuadriceps|qu|gl,ad||air|bw
zancadas|Dumbbell lunges|cuadriceps|qu,gl|is,ad|db|lunge|db
zancadas_libre|Bodyweight lunges|cuadriceps|qu,gl|is,ad||lungef|bw
bulgara|Bulgarian split squat|cuadriceps|qu,gl|is|db|split|db
prensa|Leg press|cuadriceps|qu|gl,ad|gym|legpress|mac
ext_cuad|Leg extension|cuadriceps|qu||gym|legext|mac
sent_frontal|Front squat|cuadriceps|qu|gl,ab|bar|frontsq|bar
sent_sumo|Sumo squat|cuadriceps|qu,ad|gl|db|sumo|db
sent_goma|Band squat|cuadriceps|qu|gl|band|bandsq|bw
subida_cajon|Step-up|cuadriceps|qu,gl|is,ge|db|stepup|db
zancada_lateral|Side lunge|cuadriceps|qu,ad|gl,gm|db|sidelunge|db
zancada_atras|Reverse lunge|cuadriceps|qu,gl|is,ad||backlunge|bw
silla_pared|Wall sit|cuadriceps|qu|gl||wallsit|time
sent_salto|Jump squat|cuadriceps|qu,gl|ge||jumpsq|bw
peso_muerto_r|Romanian deadlift|isquios|is|gl,lu|bar|rdl|bar
rdl_manc|Dumbbell Romanian deadlift|isquios|is|gl,lu|db|rdldb|db
peso_muerto|Deadlift|isquios|is,gl,lu|qu,la,tp|bar|dead|bar
curl_toalla|Towel leg curl|isquios|is|gl,ge||slide|bw
curl_femoral|Machine leg curl|isquios|is|ge|gym|legcurl|mac
buenos_dias|Barbell good morning|isquios|is,lu|gl|bar|goodm|bar
muerto_sumo|Sumo deadlift|isquios|gl,ad,is|qu,lu|bar|sumodead|bar
muerto_una|Single-leg deadlift|isquios|is|gl,gm,lu|db|rdl1|db
balanceo|Dumbbell swing|isquios|is,gl|lu,da|db|swing|db
femoral_sentado|Seated leg curl|isquios|is|ge|gym|legcurls|mac
hip_thrust|Barbell hip thrust|gluteos|gl|is|bar,bench|thrust|bar
hip_manc|Dumbbell hip thrust|gluteos|gl|is|db|thrustdb|db
puente|Glute bridge|gluteos|gl|is,lu||bridge|bw
patada_gluteo|Donkey kick|gluteos|gl|is,lu||donkey|bw
puente_una|Single-leg bridge|gluteos|gl|is,gm||bridge1|bw
puente_rana|Frog bridge|gluteos|gl,gm|ad||frog|bw
patada_pie|Standing kickback|gluteos|gl|is||kickback|bw
abduccion_pie|Side leg raise|gluteos|gm|gl,ob||sideleg|bw
pasos_goma|Band side steps|gluteos|gm|gl,qu|band|bandwalk|bw
abductora|Hip abduction machine|gluteos|gm|gl|gym|abduct|mac
aductora|Hip adduction machine|gluteos|ad||gym|adduct|mac
gemelo_pie|Standing dumbbell calf raise|gemelos|ge|so|db|calf|db
gemelo_libre|Standing calf raise|gemelos|ge|so||calff|bw
gemelo_sent|Seated calf raise|gemelos|so|ge|gym|calfs|mac
gemelo_barra|Standing barbell calf raise|gemelos|ge|so|bar|calfbar|bar
gemelo_una|Single-leg calf raise|gemelos|ge|so||calf1|bw
gemelo_prensa|Leg press calf raise|gemelos|ge|so|gym|calfpress|mac`;
const EX=Object.fromEntries(EXT.split('\n').map(l=>{const[i,n,g,p,s,q,m,k]=l.split('|'),a=x=>x?x.split(','):[];return[i,{n,g,p:a(p),s:a(s),q:a(q),m,k}]}));
// Grupos que elige la persona: [nombre, músculos que se iluminan, horas de recuperación]
const MUS={pecho:['Chest','pi,ps',48],espalda:['Back','la,tm,tp,es,lu',48],hombros:['Shoulders','da,dl,dp',36],biceps:['Biceps','bi',36],triceps:['Triceps','tr',36],abdomen:['Abs','ab,ob,se',24],cuadriceps:['Quads','qu',60],isquios:['Hamstrings','is',60],gluteos:['Glutes','gl,gm,ad',48],gemelos:['Calves','ge,so',36]};
const EQ={db:'Dumbbells',bench:'Bench',bar:'Barbell and plates',pull:'Pull-up bar',band:'Resistance band'};
// Variante siguiente cuando un ejercicio sin peso se queda corto
const HARD={flex_rodillas:'flexiones',puente_una:'hip_manc',gemelo_una:'gemelo_pie',zancada_atras:'zancadas',bicho_muerto:'bicicleta',crunch_inverso:'elev_tumbado',abdominal:'navaja',sent_goma:'goblet',press_goma:'press_suelo',curl_goma:'curl_mancuerna',flex_incl:'flexiones',flexiones:'flex_decl',puente:'hip_manc',sentadilla_libre:'goblet',zancadas_libre:'zancadas',gemelo_libre:'gemelo_pie',crunch_suelo:'elev_tumbado',elev_tumbado:'elev_piernas',curl_toalla:'rdl_manc',remo_mochila:'remo_doble',curl_mochila:'curl_mancuerna'};
const PHASES=[['Getting started','Learn the movement well and finish with energy to spare.',0],['More reps','Same weight, aim for one more rep per set.',0],['More weight','If you complete all the reps, it\'s time to go up.',0],['Lighter week','One set less. You recover and start next month strong.',-1]];
const TIPS={"inclinebar":"Bench at about 30 degrees. Lower the bar to your upper chest. Without a spotter, don't go to the limit.","flydb":"Elbows slightly bent. Open until you feel your chest stretch, no lower.","chestpress":"Handles at chest height. Push without lifting your back off the pad.","pecdeck":"Bring your arms together in front of your chest, hold for a second and return slowly.","crossover":"One step forward. Bring your hands down and to the centre.","bandpress":"Loop the band behind your back and push forward. Check it isn't cracked.","pushwide":"Hands wider than your shoulders and body straight.","pushknee":"Knees on the floor and a straight line up to your head. Don't stick your hips out.","chinup":"Palms facing you. Bring your chest to the bar and lower all the way, no swinging.","pullclose":"Chest up. Bring your hands to your upper chest.","straightpull":"Arms almost straight. Bring your hands down to your legs in an arc.","invrow":"Body straight under a fixed bar. Bring your chest to the bar.","shrug":"Lift your shoulders towards your ears and lower slowly. Don't roll them.","backext":"Hips at the edge. Come up until you're straight, without arching further.","birddog":"Stretch the opposite arm and leg without turning your hips. Switch sides.","farmer":"Walk with short steps, shoulders back and core tight.","arnold":"Start with your palms facing you and turn them as you go up.","frontal":"Raise to shoulder height, without swinging.","pressband":"Stand on the band and push up with your core tight.","pressmach":"Back against the pad. Push without snapping your elbows straight.","lateralc":"Raise to shoulder height. Light weight and slow.","upright":"Grip not too narrow. Raise your elbows only to shoulder height.","extrot":"Elbows against your body. Move your hands apart by turning your arms.","apart":"Arms in front. Open the band by squeezing your shoulder blades together.","curlinc":"Back against the bench and arms hanging. Keep your elbows still as you lift.","curlconc":"Elbow resting on your thigh. Lift slowly and squeeze at the top. Switch arms.","preacher":"Arms resting on the pad. Don't snap your elbow straight at the bottom.","curlcable":"Elbows still by your sides. Return slowly.","curlrev":"Palms facing down and wrists straight. Use less weight.","benchclose":"Hands shoulder-width apart and elbows close. Without a spotter, don't go to the limit.","skulldb":"Upper arms still. Lower the dumbbells beside your head.","overcable":"Back to the pulley. Straighten your elbows without moving your upper arms.","overband":"Stand on the band behind you and stretch your arms up.","pushband":"Anchor the band up high. Elbows tucked, straighten fully.","sideplank":"Body in a straight line and hips high. Do both sides.","russian":"Turn your torso, not just your arms. Back straight.","bicycle":"Bring your elbow to the opposite knee, without pulling your neck.","deadbug":"Lower back against the floor. Lower the opposite arm and leg.","hollow":"Lower back against the floor. Raise your legs if it lifts off.","vup":"Raise your arms and legs at the same time and lower with control.","revcrunch":"Bring your knees to your chest and lift your hips slightly.","situp":"Come up with your abs, without pulling your neck or jerking.","heeltap":"Shoulders off the floor. Touch one heel, then the other.","pallof":"Stand side-on to the pulley. Stretch your arms without letting it turn you.","chop":"Diagonally from high to low, turning your torso and hips together.","frontsq":"Elbows high and torso upright. Go as low as your back allows.","sumo":"Feet very wide and toes out. Knees in line with your feet.","bandsq":"Stand on the band and hold it at your shoulders. Lower with control.","stepup":"Use a stable box. Go up by pushing with the top leg.","sidelunge":"Wide step to the side, bend one leg and keep the other straight.","backlunge":"Step back and lower straight down. Switch legs.","wallsit":"Back against the wall and knees at 90 degrees. Breathe.","jumpsq":"Jump gently and land with your knees bent, quietly.","goodm":"Very light weight. Hips back and back straight.","sumodead":"Feet wide and arms inside your legs. Back firm and push the floor away.","rdl1":"Hips square and back flat. Hold on to something if you lose your balance.","swing":"The power comes from your hips, not your arms. Back straight.","legcurls":"Pull your heels back and return slowly.","donkey":"Raise your leg by squeezing your glute, without arching your back.","bridge1":"One leg straight. Lift your hips without letting them tilt.","frog":"Soles of your feet together and knees open. Squeeze at the top.","kickback":"Take your leg back without leaning too far. Hold on to something if you need to.","sideleg":"Raise your leg to the side with your torso straight. Switch sides.","bandwalk":"Band above your knees. Short steps without bringing your feet together.","abduct":"Open your knees with control and return slowly.","adduct":"Bring your knees together with control. Start light.","calfbar":"Rise as high as you can and lower slowly.","calf1":"Rest one hand on the wall. Full range of motion.","calfpress":"Only your ankles move. Knees almost straight.","bench":"Shoulders back and feet planted. Lower the bar to your chest with control. Without a spotter, don't push for the last rep.","benchdb":"Shoulders back and feet planted. Lower until you feel your chest stretch, then press up bringing your hands together.","floor":"Lower until your elbows gently touch the floor, then press.","incline":"Bench at about 30 degrees. Lower slowly, without bouncing.","fly":"Elbows slightly bent the whole time. Bring your hands together in front of your chest.","push":"Body straight from head to heels. Chest close to the floor.","pushinc":"The higher your hands, the easier it is. Check that the support doesn't slip.","pushdec":"Body straight and core tight. The higher your feet, the more the upper chest works.","diam":"Hands together under your chest and elbows close to your body.","pike":"Hips high. Lower your head in front of your hands and push.","dip":"Go down only as far as your shoulder feels comfortable.","benchdip":"Use a bench or chair that won't move. Elbows back, without going too low.","pullup":"Pull your shoulders down first, then bring your chest towards the bar.","pulldown":"Chest up. Bring the bar to your collarbone, pulling with your elbows.","row":"Back straight and leaning forward. Bring the weight towards your navel.","rowdb":"Back straight. Lift your elbows close to your body and squeeze your shoulder blades.","row1":"Rest one hand on a stable bench or chair. Lift your elbow close to your body.","rowc":"Pull towards your stomach and squeeze your shoulder blades without rocking.","rowb":"Loop the band around your feet and pull towards your stomach. Check it isn't cracked.","pullover":"Lower the weight behind your head with your elbows almost straight.","superman":"Raise your chest and legs together, hold for two seconds and lower slowly.","press":"Squeeze your abs and glutes. Press straight up without arching your back.","pressst":"Core tight. Press without arching your back.","pressd":"Back straight. Lower the dumbbells to ear height.","lateral":"Raise to shoulder height, with light weight and no swinging.","lateralb":"Stand on the band and raise to shoulder height, without swinging.","rear":"Torso leaning forward. Open your arms, leading with your elbows.","face":"Bring the rope towards your face, moving your hands apart.","curl":"Elbows still by your sides. Lower slowly.","curld":"Elbows still. Turn your palm up as you lift and lower slowly.","curlh":"Palms facing each other the whole way and elbows still.","curlb":"Stand on the band, keep your elbows still and lower slowly.","pushdown":"Elbows tucked. Straighten fully and return to 90 degrees.","skull":"Upper arms still, only your elbows bend. Lower towards your forehead with control.","overext":"Elbows close to your head. Lower the weight behind you without arching your back.","kick":"Elbow high and still. Straighten your arm fully and return slowly.","plank":"Straight line, abs and glutes tight. Stop if your hips sag.","climb":"Shoulders over your hands. Bring your knee to your chest without raising your hips.","crunch":"On your knees, bring your ribs towards your hips. Don't pull with your arms.","crunchf":"Lift only your shoulders and don't pull your neck.","legsf":"Lower back against the floor. If it lifts off, don't go as low.","legraise":"Raise your legs without swinging and lower slowly.","squat":"Knees in line with your feet and back firm. Push the floor away.","goblet":"Dumbbell against your chest. Lower between your knees with your back straight.","air":"Lower as if you were sitting down and come up pushing the floor away.","legpress":"Lower back always against the pad. Don't lock your knees at the top.","lunge":"Long step and torso upright. Your back knee goes down close to the floor.","lungef":"Long step and torso upright. Your back knee goes down close to the floor.","split":"Back foot on a stable bench or chair. Lower straight down.","legext":"Straighten without jerking, hold for a second and lower slowly.","rdl":"Hips back, back straight and bar close to your legs.","rdldb":"Hips back, back straight and dumbbells close to your legs.","dead":"Bar close to your body and back firm. Push the floor away.","legcurl":"Hips against the bench. Bring your heels towards your glutes.","slide":"Heels on a towel on a smooth floor. Hips high and pull your feet in.","thrust":"Upper back on the bench. Lift your hips and squeeze your glutes.","thrustdb":"Upper back on a stable sofa or bench. Dumbbell on your hips.","bridge":"Push through your heels and squeeze your glutes at the top for two seconds.","calf":"Rise as high as you can, hold for a second and lower slowly.","calff":"Rise as high as you can. On a step you get a longer range.","calfs":"Full range of motion, slowly."};
const LOOK0={quien:'mani',piel:'#c68f6e',pelo:'#2a1a12',corte:'corto',ropa:'#23262d',zapas:'#f2f3f5'};
const IC={dots:'M5 12h.01M12 12h.01M19 12h.01',drag:'M5 8h14M5 12h14M5 16h14',chart:'M4 19h16M6 16l4-5 3 3 5-8',fire:'M12 3c1 3.500 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2.200 1-3.800 2.200-5 .3 1.700 1 2.300 1.800 2.500C10.500 8.500 10.500 5.500 12 3Z',drop:'M12 3.500c3 4 6 6.800 6 10.300a6 6 0 0 1-12 0c0-3.500 3-6.300 6-10.300Z',star:'m12 4 2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.700L7 19l1.100-5.500L4 9.700 9.600 9Z',cup:'M8 4h8v5a4 4 0 0 1-8 0ZM8 6H5a3 3 0 0 0 3.300 4M16 6h3a3 3 0 0 1-3.300 4M12 13v4M8.500 20h7M10 17h4',search:'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM16 16l4 4',shirt:'M8.500 4 4 7l2 4 2-1v10h8V10l2 1 2-4-4.500-3a3.500 3.500 0 0 1-7 0Z',clock:'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM12 8v4l3 2',hoy:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z',plan:'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM4 11h16M8 3v4M16 3v4',food:'M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 3c-2 1-2.500 4-2.500 7 0 2 1 3 2.500 3v8M17 3v18',coach:'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800ZM18.500 16l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8Z',yo:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20c.5-3.500 3.500-5 7-5s6.500 1.500 7 5',l:'m15 5-7 7 7 7',r:'m9 5 7 7-7 7',x:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',minus:'M5 12h14',ok:'m5 12 5 5 9-10',play:'M8 5v14l11-7Z',pause:'M9 5v14M15 5v14',prev:'M18 5v14L8 12ZM6 5v14',next:'M6 5v14l10-7ZM18 5v14',cam:'M4 8h4l2-3h4l2 3h4v11H4ZM12 16.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6',send:'M12 20V5M5 11l7-7 7 7',up:'M12 19V6M6 12l6-6 6 6',moon:'M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10Z',swap:'M4 8h15l-4-4M20 16H5l4 4',home:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z',gym:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',edit:'M4 20h4L19 9l-4-4L4 16Z',info:'M12 11v6M12 7.500v.1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',rot:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5'};
