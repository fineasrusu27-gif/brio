// Figura 3D: maniquí con los músculos esculpidos uno a uno, personajes, posturas de cada ejercicio y material.
const ZONES=Object.fromEntries(Object.entries({ps:'Pectoral superior',pi:'Pectoral',da:'Deltoides anterior',dl:'Deltoides lateral',dp:'Deltoides posterior',bi:'Bíceps',tr:'Tríceps',fo:'Antebrazo',ab:'Recto abdominal',ob:'Oblicuos',se:'Serrato',tp:'Trapecio superior',tm:'Trapecio medio y romboides',es:'Infraespinoso y redondos',la:'Dorsal ancho',lu:'Lumbares',gl:'Glúteo mayor',gm:'Glúteo medio',qu:'Cuádriceps',ad:'Aductores',is:'Isquiotibiales',ge:'Gemelos',so:'Sóleo',ti:'Tibial'}).map(([k,v])=>[k,[v]]));
const STAND={s:[130,48],h:[128,96],a:[130,174]},LIE={s:[105,116],h:[156,118],a:[198,174],pad:[84,130,92,0],az:58},FLOOR={s:[92,164],h:[142,166],a:[178,176],az:60};
// az: giro de cámara (0 de frente, 90 de perfil, 180 de espaldas). gx: separación de manos. fl: apertura de codos. roll: giro de la mano.
const MOVES={
 idle:{...STAND,ab:[[10,9],[13,11]],roll:25,az:0},
 win:{...STAND,ab:[[126,172],[140,160]],roll:25,az:0},
 bench:{...LIE,w:[[114,92],[106,60]],gx:.34,fl:1.6,p:'bar',roll:90},
 benchdb:{...LIE,w:[[114,94],[106,60]],gx:[.34,.2],fl:1.6,p:'db',roll:90},
 floor:{...FLOOR,s:[96,166],w:[[104,140],[98,109]],gx:[.36,.22],fl:1.6,p:'db',roll:90},
 incline:{s:[112,92],h:[146,128],a:[196,174],pad:[96,96,78,47],w:[[126,72],[118,38]],gx:[.34,.2],fl:1.4,p:'db',roll:90,az:52},
 fly:{...STAND,s:[134,49],w:[[124,66],[180,60]],gx:[.6,.06],fl:1,p:'cable',c:[60,30],cx:1.1,az:35},
 push:{s:[[100,122],[100,152]],h:[[148,136],[148,160]],a:222,A:[222,168],w:[100,178],f:-1,toe:[2,8],gx:.3,fl:.9,fix:1,az:62,roll:90,hd:-25,flat:1},
 pushinc:{s:[[112,92],[122,116]],h:[[154,122],[160,138]],A:[222,168],w:[118,140],f:-1,toe:[4,8],gx:.28,fl:.8,fix:1,az:62,roll:90,hd:-20,flat:1,box:[92,142,52,40]},
 pushdec:{s:[[98,122],[100,152]],h:[[148,122],[148,138]],A:[220,124],w:[100,178],f:-1,toe:[4,8],gx:.3,fl:.9,fix:1,az:62,roll:90,hd:-25,flat:1,box:[200,136,56,46]},
 diam:{s:[[100,122],[104,152]],h:[[148,136],[150,160]],A:[222,168],w:[104,178],f:-1,toe:[2,8],gx:.05,fl:.35,fix:1,az:75,roll:90,hd:-25,flat:1},
 pike:{s:[[112,112],[96,150]],h:[[152,86],[146,96]],A:[196,168],w:[90,178],f:-1,toe:[-6,6],gx:.26,fl:.8,fix:1,az:75,roll:90,flat:1},
 dip:{lift:.1,s:[[126,54],[134,84]],h:[[122,104],[118,130]],a:[[104,160],[98,176]],w:[128,112],fix:1,gx:.27,fl:.2,rail:1,az:50,toe:[-4,10]},
 benchdip:{s:[[112,92],[112,120]],h:[[124,140],[124,166]],a:[186,174],w:[104,140],fix:1,gx:.2,fl:.2,box:[66,142,52,40],az:115,flat:2},
 pullup:{lift:.28,s:[[124,72],[112,26]],h:[[125,122],[119,76]],a:[[116,196],[106,149]],w:[132,14],fix:1,gx:.36,fl:.9,top:1,az:155,roll:90,toe:[2,12]},
 pulldown:{s:[130,82],h:[126,132],a:[166,174],pad:[104,146,46,0],w:[[140,26],[142,74]],gx:.34,fl:.9,p:'cable',c:[142,-26],az:150,roll:90},
 row:{s:[160,72],h:[118,94],a:[128,174],w:[[164,126],[142,102]],gx:.27,fl:.35,p:'bar',az:125,roll:90,hd:-20},
 rowdb:{s:[160,72],h:[118,94],a:[128,174],w:[[164,126],[142,100]],gx:.24,fl:.25,p:'db',az:125,hd:-20},
 row1:{s:[160,72],h:[116,92],a:[118,174],w:[[162,126],[138,100]],w2:[178,122],pad:[142,132,92,0],gx:.2,fl:.15,p:'db1',az:125,hd:-15},
 rowc:{s:[[122,92],[112,90]],h:[110,140],a:[182,156],pad:[84,154,56,0],w:[[172,104],[134,114]],gx:.09,fl:.2,p:'cable',c:[292,108],az:140,toe:[5,-12]},
 rowb:{s:[[108,118],[100,118]],h:[104,166],a:[184,172],w:[[158,132],[122,142]],gx:.12,fl:.2,p:'band',c:[190,168],az:140,toe:[5,-12]},
 pullover:{...LIE,w:[[106,60],[52,100]],gx:.06,fl:.5,p:'dbc',az:75,roll:60},
 superman:{s:[[92,168],[90,154]],h:[142,170],A:[[222,172],[218,150]],w:[[38,172],[38,140]],f:-1,toe:[12,2],gx:.2,fl:.1,az:115,bend:[0,-30],hd:-15,sx:.1},
 press:{...STAND,w:[[142,50],[132,-10]],gx:.3,fl:.8,p:'bar',az:35,roll:90},
 pressst:{...STAND,w:[[138,42],[132,-10]],gx:[.36,.2],fl:1.4,p:'db',az:32,roll:90},
 pressd:{s:[126,84],h:[122,134],a:[164,174],pad:[100,148,46,0],w:[[134,78],[128,26]],gx:[.38,.2],fl:1.6,p:'db',az:38,roll:90},
 lateral:{...STAND,ab:[[8,14],[84,80]],p:'db',az:18,roll:20},
 lateralb:{...STAND,ab:[[8,14],[84,80]],p:'band',c:[132,178],az:18,roll:20},
 rear:{s:[162,72],h:[118,94],a:[128,174],w:[[166,122],[158,78]],gx:[.14,.6],fl:.6,p:'db',az:150,hd:-15},
 face:{...STAND,w:[[186,48],[150,32]],gx:[.08,.24],fl:1.6,p:'cable',c:[292,34],az:140,roll:90},
 curl:{...STAND,ua:[2,14],fa:[8,138],gx:.24,p:'bar',az:40,roll:-90},
 curld:{...STAND,ua:[2,14],fa:[8,138],gx:.24,p:'db',az:40,roll:[-20,-90]},
 curlh:{...STAND,ua:[2,14],fa:[8,138],gx:.22,p:'db',az:48,roll:0},
 curlb:{...STAND,ua:[2,14],fa:[8,138],gx:.22,p:'band',c:[134,178],az:40,roll:-80},
 pushdown:{...STAND,s:[136,49],ua:[8,2],fa:[112,10],gx:.1,p:'cable',c:[186,-26],az:120,roll:60},
 skull:{...LIE,ua:[186,192],fa:[180,276],gx:.14,p:'bar',az:80,roll:90},
 overext:{...STAND,ua:[172,176],fa:[268,186],gx:.05,p:'dbc',az:120,roll:60},
 kick:{s:[160,72],h:[118,94],a:[128,174],ua:[-82,-82],fa:[8,-78],gx:.2,p:'db',az:110,hd:-15},
 plank:{s:[[102,140],[102,142]],h:[[150,146],[150,148]],A:[224,168],ua:[0,0],fa:[-88,-88],f:-1,toe:[2,8],gx:.2,az:65,hd:-20},
 climb:{s:[100,124],h:[148,136],A:[222,168],a2:[[214,166],[162,166]],w:[102,178],f:-1,toe:[2,8],fix:1,gx:.24,fl:.2,az:70,roll:90,hd:-25,flat:1},
 crunch:{s:[[140,86],[172,104]],h:[138,134],th:[2,2],sh:[-88,-88],w:[[154,62],[196,104]],gx:.1,fl:.4,bend:[0,50],p:'cable',c:[196,-26],az:60},
 crunchf:{...FLOOR,s:[[92,168],[98,152]],bend:[0,48],w:[[84,160],[92,138]],gx:.14,fl:1.6,az:62},
 legsf:{s:[92,168],h:[142,168],th:[[92,176]],TH:[92,172],SH:[92,176],w:[136,176],gx:.24,az:62},
 legraise:{lift:.25,s:[130,68],h:[128,118],TH:[0,90],SH:[-4,84],w:[132,10],fix:1,gx:.24,top:1,roll:90,az:45},
 squat:{s:[[130,48],[130,92]],h:[[128,96],[97,141]],a:[130,174],w:[[132,50],[136,92]],gx:.36,fl:.2,at:'s',p:'bar',az:48,sx:.2,roll:90},
 goblet:{s:[[130,48],[126,94]],h:[[128,96],[100,142]],a:[130,174],w:[[147,70],[143,116]],gx:.05,fl:.2,p:'dbc',az:42,sx:.22},
 air:{s:[[130,48],[130,94]],h:[[128,96],[98,142]],a:[130,174],w:[[140,102],[188,92]],gx:.12,fl:.2,az:42,sx:.2},
 legpress:{s:[72,104],h:[108,138],a:[[176,92],[146,112]],w:[112,152],pad:[58,112,76,43],plate:1,toe:[7,-13],gx:.3,az:62,sx:.17},
 lunge:{s:[[124,54],[126,86]],h:[[122,102],[124,134]],a:[162,174],a2:[84,166],toe2:[7,8],w:[[126,110],[128,142]],gx:.26,p:'db',az:55},
 lungef:{s:[[124,54],[126,86]],h:[[122,102],[124,134]],a:[162,174],a2:[84,166],toe2:[7,8],w:[[130,96],[132,128]],gx:.17,fl:1.2,az:55,hip:1},
 split:{s:[[126,54],[134,86]],h:[[122,102],[118,132]],a:[158,174],a2:[70,136],toe2:[-10,6],w:[[128,110],[136,140]],gx:.26,p:'db',box:[34,146,54,36],az:55},
 legext:{s:[106,62],h:[116,112],TH:[88,88],SH:[-4,84],w:[112,122],pad:[88,126,60,0],roller:1,gx:.24,az:48},
 rdl:{s:[[130,48],[152,78]],h:[[128,96],[104,98]],a:[130,174],w:[[138,108],[152,134]],gx:.25,p:'bar',az:125,roll:90},
 rdldb:{s:[[130,48],[152,78]],h:[[128,96],[104,98]],a:[130,174],w:[[140,108],[152,134]],gx:.19,p:'db',az:125,roll:90},
 dead:{s:[[130,48],[144,82]],h:[[128,96],[98,118]],a:[130,174],w:[[138,108],[142,150]],gx:.27,p:'bar',az:125,roll:90},
 legcurl:{s:[100,114],h:[150,116],TH:[90,90],SH:[92,192],w:[92,146],f:-1,pad:[80,130,100,0],roller:1,gx:.24,az:120},
 slide:{s:[92,168],h:[140,148],a:[[212,176],[176,176]],w:[136,176],gx:.26,az:105,toe:[5,-12]},
 thrust:{s:[92,110],h:[[132,148],[142,112]],a:[190,174],w:[[126,130],[138,98]],gx:.32,p:'bar',at:'h',box:[44,122,54,60],az:110,roll:90},
 thrustdb:{s:[92,110],h:[[132,148],[142,112]],a:[190,174],w:[[130,128],[142,94]],gx:.1,p:'dbc',at:'h',box:[44,122,54,60],az:110,roll:90},
 bridge:{s:[92,168],h:[[140,170],[144,136]],a:[184,174],w:[136,176],gx:.27,az:112},
 calf:{s:[[130,48],[132,36]],h:[[128,96],[130,84]],a:[[130,174],[132,162]],toe:[[14,5],[13,14]],w:[[132,108],[134,96]],gx:.25,p:'db',az:145},
 calff:{s:[[130,48],[132,36]],h:[[128,96],[130,84]],a:[[130,174],[132,162]],toe:[[14,5],[13,14]],w:[[130,108],[132,96]],gx:.25,az:145},
 calfs:{s:[98,82],h:[102,132],a:[[146,174],[144,164]],toe:[[14,5],[13,14]],w:[134,124],gx:.16,pad:[80,146,50,0],roller:2,az:110}};
// Segunda tanda. tw: giro del tronco. wx: manos hacia un lado. roll3, dx, dy: vuelca o desplaza todo el cuerpo. cu: hombros arriba. sx2, w2x: pierna y mano derechas
Object.assign(MOVES,{
 benchclose:{...MOVES.bench,gx:.13,fl:.35,w:[[114,92],[114,62]],az:62},
 inclinebar:{...MOVES.incline,gx:.32,p:'bar'},
 flydb:{...LIE,w:[[106,64],[106,110]],gx:[.14,.68],fl:1,p:'db',roll:60},
 chestpress:{s:[120,80],h:[118,132],a:[164,174],pad:[98,148,46,0],w:[[140,92],[180,88]],gx:[.32,.22],fl:1.5,p:'cable',c:[84,90],cx:.42,roll:90,az:40},
 pecdeck:{s:[120,80],h:[118,132],a:[164,174],pad:[98,148,46,0],w:[[136,82],[172,82]],gx:[.6,.07],fl:1,p:'cable',c:[92,82],cx:.7,az:30},
 crossover:{...STAND,s:[136,50],w:[[122,50],[172,96]],gx:[.6,.06],fl:1,p:'cable',c:[70,-20],cx:1.1,az:32},
 bandpress:{...STAND,s:[134,49],w:[[148,68],[190,62]],gx:[.3,.14],fl:1.3,p:'band',c:[116,62],cx:.22,roll:90,az:40},
 pushwide:{...MOVES.push,gx:.46,fl:1.2},
 pushknee:{s:[[106,126],[106,152]],h:[[138,151],[132,163]],A:[[206,160],[206,164]],w:[106,178],f:-1,gx:.3,fl:.9,fix:1,az:62,roll:90,hd:-20,flat:1,toe:[12,-2]},
 chinup:{...MOVES.pullup,gx:.17,fl:.1,roll:-90,az:35},
 pullclose:{...MOVES.pulldown,gx:.09,fl:.15,w:[[142,26],[146,76]],az:140,roll:0},
 straightpull:{...STAND,s:[142,51],w:[[186,34],[148,108]],gx:.2,fl:.3,p:'cable',c:[216,-26],az:125,roll:90},
 invrow:{s:[[92,146],[96,118]],h:[[136,156],[140,140]],a:[222,172],w:[98,100],fix:1,gx:.32,fl:.7,top:1,roll:90,toe:[5,-12],az:70},
 backext:{s:[[166,132],[178,86]],h:[128,112],a:[78,166],f:1,pad:[112,122,34,0],w:[[164,122],[176,96]],gx:.08,fl:1.2,az:60,toe:[8,8]},
 goodm:{s:[[130,48],[158,82]],h:[[128,96],[106,98]],a:[130,174],w:[[132,50],[160,84]],gx:.36,fl:.2,at:'s',p:'bar',az:125,roll:90},
 birddog:{s:[100,131],h:[150,135],A:[191,174],a2:[[191,174],[231,132]],w:[100,178],w2:[[100,178],[36,130]],f:-1,gx:.18,fl:.2,fix:1,flat:1,az:60,toe:[12,1],hd:-20},
 shrug:{...STAND,w:[[132,110],[132,103]],gx:.24,fl:.2,cu:[-3,20],p:'db',az:155,roll:20},
 upright:{...STAND,w:[[140,106],[142,64]],gx:.11,fl:1.8,p:'bar',az:35,roll:90},
 frontal:{...STAND,ua:[4,88],fa:[8,92],gx:.2,p:'db',az:48,roll:70},
 arnold:{...MOVES.pressd,w:[[146,74],[128,26]],gx:[.12,.2],fl:[1.2][0],roll:[-70,90]},
 pressband:{...STAND,w:[[138,42],[132,-6]],gx:[.32,.2],fl:1.4,p:'band',c:[132,178],az:32,roll:90},
 pressmach:{s:[118,84],h:[116,134],a:[160,174],pad:[96,150,46,0],w:[[128,76],[124,28]],gx:.32,fl:1.5,p:'cable',c:[96,150],cx:.42,az:38,roll:90},
 lateralc:{...STAND,ab:[[-6,2],[84,80]],p:'cable',c:[138,176],cx:.02,az:18,roll:20},
 extrot:{...STAND,w:[[160,94],[156,94]],gx:[.08,.46],fl:.2,p:'band',c:[160,94],cx:0,az:28,roll:0},
 apart:{...STAND,w:[[190,58],[146,58]],gx:[.12,.72],fl:1,p:'band',c:[190,58],cx:0,az:35,roll:70},
 curlinc:{s:[112,92],h:[146,128],a:[196,174],pad:[96,96,78,47],ua:[-4,6],fa:[2,130],gx:.27,p:'db',az:56,roll:[-20,-90]},
 preacher:{s:[124,72],h:[112,122],a:[150,174],pad:[92,136,44,0],ua:[48,48],fa:[56,164],gx:.18,p:'bar',az:62,roll:-90},
 curlcable:{...MOVES.curl,p:'cable',c:[176,176],cx:.05,gx:.2,az:48},
 curlrev:{...MOVES.curl,roll:90},
 curlconc:{s:[146,86],h:[112,130],a:[160,174],pad:[86,144,52,0],ua:[-2,2],fa:[4,128],gx:.14,p:'db1',w:0,az:55,roll:[-20,-90],sx:.24},
 overcable:{...STAND,s:[142,52],a2:[104,170],a:[150,174],ua:[128,132],fa:[232,140],gx:.1,p:'cable',c:[66,40],cx:.02,az:60,roll:60},
 overband:{...STAND,ua:[172,176],fa:[272,186],gx:.08,p:'band',c:[126,178],cx:.08,az:115,roll:60},
 skulldb:{...MOVES.skull,p:'db',roll:0,gx:.18},
 pushband:{...MOVES.pushdown,p:'band',c:[176,-20],cx:.05},
 farmer:{s:[131,48],h:[128,96],a:[[152,172],[106,170]],a2:[[106,170],[152,172]],w:[132,112],gx:.27,fl:.2,p:'db',az:40},
 sideplank:{...STAND,h:[130,96],sx:.05,ab:[[100,104],[104,108]],ab2:[[62,62],[65,65]],roll3:[62,65],dy:.09,az:8,roll:0},
 russian:{s:[104,122],h:[126,164],a:[176,164],w:[142,132],wx:[-.26,.26],tw:[-34,34],gx:.05,fl:.5,p:'dbc',az:35,toe:[6,-6]},
 bicycle:{s:[98,154],h:[140,168],bend:[40,40],a:[[176,126],[222,152]],a2:[[222,152],[176,126]],w:[92,136],gx:.15,fl:1.8,tw:[24,-24],az:62,toe:[8,-8]},
 deadbug:{...FLOOR,s:[92,168],h:[140,168],a:[[180,126],[222,160]],a2:[180,126],w:[92,106],w2:[[92,106],[40,150]],gx:.17,fl:.2,az:62,toe:[4,-10]},
 hollow:{s:[[92,168],[98,156]],h:[140,170],bend:[0,34],a:[[222,170],[220,152]],w:[[38,166],[44,140]],gx:.16,fl:.1,az:65,toe:[10,-3]},
 vup:{s:[[92,168],[108,124]],h:[138,168],bend:[0,30],a:[[222,172],[196,106]],w:[[38,168],[176,108]],gx:.16,fl:.1,az:62,toe:[10,-6]},
 revcrunch:{s:[92,168],h:[[142,168],[136,156]],a:[[176,122],[146,96]],w:[136,176],gx:.24,az:62,toe:[6,-8]},
 situp:{s:[[92,168],[126,118]],h:[140,168],a:[186,174],bend:[0,20],w:[[90,150],[132,104]],gx:.13,fl:1.8,az:62},
 pallof:{...STAND,s:[130,50],w:[[146,72],[186,70]],gx:.04,fl:.9,p:'cable',one:1,c:[150,70],cx:1.3,az:25,sx:.17},
 chop:{...STAND,s:[132,50],w:[[164,34],[168,118]],wx:[.34,-.3],tw:[34,-34],gx:.04,fl:.5,p:'cable',one:1,c:[150,-20],cx:1.2,az:20,sx:.2},
 heeltap:{s:[98,156],h:[140,168],bend:[36,36],a:[178,174],w:[[136,166],[136,166]],tw:[-16,16],wx:[-.16,.16],gx:.27,az:35},
 frontsq:{...MOVES.squat,s:[[130,48],[126,92]],w:[[142,48],[138,92]],gx:.2,fl:.3,at:0,roll:-90},
 sumo:{s:[[130,48],[128,88]],h:[[128,96],[112,136]],a:[130,174],w:[[136,112],[134,150]],gx:.04,fl:.2,p:'dbc',sx:.34,az:28,kn:.9},
 wallsit:{s:[[100,86],[100,88]],h:[[98,136],[98,138]],a:[142,174],w:[[132,132],[132,134]],gx:.13,fl:.2,box:[70,64,17,118],az:55},
 stepup:{s:[[146,72],[164,14]],h:[[128,116],[162,62]],a:[168,140],a2:[[118,174],[160,140]],toe2:[[7,8],[14,5]],w:[[140,130],[164,76]],gx:.26,fl:.2,p:'db',box:[150,146,52,34],az:55},
 sidelunge:{s:[[130,48],[142,82]],h:[[128,96],[110,122]],a:[130,174],sx:[.14,.2],sx2:[.14,.72],dx:[0,.26],w:[[140,72],[154,104]],gx:.05,fl:.6,p:'dbc',az:12,kn:.25},
 backlunge:{...MOVES.lungef,s:[[130,48],[128,86]],h:[[128,96],[126,134]],a:[[130,174],[162,174]],a2:[[130,174],[84,166]],toe2:[[14,5],[7,8]],w:[[136,96],[136,126]]},
 bandsq:{...MOVES.air,w:[[140,46],[138,92]],gx:.22,fl:.4,p:'band',c:[130,178],cx:.16,roll:-90},
 jumpsq:{s:[[130,88],[132,30]],h:[[102,132],[130,78]],a:[[130,174],[130,156]],toe:[[14,5],[12,14]],w:[[104,120],[112,84]],gx:.24,fl:.2,az:45,sx:.17},
 sumodead:{s:[[132,48],[146,80]],h:[[128,96],[106,124]],a:[130,174],w:[[136,108],[140,148]],gx:.12,p:'bar',sx:.34,kn:.8,az:35,roll:90},
 rdl1:{s:[[130,48],[166,88]],h:[[128,96],[120,92]],a:[130,174],a2:[[124,174],[42,94]],toe2:[[14,5],[6,13]],w:[[138,108],[164,142]],gx:.17,p:'db',az:115,roll:90},
 swing:{s:[[156,78],[128,48]],h:[[106,102],[132,96]],a:[130,174],w:[[112,122],[190,58]],gx:.05,fl:.3,p:'dbc',sx:.24,az:60},
 legcurls:{s:[106,62],h:[116,112],TH:[88,88],SH:[72,-14],w:[112,122],pad:[88,126,60,0],roller:1,gx:.24,az:48},
 donkey:{s:[100,131],h:[150,135],A:[191,174],a2:[[191,174],[212,100]],w:[100,178],f:-1,gx:.18,fl:.2,fix:1,flat:1,az:60,toe:[12,1],hd:-20},
 kickback:{...STAND,s:[[134,50],[146,56]],h:[128,97],a:[132,174],a2:[[126,174],[74,146]],toe2:[[14,5],[10,10]],w:[150,98],gx:.2,fl:.2,az:115},
 abduct:{s:[104,82],h:[108,132],a:[154,172],sx:[.1,.42],kn:[.1][0],w:[116,128],gx:.3,pad:[80,146,50,0],az:28},
 adduct:{s:[104,82],h:[108,132],a:[154,172],sx:[.42,.1],kn:.1,w:[116,128],gx:.3,pad:[80,146,50,0],az:28},
 sideleg:{...STAND,sx:.1,sx2:[.12,.62],a2:[[130,174],[130,160]],w:[136,98],gx:.24,fl:.6,az:10,hip:1},
 bandwalk:{s:[134,66],h:[118,112],a:[130,174],sx:[.14,.3],w:[152,92],gx:.05,fl:.7,az:20,kn:.4,kb:1},
 bridge1:{...MOVES.bridge,a:[184,174],a2:[[222,150],[222,112]],toe2:[5,-13]},
 frog:{s:[92,168],h:[[140,170],[144,144]],a:[178,172],sx:.12,kn:1.7,w:[136,176],gx:.27,az:105},
 calfbar:{...MOVES.calf,w:[[132,50],[134,38]],gx:.36,at:'s',p:'bar',fl:.2,roll:90},
 calf1:{...MOVES.calff,a2:[[106,150],[106,140]],toe2:[4,13]},
 calfpress:{...MOVES.legpress,a:[[172,90],[178,86]],toe:[[2,-14],[10,-10]]}
});
const Fig=(()=>{
 const T3=window.THREE;const HOT={value:T3?new T3.Vector3(.93,.07,.36):null};let key,floor,trail,trKey='',R=null,scene,cam,mesh,bones,props={},shadow,sig='',bad=!T3;
 const K=.0108,V=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z),wz=x=>(x-138)*K,wy=y=>(182-y)*K;
 const J={};
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 let hands={},handM,U,headG,shoes={},bodyG,bodyM,PC,near,nearW,LOOK={quien:'mani',piel:'#c68f6e',pelo:'#2a1a12',corte:'corto',ropa:'#23262d',zapas:'#f2f3f5'},lookSig='',shoeM;
 // Esculpe el cuerpo: afina la malla, reparte cada punto a su músculo, corta justo por los bordes y da volumen
 function sculpt(){
  const B=BODY,q=new Uint16Array(bytes(B.p).buffer),n0=q.length/3,X=[],bi=bytes(B.i),bw=bytes(B.w),SK=[],MO=[];
  for(let v=0;v<n0;v++){X.push([0,1,2].map(c=>B.min[c]+q[v*3+c]/65535*(B.max[c]-B.min[c])));SK.push([0,1,2,3].filter(k=>bw[v*4+k]).map(k=>[bi[v*4+k],bw[v*4+k]/255]));MO.push(null)}
  const oi=new Uint16Array(bytes(B.oi).buffer),od=new Int16Array(bytes(B.od).buffer);oi.forEach((v,i)=>MO[v]=[0,1,2].map(c=>od[i*3+c]/32767*.2));
  let T=Array.from(new Uint16Array(bytes(B.t).buffer));
  const mixV=(a,b,t,p)=>{X.push(p||X[a].map((x,c)=>x+(X[b][c]-x)*t));const m={};for(const[k,w]of SK[a])m[k]=w*(1-t);for(const[k,w]of SK[b])m[k]=(m[k]||0)+w*t;SK.push(Object.entries(m).map(([k,w])=>[+k,w]).sort((x,y)=>y[1]-x[1]).slice(0,4));MO.push(MO[a]||MO[b]?[0,1,2].map(c=>(MO[a]?.[c]||0)*(1-t)+(MO[b]?.[c]||0)*t):null);return X.length-1};
  // corta las aristas que diga cut(a,b) y rehace los triángulos
  const split=cut=>{const E=new Map(),e=(a,b)=>{const k=a<b?a*1e6+b:b*1e6+a;let r=E.get(k);if(r===undefined){r=a<b?cut(a,b):cut(b,a);E.set(k,r)}return r},O=[];
   for(let i=0;i<T.length;i+=3){const v=[T[i],T[i+1],T[i+2]],m=[e(v[0],v[1]),e(v[1],v[2]),e(v[2],v[0])],n=m.filter(x=>x>=0).length;
    if(!n)O.push(...v);else if(n===3)O.push(v[0],m[0],m[2],m[0],v[1],m[1],m[2],m[1],v[2],m[0],m[1],m[2]);
    else if(n===1){const k=m.findIndex(x=>x>=0),a=v[k],b=v[(k+1)%3],c=v[(k+2)%3];O.push(a,m[k],c,m[k],b,c)}
    else{const k=m.findIndex(x=>x<0),a=v[k],b=v[(k+1)%3],c=v[(k+2)%3],p=m[(k+1)%3],r=m[(k+2)%3];O.push(p,c,r);O.push(a,b,p,a,p,r)}}T=O};
  const norm=()=>{const N=X.map(()=>[0,0,0]);for(let i=0;i<T.length;i+=3){const a=X[T[i]],b=X[T[i+1]],c=X[T[i+2]],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];for(let k=0;k<3;k++){const m=N[T[i+k]];m[0]+=n[0];m[1]+=n[1];m[2]+=n[2]}}for(const n of N){const l=Math.hypot(...n)||1;n[0]/=l;n[1]/=l;n[2]/=l}return N};
  // punto medio con curvatura (Phong), para que al afinar quede redondo
  for(let r=0;r<3;r++){const N=norm(),lim=[.024,.0155,.0125][r];split((a,b)=>{const A=X[a],C=X[b],d=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],L=Math.hypot(...d);if(L<lim)return-1;const n=N[a],m=N[b],h=d[0]*n[0]+d[1]*n[1]+d[2]*n[2],g=d[0]*m[0]+d[1]*m[1]+d[2]*m[2];return mixV(a,b,.5,A.map((x,c)=>x+d[c]/2+(-h*n[c]+g*m[c])*.125*-1*-1))})}
  // piezas: la misma semilla neutra para todo lo que no es músculo
  const S=B.seeds,ns=S.length;PC=S.map(s=>s[0]);
  const W=p=>{const x=Math.abs(p[0]),o=new Float32Array(ns);for(let i=0;i<ns;i++){const[,r,c]=S[i];let d=9;const n=c.length;if(n===3)d=Math.hypot(x-c[0],p[1]-c[1],p[2]-c[2]);else for(let k=0;k+3<n;k+=3){const ax=c[k],ay=c[k+1],az=c[k+2],bx=c[k+3]-ax,by=c[k+4]-ay,bz=c[k+5]-az,px=x-ax,py=p[1]-ay,pz=p[2]-az,t=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));d=Math.min(d,Math.hypot(px-bx*t,py-by*t,pz-bz*t))}o[i]=r-d}
   let nn=-9;for(let i=0;i<ns;i++)if(PC[i]==='n'){nn=Math.max(nn,o[i]);o[i]=-9}o[N0]=nn;return o};
  const N0=PC.indexOf('n'),top=o=>{let a=0;for(let i=1;i<ns;i++)if(o[i]>o[a])a=i;return a};
  const Ws=X.map(W);let lab=Ws.map(top);
  split((a,b)=>{const la=lab[a],lb=lab[b];if(la===lb)return-1;const A=Ws[a],C=Ws[b],p=A[la]-A[lb],r=C[lb]-C[la];let t=p/(p+r);t=Math.max(.02,Math.min(.98,t));const i=mixV(a,b,t);Ws[i]=W(X[i]);const m=(Ws[i][la]+Ws[i][lb])/2;Ws[i][la]=Ws[i][lb]=m;lab[i]=la;return i});
  const n=X.length;near=new Uint8Array(n*4);nearW=new Float32Array(n*4);const G=new Float32Array(n),Z=new Float32Array(n),M=new Float32Array(n);
  // entre las dos mitades (esternón, columna) también hay surco
  for(let v=0;v<n;v++){const o=Ws[v],id=[...o.keys()].sort((a,b)=>o[b]-o[a]).slice(0,4);id.forEach((k,i)=>{near[v*4+i]=k;nearW[v*4+i]=o[k]});let g=o[id[0]]-o[id[1]];if(id[0]!==N0&&X[v][1]>.85)g=Math.min(g,Math.abs(X[v][0])*1.6);G[v]=g;let a=-9;for(let i=0;i<4;i++)if(id[i]!==N0)a=Math.max(a,o[id[i]]);Z[v]=id.includes(N0)?a-o[N0]:.05}
  const N=norm(),P=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4),mo=new Float32Array(n*3),R0=new Float32Array(n*3);
  for(let v=0;v<n;v++){const p=X[v],hot=Math.max(0,Math.min(1,Z[v]/.012)),h=hot*(.0095*Math.min(1,Math.max(0,G[v])/.03)**.72-.002);for(let c=0;c<3;c++){R0[v*3+c]=p[c];P[v*3+c]=p[c]+N[v][c]*h;mo[v*3+c]=MO[v]?.[c]||0}let t=0;SK[v].forEach(([,w])=>t+=w);SK[v].forEach(([k,w],i)=>{si[v*4+i]=k;sw[v*4+i]=w/t})}
  {const hb=['L','R'].map(S=>[B.bones.indexOf('hand'+S),J['hand'+S],J['knk'+S].clone().sub(J['hand'+S]).normalize()]),fuera=X.map((p,v)=>hb.some(([b,o,d])=>Math.sign(p[0])===Math.sign(o.x)&&(p[0]-o.x)*d.x+(p[1]-o.y)*d.y+(p[2]-o.z)*d.z>.003&&Math.hypot(p[0]-o.x,p[1]-o.y,p[2]-o.z)<.3&&SK[v].some(([k])=>k===b))),O=[];
   for(let i=0;i<T.length;i+=3)if(!(fuera[T[i]]||fuera[T[i+1]]||fuera[T[i+2]]))O.push(T[i],T[i+1],T[i+2]);T=O}
  const g=new T3.BufferGeometry(),at=(k,a,s)=>g.setAttribute(k,new T3.BufferAttribute(a,s));at('position',P,3);at('skinIndex',si,4);at('skinWeight',sw,4);at('aR',R0,3);at('aG',G,1);at('aZ',Z,1);at('aF',new Float32Array(n*2).fill(-.06),2);g.setIndex(n>65535?new T3.BufferAttribute(new Uint32Array(T),1):new T3.BufferAttribute(new Uint16Array(T),1));g.computeVertexNormals();g.morphTargetsRelative=true;g.morphAttributes.position=[new T3.BufferAttribute(mo,3)];
  return g}
 // Piel del maniquí: placas claras, juntas más oscuras y el músculo activo encendido
 const skin=mat=>{mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader='attribute vec3 aR;attribute float aG,aZ;attribute vec2 aF;varying vec3 vR;varying float vG,vZ;varying vec2 vF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aR;vG=aG;vZ=aZ;vF=aF;');
  s.fragmentShader='uniform vec3 uSkin,uCloth,uFeet,uh;uniform float uKind;varying vec3 vR;varying float vG,vZ;varying vec2 vF;float hot;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float px=max(fwidth(vG),.0004),pz=max(fwidth(vZ),.0004);float mus=smoothstep(-pz*.5,pz*.5,vZ);
   vec3 base=uSkin;
   float leg=step(abs(vR.x),.3),hem=mix(.80,.835+.55*max(0.,abs(vR.x)-.07),step(.5,uKind)),cl=leg*smoothstep(hem-.001,hem+.001,vR.y)*(1.-smoothstep(1.004,1.006,vR.y));
   base=mix(base,uCloth,cl);
   base=mix(base,base*.8,(1.-mus)*step(.5,uKind)*(1.-cl));
   float a=smoothstep(-.0003,max(fwidth(vF.x),.0004),vF.x),b=smoothstep(-.0003,max(fwidth(vF.y),.0004),vF.y);
   base=mix(base,mix(uSkin,uh,.6)*.95,b);base=mix(base,uh,a);
   float gr=1.-smoothstep(.0,.0032+px,vG);base*=1.-gr*(.34+.3*max(a,b))*mus;
   diffuseColor.rgb=base;hot=a;`)
  .replace('#include <emissivemap_fragment>',`float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=uh*hot*(.22+.5*fr)+diffuseColor.rgb*fr*.16;`)};mat.customProgramCacheKey=()=>'m';return mat};
 // Zapatilla: secciones de talón a punta, suela blanca y cordones
 function shoe(sd){const G=new T3.Group();shoeM||=[new T3.MeshStandardMaterial({roughness:.7}),new T3.MeshStandardMaterial({color:'#f7f7f7',roughness:.6}),new T3.MeshStandardMaterial({color:'#2a2c31',roughness:.8})];
  const Z=[-.062,-.055,-.03,.01,.05,.09,.13,.17,.2,.222,.232],wd=[.014,.026,.033,.035,.037,.041,.045,.044,.038,.027,.014],hi=[.06,.084,.1,.104,.094,.075,.062,.054,.049,.044,.037],cx=[0,0,0,0,.002,.004,.005,.003,-.001,-.005,-.007];
  const loft=(y0,y1,ex,m)=>{const p=[],id=[],n=22;Z.forEach((z,i)=>{for(let k=0;k<=n;k++){const a=k/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),w=wd[i]+ex,h=y1==null?hi[i]:y1,X=Math.sign(c)*Math.abs(c)**.75*w,Yy=y0+(h-y0)*(.5+.5*Math.sign(s)*Math.abs(s)**.7);p.push(sd*(.196+cx[i]+X*(y1==null?1-.38*Math.max(0,(Yy-.045)/.07):1)),Yy+Math.max(0,z-.17)**2*3,z+(z>.2?ex:z<-.05?-ex:0))}});const N=n+1;for(let i=0;i<Z.length-1;i++)for(let k=0;k<n;k++){const a=i*N+k,b=a+N;sd>0?id.push(a,b,a+1,a+1,b,b+1):id.push(a,a+1,b,a+1,b+1,b)}
   for(const e of[0,Z.length-1]){const c=p.length/3;p.push(sd*(.196+cx[e]),y1==null?hi[e]*.6:(y0+y1)/2,Z[e]);for(let k=0;k<n;k++)(e===0)===(sd>0)?id.push(c,e*N+k,e*N+k+1):id.push(c,e*N+k+1,e*N+k)}
   const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();m.side=T3.DoubleSide;const o=new T3.Mesh(g,m);G.add(o)};
  loft(.014,null,0,shoeM[0]);loft(0,.026,.0045,shoeM[1]);
  for(let i=0;i<5;i++){const z=.062+i*.017,g=new T3.CapsuleGeometry(.0028,.034-i*.001,3,8);g.rotateZ(Math.PI/2);const o=new T3.Mesh(g,shoeM[1]);o.position.set(sd*.2,.093-i*.0078,z);o.rotation.x=.4;G.add(o)}
  return G}
 // Manos: palma y dedos con sus falanges. g cierra sobre la barra, r va relajada y p se apoya plana
 function hand(S,kind){
  const sd=S==='L'?1:-1,W=J['hand'+S],d=J['knk'+S].clone().sub(W).normalize(),ax=V(sd*-.62,.18,.76);ax.addScaledVector(d,-ax.dot(d)).normalize();
  const n=d.clone().cross(ax).normalize();if(n.x*sd>0)n.negate();
  const C=J['knk'+S].clone().lerp(W,.12).add(V(0,-.03,0)),Lc=C.clone().sub(W).dot(d),P=[],I=[],G=new T3.BufferGeometry();
  // En coordenadas de la mano: a lo largo, hacia la palma y hacia el pulgar
  const at=(a,b,c)=>W.clone().addScaledVector(d,a).addScaledVector(n,b).addScaledVector(ax,c),cb=C.clone().sub(W).dot(n),cc=C.clone().sub(W).dot(ax);
  const loft=(R,N=20)=>{const o=P.length/3;for(const[p,ea,eb,A,B]of R)for(let k=0;k<N;k++){const t=k/N*Math.PI*2,c=Math.cos(t),s=Math.sin(t),q=p.clone().addScaledVector(ea,Math.sign(c)*Math.abs(c)**.88*A).addScaledVector(eb,Math.sign(s)*Math.abs(s)**.88*B);P.push(q.x,q.y,q.z)}
   for(let i=0;i<R.length-1;i++)for(let k=0;k<N;k++){const a=o+i*N+k,b=o+i*N+(k+1)%N;I.push(a,b,a+N,b,b+N,a+N)}
   for(const e of[0,R.length-1]){const c=P.length/3;P.push(...R[e][0].toArray());for(let k=0;k<N;k++){const a=o+e*N+k,b=o+e*N+(k+1)%N;e?I.push(c,a,b):I.push(c,b,a)}}};
  // Dedo: sigue los puntos con nudillos algo más gordos y punta redonda
  const dedo=(pts,r0,r1,lado)=>{const cv=new T3.CatmullRomCurve3(pts,false,'centripetal'),R=[],m=26,L=cv.getLength();for(let i=0;i<=m;i++){const u=1-(1-i/m)**1.5,p=cv.getPointAt(u),t=cv.getTangentAt(u),eb=t.clone().cross(lado).normalize(),ea=eb.clone().cross(t).normalize();let r=r0+(r1-r0)*u;for(const k of[.4,.72])r*=1+.07*Math.exp(-(((u-k)/.05)**2));const f=(1-u)*L/r1;if(f<1)r*=Math.sqrt(Math.max(.02,1-(1-f)**2));R.push([p,ea,eb,r,r*.95])}loft(R,14)};
  const T4=[[.0305,.0104,.96],[.0102,.0108,1.05],[-.0102,.0104,1],[-.0298,.0092,.82]];
  if(kind==='p'){const h=PALMA;
   loft([[at(-.001,-.026,.003),ax,d.clone().negate(),.012,.01],[at(-.001,-.018,.003),ax,d.clone().negate(),.0225,.0185],[at(-.001,-.005,.003),ax,d.clone().negate(),.0288,.0232],[at(0,.007,.003),ax,d.clone().negate(),.029,.0232],[at(.002,h*.36,.002),ax,n.clone().sub(d).normalize(),.029,.024],[at(.016,h*.62,0),ax,n.clone().addScaledVector(d,-.35).normalize(),.034,.0235],[at(.038,h*.75,0),ax,n,.039,.0185],[at(.062,h*.82,0),ax,n,.043,.0155],[at(.088,h*.84,0),ax,n,.0435,.013],[at(.1,h*.85,0),ax,n,.04,.0095]],24);
   T4.forEach(([c,r,l],i)=>{const x=.088-Math.abs(i-1)*.004,k=1+(1.5-i)*0,fan=(1.5-i)*.09;dedo([[0,.86],[.026,.82],[.05,.88],[.076*l,.93]].map(([a,b])=>at(x+a*l,h*b,c*1.02+a*fan*3)),r,r*.8,ax)});
   dedo([at(.016,h*.6,.014),at(.036,h*.78,.04),at(.062,h*.88,.062),at(.082,h*.92,.068)],.0135,.0088,n)}
  else{const g=kind==='g',Rb=.017,R1=Rb+.0098,ka=g?Lc-.004:.088,kb=g?cb-R1-.004:-.002;
   loft([[at(-.024,-.001,.003),ax,n,.012,.01],[at(-.017,-.001,.003),ax,n,.022,.0185],[at(-.006,-.001,.003),ax,n,.0282,.0232],[at(.006,-.001,.003),ax,n,.0286,.0225],[at(.02,kb*.35,cc*.3+.001),ax,n,.0285,.0185],[at(ka*.48,kb*.65,cc*.5),ax,n,.0345,.0178],[at(ka*.75,kb*.92,cc*.85),ax,n,.0398,.0165],[at(ka-.008,kb,cc),ax,n,.0405,.0132],[at(ka+.001,kb+.001,cc),ax,n,.0375,.0105],[at(ka+.007,kb+.002,cc),ax,n,.034,.006]],24);
   T4.forEach(([c,r,l],i)=>{const pts=g?[[-28,.98],[8,1.04],[58,1.05],[112,1.04],[178,1.03],[236,1]].map(([a,k])=>{const t=a*Math.PI/180,R=(R1+r-.0098)*k;return at(Lc+Math.sin(t)*R,cb-Math.cos(t)*R,cc+c)}):[[-.016,-.008],[.03,.004],[.055,.017],[.072,.036],[.079,.052]].map(([a,b])=>at(ka-.004-Math.abs(i-1)*.003+a*l,kb+b*l*(1+i*.12),c));dedo(pts,r,r*.84,ax)});
   g?dedo([at(.014,.003,cc+.012),at(.042,cb*.5,cc+.036),at(Lc-.034,cb+.014,cc+.045),at(Lc-.01,cb+.04,cc+.034),at(Lc+.002,cb+.046,cc+.012)],.0135,.0098,n)
    :dedo([at(.012,.003,.012),at(.038,.014,.036),at(.062,.024,.045),at(.084,.033,.043)],.0135,.0092,n)}
  G.setAttribute('position',new T3.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();handM.side=T3.DoubleSide;return new T3.Mesh(G,handM)}
 const PALMA=.05;
 // Cabeza: una forma lisa con mandíbula, cuencas y nariz suaves. off(dir) añade grosor (pelo, máscara, casco)
 const HC=[0,1.648,.052],sst=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 const headP=(d,face)=>{const[x,y,z]=d,lo=Math.max(0,-y),up=Math.max(0,y);let X=x*.087*(1-.3*lo**1.5),Y=y*(y<0?.128:.112),Zz=z*(z>0?.105:.108);
  if(y<0){Zz+=lo*lo*(z>0?.012:.0)+lo*(z<0?-z*.03:0)}if(z>0)Zz*=1-.1*Math.exp(-((x/.5)**2))*(1-up*.6);
  if(z>0&&face){const g=(cx,cy,sx,sy)=>Math.exp(-(((Math.abs(x)-cx)/sx)**2)-(((y-cy)/sy)**2))*z;Zz+=-.011*g(.36,-.02,.2,.13)*face+.013*g(0,-.2,.1,.16)*face+.005*g(.3,.17,.3,.08)*face+.004*g(0,-.52,.2,.07)*face-.003*g(0,-.62,.22,.04)*face}
  if(face>.7){const g=(cx,cy,sx,sy)=>Math.exp(-(((Math.abs(x)-cx)/sx)**2)-(((y-cy)/sy)**2)),F=z>0?sst(0,.45,z):0;ym=y-.45*x*x,m=(cy,sx,sy)=>Math.exp(-((x/sx)**2)-(((ym-cy)/sy)**2));Zz=z*(z>0?.102:.112)+lo*lo*(z>0?.006:0)-lo*lo*(z<0?z*.03:0);X=x*.087*(1+.09*Math.exp(-(((y+.55)/.3)**2))-.12*lo**4);
   Zz+=F*(.0065*g(.27,.2,.22,.075)-.0125*g(.36,.02,.17,.1)+.0045*g(.5,-.17,.17,.15)-.004*g(.62,-.5,.18,.2)
    +.0205*Math.exp(-((x/(.07+.05*sst(.0,-.3,y)))**2))*sst(.2,-.26,y)*(1-sst(-.27,-.37,y))+.0075*g(.1,-.29,.055,.05)
    +.004*g(0,-.52,.26,.16)+.0045*m(-.485,.17,.035)+.0058*m(-.605,.14,.045)-.005*m(-.54,.23,.016)-.0025*g(0,-.4,.03,.05)-.003*g(0,-.7,.18,.045)+.0085*g(0,-.86,.2,.12))}
  return[HC[0]+X,HC[1]+Y,HC[2]+Zz]};
 function shell(face,off,mat,seg=72,mask){const g=new T3.SphereGeometry(1,seg,Math.round(seg*.8)),p=g.attributes.position,w=seg+1,rw=Math.round(seg*.8);let P=[],K=[],N=[];for(let i=0;i<p.count;i++){const d=[p.getX(i),p.getY(i),p.getZ(i)];if(face>.7){const a=Math.atan2(d[0],d[2]),e=a-.6*Math.sin(a),l=Math.hypot(d[0],d[2]);d[0]=Math.sin(e)*l;d[2]=Math.cos(e)*l}const h=headP(d,face),o=off?off(d):0;K.push(mask?mask(d):1);P.push([0,1,2].map(c=>h[c]+d[c]*o))}
  p.array.set(P.flat());g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<p.count;i++)N.push([n.getX(i),n.getY(i),n.getZ(i)]);for(let j=0;j<=rw;j++){const A=N[j*w],B=N[j*w+seg],v=V(A[0]+B[0],A[1]+B[1],A[2]+B[2]).normalize().toArray();N[j*w]=v;N[j*w+seg]=v}
  let id=Array.from(g.index.array);
  if(mask){const k=[],E={},cut=(a,b)=>E[a<b?a+'_'+b:b+'_'+a]??=(()=>{const t=K[a]/(K[a]-K[b]),m=(q)=>q[a].map((x,c)=>x+(q[b][c]-x)*t);P.push(m(P));N.push(m(N));return P.length-1})();
   for(let i=0;i<id.length;i+=3){const v=[id[i],id[i+1],id[i+2]],q=[];for(let c=0;c<3;c++){const a=v[c],b=v[(c+1)%3];if(K[a]>0)q.push(a);if(K[a]>0!==K[b]>0)q.push(cut(a,b))}for(let c=2;c<q.length;c++)k.push(q[0],q[c-1],q[c])}id=k}
  const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(P.flat(),3));G.setAttribute('normal',new T3.Float32BufferAttribute(N.flat(),3));G.setIndex(id);
  const o=new T3.Mesh(G,mat);headG.add(o);return o}
 const mt=(c,r=.5,o={})=>new T3.MeshStandardMaterial({color:new T3.Color(c).convertSRGBToLinear(),roughness:r,...o});
 const ball=(r,x,y,z,m,s)=>{const o=new T3.Mesh(new T3.SphereGeometry(r,28,20),m);o.position.set(x,y,z);if(s)o.scale.set(...s);headG.add(o);return o};
 const tube=(pts,r,m)=>{const o=new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts.map(a=>V(...a))),20,r,8),m);headG.add(o);for(const a of[pts[0],pts.at(-1)])ball(r,...a,m);return o};
 // Punto sobre la cara en (x,y), un poco por delante
 const onFace=(x,y,e=0,face=1)=>{let dx=x/.087,dy=(y-HC[1])/(y<HC[1]?.128:.112);for(let i=0;i<4;i++){const z=Math.sqrt(Math.max(.01,1-dx*dx-dy*dy)),h=headP([dx,dy,z],face);dx+=(x-h[0])/.087;dy+=(y-h[1])/.12}const z=Math.sqrt(Math.max(.01,1-dx*dx-dy*dy));return[x,y,headP([dx,dy,z],face)[2]+e]};
 // Línea del pelo en el espacio de direcciones: alto por delante, patilla y nuca
 const hairline=d=>{const a=Math.atan2(Math.abs(d[0]),d[2])/Math.PI;return a<.24?.5-.1*(a/.24)**3:a<.4?.4-(a-.24)/.16*.55:a<.5?-.15-.1*(a-.4)/.1:-.25-.28*sst(.5,.75,a)};
 const HAIR={
  corto:(d,m)=>.006+.017*sst(.1,.8,d[1])+.0016*Math.sin(d[0]*30+d[2]*18),
  tupe:(d,m)=>.005+.016*sst(.2,.9,d[1])+.034*sst(.35,.75,d[1])*sst(-.1,.6,d[2])+.0022*Math.sin(d[0]*34+Math.sin(d[2]*9)),
  rizado:(d,m)=>.022+.014*sst(.0,.8,d[1])+.0075*Math.sin(d[0]*24)*Math.sin(d[1]*24+1)*Math.sin(d[2]*24),
  rapado:()=>.0022,
  largo:(d,m)=>.012+.014*sst(.1,.9,d[1])+.0022*Math.sin(Math.atan2(d[0],d[2])*22),
  coleta:(d,m)=>.008+.01*sst(.1,.9,d[1])+.0016*Math.sin(d[0]*40)};
 const WHO={mani:{n:'Maniquí',s:'#cdc9c1',c:'#8f8b85',z:'#cdc9c1',k:1,r:.52},robot:{n:'Robot',s:'#5d636e',c:'#3a3e47',z:'#2b2e35',k:1,r:.42,m:.3},dibujo:{n:'Dibujo',k:0,r:.62},ninja:{n:'Ninja',s:'#3f424c',c:'#2b2d35',z:'#1d1f25',k:0,r:.8},alien:{n:'Alien',s:'#8fd18a',c:'#3c4a63',z:'#3c4a63',k:1,r:.42},lucha:{n:'Luchador',k:0,r:.6}};
 let neckM;function heads(){for(const c of[...headG.children]){headG.remove(c);c.traverse(o=>o.geometry&&o.geometry.dispose())}
  const w=LOOK.quien in WHO?LOOK.quien:'mani',q=WHO[w],ac=new T3.Color(...HOT.value.toArray()),glow=mt('#000',.4,{emissive:ac,emissiveIntensity:1.1}),body=mt(q.s||LOOK.piel,q.r,{metalness:q.m||0}),ink=mt('#15151a',.25),white=mt('#ffffff',.35);
  if(w==='mani'){shell(1,0,body,150);const dk=mt('#8d8780',.6),eye=mt('#f4f2ee',.22),iris=mt('#3a3532',.15);body.side=T3.DoubleSide;
   for(const s of[-1,1]){const p=onFace(s*.0315,1.6515,-.0045),c=[p[0],p[1],p[2]];ball(.0132,...c,eye,[1.08,.92,.9]);const i=ball(.0074,c[0]+s*.0006,c[1]-.0008,c[2]+.0088,iris,[1,1,.5]);ball(.0017,c[0]+.0022,c[1]+.0028,c[2]+.0126,white);
    const lid=(a,b,e)=>{const o=new T3.Mesh(new T3.SphereGeometry(.0146,28,14,0,Math.PI*2,a,b),body);o.position.set(...c);o.scale.set(1.1,.95,.93);o.rotation.x=e;o.rotation.z=s*-.1;headG.add(o);if(!a){const g=new T3.TorusGeometry(.0147*Math.sin(b),.00085,8,40,Math.PI);g.rotateX(Math.PI/2);g.translate(0,.0147*Math.cos(b),0);const l=new T3.Mesh(g,dk);l.position.copy(o.position);l.scale.copy(o.scale);l.rotation.copy(o.rotation);headG.add(l)}};lid(0,1.15,.2);lid(2.02,1.12,.12);
    tube([onFace(s*.0165,1.6725,.0002),onFace(s*.032,1.6752,.0004),onFace(s*.0485,1.669,0)],.0027,dk);
    // Oreja: borde, hueco y lóbulo
    const G=new T3.Group();G.position.set(s*.0865,1.64,.038);G.rotation.set(-.12,s*.42,s*-.1);headG.add(G);const add=(g,x,y,z,sx,sy,sz,m=body)=>{const o=new T3.Mesh(g,m);o.position.set(s*x,y,z);o.scale.set(sx,sy,sz);G.add(o);return o};
    add(new T3.SphereGeometry(.02,24,18),.001,0,0,.32,1.45,.95);const t=add(new T3.TorusGeometry(.0185,.0042,10,36,4.5),.0055,.004,-.001,1,1.35,.9);t.rotation.set(.35,-Math.PI/2,0);t.scale.set(.85,1.35,1);add(new T3.SphereGeometry(.0075,16,12),.005,-.023,.003,.7,1.05,.95);add(new T3.SphereGeometry(.0055,14,10),.0055,-.004,.013,.7,1.2,.7)}}
  if(w==='robot'){shell(0,d=>.004+.003*sst(.2,.24,Math.abs(d[1]-.02)),body);
   shell(0,()=>.0085,mt('#07080b',.12,{metalness:.3}),90,d=>1-Math.abs(Math.atan2(d[0],d[2])/1.12)**5-Math.abs((d[1]+.02)/.3)**5);
   for(const s of[-1,1]){const o=ball(.011,...onFace(s*.031,1.65,.0085,0),glow,[1,1.55,.35]);o.rotation.y=s*.3;const c=new T3.Mesh(new T3.CylinderGeometry(.027,.03,.02,28),mt('#22252c',.4,{metalness:.5}));c.rotation.z=Math.PI/2;c.position.set(s*.093,1.645,.05);headG.add(c);const r=new T3.Mesh(new T3.CylinderGeometry(.013,.013,.023,24),glow);r.rotation.z=Math.PI/2;r.position.copy(c.position);r.position.x+=s*.0015;headG.add(r)}}
  if(w==='dibujo'||w==='lucha'){const sk=mt(LOOK.piel,.62),lip=mt(new T3.Color(LOOK.piel).multiply(new T3.Color('#a8584e')),.6);shell(.55,0,sk);
   for(const s of[-1,1]){const p=onFace(s*.034,1.65,-.006,.55);const e=ball(.0185,...p,white,[.92,1.12,.62]);e.rotation.y=s*.28;const i=ball(.0118,p[0]-s*.001,p[1]-.001,p[2]+.0085,ink,[.92,1.12,.45]);i.rotation.y=s*.2;ball(.0034,p[0]+.003,p[1]+.005,p[2]+.0122,white);
    if(w==='dibujo'){const br=mt(LOOK.pelo,.8);tube([onFace(s*.015,1.683,.003,.55),onFace(s*.034,1.6905,.004,.55),onFace(s*.055,1.682,.002,.55)],.0042,br)}
    if(w==='dibujo')ball(.019,s*.088,1.64,.045,sk,[.45,1.25,.85])}
   tube([onFace(-.02,1.583,.0005,.55),onFace(-.008,1.5775,.001,.55),onFace(.01,1.578,.001,.55),onFace(.022,1.586,.0005,.55)],.0024,lip);
   if(w==='dibujo'){const C=HAIR[LOOK.corte]?LOOK.corte:'corto',f=HAIR[C],hm=mt(LOOK.pelo,.72);const e=d=>d[1]-hairline(d)+(C==='largo'&&d[2]<.25?.55:0);shell(0,d=>Math.max(.0016,Math.min(1,.2+e(d)*6)*f(d)),hm,110,e);
    if(C==='coleta'){ball(.02,0,1.7,-.075,mt('#000',.5,{emissive:ac,emissiveIntensity:.8}),[1,1,.7]);for(let i=0;i<7;i++)ball(.03-.0028*i,0,1.7-.026*i,-.095-.016*Math.sin(i*.55),hm,[.9,1.15,.8])}
    if(C==='largo')for(let i=-3;i<=3;i++)ball(.034,i*.021,1.545-.006*Math.abs(i),-.035+.004*i*i,hm,[.8,1.7,.7])}
   else{const eye=d=>((Math.abs(d[0])-.4)/.26)**2+((d[1]-.02)/.19)**2,out=d=>1-((Math.abs(d[0])-.42)/.44)**2-((d[1]-.06)/.38)**2,mo=d=>(d[0]/.36)**2+((d[1]+.58)/.15)**2,fr=d=>d[2]>0;
    shell(.4,()=>.005,mt('#f3f0ea',.45),110,d=>fr(d)?Math.min(eye(d)-1,mo(d)-1,.5):.5);
    shell(.4,()=>.0072,glow,110,d=>fr(d)?Math.min(eye(d)-1,out(d)):-1);shell(.4,()=>.0076,glow,110,d=>Math.min(.11+.06*d[1]-Math.abs(d[0]),d[1]-.36));}}
  if(w==='ninja'){const cl=mt('#24262e',.85);shell(.5,0,mt(LOOK.piel,.6));shell(.5,d=>.007+.0012*Math.sin(d[1]*26+d[0]*7),cl,110,d=>d[2]>0?Math.min(.5,(Math.abs(d[0])/.8)**4+(Math.abs(d[1]-.02)/.17)**4-1):.5);
   const band=mt('#000',.6,{emissive:ac,emissiveIntensity:.75});shell(.3,()=>.0115,band,110,d=>.13-Math.abs(d[1]-.36-.05*d[2]));
   for(const s of[-1,1]){const p=onFace(s*.034,1.65,-.004,.5);const e=ball(.0165,...p,white,[1.05,.72,.55]);e.rotation.z=s*.22;ball(.0095,p[0]-s*.001,p[1],p[2]+.0065,ink,[1,1,.45]);tube([onFace(s*.014,1.664,.005,.5),onFace(s*.052,1.677,.004,.5)],.0036,ink);
    tube([[s*.008,1.69,-.062],[s*.03,1.665,-.1],[s*.022,1.62,-.125],[s*.045,1.57,-.13]],.0085,band)}ball(.017,0,1.69,-.066,band)}
  if(w==='alien'){shell(.25,d=>.018*sst(.1,.9,d[1])+.004,body);for(const s of[-1,1]){const p=onFace(s*.042,1.655,-.008,.25);const e=ball(.029,...p,mt('#0b0c12',.08),[.82,1.25,.6]);e.rotation.z=s*-.42;e.rotation.y=s*.38;ball(.0045,p[0]-s*.003+.002,p[1]+.012,p[2]+.0125,white);const a=[[s*.035,1.76,.05],[s*.055,1.81,.055],[s*.07,1.835,.07]];tube(a,.005,body);ball(.0135,...a[2],glow)}tube([onFace(-.014,1.576,.004,.25),onFace(0,1.572,.004,.25),onFace(.014,1.576,.004,.25)],.0022,mt('#3b6b3f',.6))}
  headG.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 }
 function dress(){const k=JSON.stringify(LOOK)+HOT.value.toArray();if(k===lookSig)return;lookSig=k;const w=LOOK.quien in WHO?LOOK.quien:'mani',q=WHO[w];
  U.uSkin.value.set(q.s||LOOK.piel).convertSRGBToLinear();U.uCloth.value.set(q.c||LOOK.ropa).convertSRGBToLinear();U.uKind.value=q.k;bodyM.roughness=q.r;bodyM.metalness=q.m||0;neckM.material.color.copy(U.uSkin.value);neckM.material.roughness=q.r;neckM.material.metalness=q.m||0;handM.color.copy(U.uSkin.value).multiplyScalar(q.k?.9:1);handM.roughness=q.r;handM.metalness=q.m||0;shoeM[0].color.set(q.z||LOOK.zapas).convertSRGBToLinear();shoeM[1].color.set(w==='mani'?'#c9c5bd':w==='dibujo'||w==='lucha'?'#f7f7f7':q.c).convertSRGBToLinear();heads()}
 function init(){
  for(const k in BODY.joints)J[k]=V(...BODY.joints[k]);
  U={uSkin:{value:new T3.Color()},uCloth:{value:new T3.Color()},uFeet:{value:new T3.Color()},uKind:{value:0},uh:HOT};
  const g=bodyG=sculpt();
  bones=BODY.bones.map(()=>{const b=new T3.Bone();b.matrixAutoUpdate=false;return b});
  bodyM=skin(new T3.MeshStandardMaterial({roughness:.5,metalness:0}));
  mesh=new T3.SkinnedMesh(g,bodyM);mesh.frustumCulled=false;mesh.updateMorphTargets();mesh.bindMode='detached';mesh.bind(new T3.Skeleton(bones,bones.map(()=>new T3.Matrix4())),new T3.Matrix4());
  scene=new T3.Scene();scene.add(mesh);headG=new T3.Group();headG.matrixAutoUpdate=false;scene.add(headG);
  handM=new T3.MeshStandardMaterial({roughness:.55});for(const S of['L','R'])for(const k of['g','r','p']){const o=hand(S,k);o.matrixAutoUpdate=false;o.visible=false;scene.add(o);hands[k+S]=o}
  for(const S of['L','R']){const o=shoe(S==='L'?1:-1);o.matrixAutoUpdate=false;scene.add(o);shoes[S]=o}
  {const g=new T3.CylinderGeometry(.056,.063,.13,40,8);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setXYZ(i,p.getX(i)*(1+.12*Math.max(0,-y/.065)**2),y+1.525,p.getZ(i)*1.02+.036+(y+.065)*.09)}g.computeVertexNormals();neckM=new T3.Mesh(g,new T3.MeshStandardMaterial());neckM.matrixAutoUpdate=false;scene.add(neckM)}
  scene.position.y=0;scene.add(new T3.HemisphereLight('#ffffff','#4b4a50',.62));
  const L=(c,i,x,y,z)=>{const l=new T3.DirectionalLight(c,i);cam.add(l);l.position.set(x,y,z);cam.add(l.target);l.target.position.set(0,0,-4)};
  cam=new T3.PerspectiveCamera(26,1,.1,30);scene.add(cam);L('#eaf0ff',1.5,3.4,2.2,-8.5);L('#ffffff',.9,-3.6,1.2,-8.5);L('#fff',.16,1.8,0,1);
  key=new T3.DirectionalLight('#fff6ec',1.45);key.castShadow=true;key.shadow.mapSize.set(640,640);key.shadow.radius=2.4;key.shadow.bias=-.0012;key.shadow.normalBias=.018;{const k=key.shadow.camera;k.left=k.bottom=-1.55;k.right=k.top=1.55;k.near=.5;k.far=9}scene.add(key,key.target);
  floor=new T3.Mesh(new T3.PlaneGeometry(9,9),new T3.ShadowMaterial({opacity:.2,color:'#000'}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);trail=new T3.Group();scene.add(trail);
  const metal=new T3.MeshStandardMaterial({color:'#c9ccd1',roughness:.28,metalness:.45}),dark=new T3.MeshStandardMaterial({color:'#17181b',roughness:.48}),grey=new T3.MeshStandardMaterial({color:'#3b3d43',roughness:.42,metalness:.2});
  const cyl=(r,h,m)=>{const g=new T3.CylinderGeometry(r,r,h,28);g.rotateZ(Math.PI/2);return new T3.Mesh(g,m)};
  const add=(n,o)=>{props[n]=o;o.visible=false;scene.add(o);return o};
  const bar=add('bar',new T3.Group());bar.add(cyl(.013,1.5,metal));for(const s of[-1,1])for(const[r,w,x,m]of[[.2,.035,.6,dark],[.15,.03,.635,grey],[.04,.05,.57,metal]]){const c=cyl(r,w,m);c.position.x=s*x;bar.add(c)}
  for(const n of['dbL','dbR','dbc']){const d=add(n,new T3.Group());d.add(cyl(.014,.16,metal));for(const s of[-1,1])for(const[r,w,x]of[[.052,.05,.085],[.042,.03,.122]]){const c=cyl(r,w,dark);c.position.x=s*x;d.add(c)}}
  add('pad',new T3.Mesh(new T3.BoxGeometry(.3,.075,1),dark));for(const n of['leg1','leg2'])add(n,new T3.Mesh(new T3.BoxGeometry(.26,1,.05),metal));
  add('box',new T3.Mesh(new T3.BoxGeometry(.62,1,1),new T3.MeshStandardMaterial({color:'#26272b',roughness:.7})));
  add('plate',new T3.Mesh(new T3.BoxGeometry(.62,.72,.05),grey));add('top',cyl(.017,1.3,metal));add('roller',cyl(.05,.5,dark));for(const n of['railL','railR']){const g=new T3.CylinderGeometry(.018,.018,.7,16);g.rotateX(Math.PI/2);add(n,new T3.Mesh(g,metal))}
  for(const n of['cabL','cabR']){const g=new T3.CylinderGeometry(.006,.006,1,8);g.rotateX(Math.PI/2);add(n,new T3.Mesh(g,new T3.MeshStandardMaterial({color:'#8c9098',roughness:.6})))}
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
  shadow=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.004;scene.add(shadow);
  R=new T3.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setClearColor(0,0);R.outputEncoding=T3.sRGBEncoding;R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=.86;R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFShadowMap;
  scene.traverse(o=>{if(o.isMesh&&o!==floor&&o!==shadow){o.castShadow=true;o.receiveShadow=true}});
 }
 // Cada vértice guarda sus cuatro piezas más cercanas; al estar los bordes justo en vértices, el color sale con el filo limpio
 function paint(prim,sec){
  const k=prim+'|'+sec;if(k===sig)return;sig=k;const at=bodyG.attributes.aF,A=at.array,on=PC.map(id=>prim.includes(id)?1:sec.includes(id)?2:0);
  for(let v=0;v<A.length/2;v++){let a=-9,b=-9,c=-9;for(let i=v*4;i<v*4+4;i++){const o=on[near[i]],w=nearW[i];if(o===1){if(w>a)a=w}else if(o===2){if(w>b)b=w}else if(w>c)c=w}
   A[v*2]=a<-8?-.03:Math.min(.03,a-Math.max(b,c));A[v*2+1]=b<-8?-.03:Math.min(.03,b-Math.max(a,c))}
  at.needsUpdate=true;
 }
 // Orientación a partir de dirección del hueso y de su cara frontal
 const basis=(d,f)=>{const a=d.clone().normalize(),h=a.clone().cross(f).normalize(),b=h.clone().cross(a);return new T3.Matrix4().makeBasis(a,b,h)};
 const turn=(d0,f0,d1,f1)=>basis(d1,f1).multiply(basis(d0,f0).transpose());
 const q=m=>new T3.Quaternion().setFromRotationMatrix(m);
 const M={},HS=T3?new T3.Matrix4().makeTranslation(0,1.55,.04).multiply(new T3.Matrix4().makeScale(1.1,1.1,1.1)).multiply(new T3.Matrix4().makeTranslation(0,-1.55,-.04)):0;
 const put=(n,rot,at,rest)=>{const m=new T3.Matrix4().makeRotationFromQuaternion(rot),o=rest.clone().applyMatrix4(m);m.setPosition(at.x-o.x,at.y-o.y,at.z-o.z);M[n]=m;bones[BODY.bones.indexOf(n)].matrixWorld.copy(m);return m};
 const slerp=(a,b,t)=>a.clone().slerp(b,t);
 const ik=(p,t,l1,l2,pole)=>{const d=t.clone().sub(p);let L=d.length();d.normalize();const c=Math.min(L,l1+l2-.004),x=(l1*l1-l2*l2+c*c)/(2*c),y=Math.sqrt(Math.max(0,l1*l1-x*x)),o=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return[p.clone().addScaledVector(d,x).addScaledVector(o,y),p.clone().addScaledVector(d,c),o]};
 function pose(m,t){
  const L=(a,b)=>a+(b-a)*t,num=v=>Array.isArray(v)?L(v[0],v[1]):v,pt=v=>Array.isArray(v[0])?[L(v[0][0],v[1][0]),L(v[0][1],v[1][1])]:v,p3=(v,x=0)=>V(x,wy(v[1]),wz(v[0])),ang=a=>V(0,-Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180));
  const f=m.f||1,s=p3(pt(m.s)),h=p3(pt(m.h)),u=s.clone().sub(h).normalize(),fr=V(0,-u.z,u.y).multiplyScalar(f),lat=u.clone().cross(fr);
  // Mano plana: apoya justo en el suelo o en el banco, y si el brazo no llega, el cuerpo baja lo que falta
  const suelo=S=>{const w=pt(S==='R'&&m.w2?m.w2:m.w);return wy(w[1])-(m.box&&Math.abs(m.box[1]-w[1])<6?2:4)*K};
  if(m.flat){const w=p3(pt(m.w)),l=J.uaL.distanceTo(J.faL)+J.faL.distanceTo(J.handL)-.012,a=Math.abs(num(m.gx??.2)-Math.abs(J.uaL.x)),b=w.z-s.z,cae=Math.max(0,s.y-(suelo('L')+.0565+Math.sqrt(Math.max(0,l*l-a*a-b*b))));s.y-=cae;h.y-=cae}
  const base=q(new T3.Matrix4().makeBasis(lat,u,fr)),bend=num(m.bend||0)*Math.PI/180,rx=a=>base.clone().multiply(new T3.Quaternion().setFromAxisAngle(V(1,0,0),a)),tw=num(m.tw||0)*Math.PI/180,ry=k=>new T3.Quaternion().setFromAxisAngle(V(0,1,0),tw*k);
  const hipMid=J.thL.clone().add(J.thR).multiplyScalar(.5);
  put('pelvis',rx(-bend*.35),h,hipMid);
  const chain=(n,par,a,k)=>put(n,rx(a).multiply(ry(k)),J[n].clone().applyMatrix4(M[par]),J[n]);
  chain('sp1','pelvis',-bend*.1,.3);chain('sp2','sp1',bend*.25,.65);chain('sp3','sp2',bend*.65,1);
  // Si las manos están fijas en el suelo o la barra, el cuerpo se ajusta para que los hombros lleguen a su sitio
  const sm=J.uaL.clone().add(J.uaR).multiplyScalar(.5).applyMatrix4(M.sp3),off=s.clone().sub(sm);
  if(m.fix)for(const n of['pelvis','sp1','sp2','sp3']){M[n].premultiply(new T3.Matrix4().makeTranslation(0,off.y,off.z));bones[BODY.bones.indexOf(n)].matrixWorld.copy(M[n])}
  const chest=rx(bend*.65).multiply(ry(1)),hd=(m.hd||0)*Math.PI/180;put('neck',rx(bend*.75+hd*.5).multiply(ry(.8)),J.neck.clone().applyMatrix4(M.sp3),J.neck);put('head',rx(bend*.8+hd).multiply(ry(.7)),J.head.clone().applyMatrix4(M.neck),J.head);
  const out={Q:{},K:{},A:{},ax:{},f:fr,lat,h,pts:[]},dn=u.clone().negate();
  for(const S of['L','R']){
   const sd=S==='L'?1:-1,side=lat.clone().multiplyScalar(sd),uaR=J['ua'+S],faR=J['fa'+S],haR=J['hand'+S],l1=uaR.distanceTo(faR),hl=m.flat?0:.075,l2=faR.distanceTo(haR)+hl;
   put('clav'+S,chest,J['clav'+S].clone().applyMatrix4(M.sp3),J['clav'+S]);let p=uaR.clone().applyMatrix4(M['clav'+S]),E,Q,pole;
   const gx=num(m.gx??.2),tgt=()=>{const w=p3(pt(S==='R'&&m.w2?m.w2:m.w));w.addScaledVector(lat,(S==='R'&&m.w2x!=null?-num(m.w2x):sd*gx)+num(m.wx||0));if(!m.fix)w.sub(off);if(m.flat)w.y=suelo(S)+.0565;return w};
   const solve=()=>{
    if(m.ab){const AB=S==='R'&&m.ab2||m.ab,a=L(AB[0][0],AB[1][0])*Math.PI/180,b=L(AB[0][1],AB[1][1])*Math.PI/180,dir=a=>side.clone().multiplyScalar(Math.sin(a)).addScaledVector(u,-Math.cos(a)).addScaledVector(fr,.22).normalize();E=p.clone().addScaledVector(dir(a),l1);Q=E.clone().addScaledVector(dir(b),l2);pole=fr.clone().negate().addScaledVector(u,.3)}
    else if(m.ua){const d1=ang(num(m.ua)).addScaledVector(side,(gx-.2)*1.2).normalize();E=p.clone().addScaledVector(d1,l1);const d2=ang(num(m.fa)).addScaledVector(side,(gx-.2)*.9).normalize();Q=E.clone().addScaledVector(d2,l2);pole=fr.clone().negate()}
    else{const w=tgt(),d=w.clone().sub(p),n2=V(0,d.z,-d.y);if(n2.length()<.05)n2.copy(fr);n2.normalize().multiplyScalar(f);pole=n2.clone().negate().addScaledVector(side,m.fl??.3);[E,Q,pole]=ik(p,w,l1,l2,pole)}};
   solve();const el=Math.acos(Math.max(-1,Math.min(1,E.clone().sub(p).normalize().dot(dn))));const up=Math.max(0,el-1.05)*.3+num(m.cu||0)*Math.PI/180;
   if(up>.01){put('clav'+S,chest.clone().multiply(new T3.Quaternion().setFromAxisAngle(V(0,0,1),sd*up)),J['clav'+S].clone().applyMatrix4(M.sp3),J['clav'+S]);p=uaR.clone().applyMatrix4(M['clav'+S]);solve()}
   const d1=E.clone().sub(p).normalize(),d2=Q.clone().sub(E).normalize(),front=d2.clone().addScaledVector(d1,-d2.dot(d1)).addScaledVector(pole.clone().normalize(),-.12);
   const z=V(0,0,1),r1=faR.clone().sub(uaR).normalize(),r2=haR.clone().sub(faR).normalize(),rf=r2.clone().addScaledVector(r1,-r2.dot(r1));
   const Ru=q(turn(r1,rf,d1,front)),hingeR=r1.clone().cross(rf).normalize(),hinge=hingeR.clone().applyQuaternion(Ru),f2=hinge.clone().cross(d2);
   const Rf=q(turn(r2,hingeR.clone().cross(r2),d2,f2)),roll=num(m.roll||0)*Math.PI/180*sd,tw=a=>new T3.Quaternion().setFromAxisAngle(d2,a).multiply(Rf);
   put('ua'+S,Ru,p,uaR);const cq=q(M['clav'+S]);put('sho'+S,slerp(cq,Ru,.45),p,uaR);put('fa'+S,tw(roll*.15),E,faR);put('fw'+S,tw(roll*.6),J['fw'+S].clone().applyMatrix4(M['fa'+S]),J['fw'+S]);
   const wr=E.clone().addScaledVector(d2,l2-hl);let Rh=tw(roll);
   if(m.flat){const hd0=J['knk'+S].clone().sub(haR).normalize(),ax0=V(sd*-.62,.18,.76).normalize(),pn=hd0.clone().cross(ax0);if(pn.y>0)pn.negate();Rh=q(turn(hd0,pn,V(0,0,Math.sign(u.z||1)*(m.flat===2?-1:1)).addScaledVector(side,-.12).normalize(),V(0,-1,0)))}
   put('hand'+S,Rh,wr,haR);
   const grip=J['knk'+S].clone().lerp(haR,.12).add(V(0,-.03,-.0)).applyMatrix4(M['hand'+S]);out.Q[S]=grip;
   // eje del agarre: línea de nudillos en reposo
   out.ax[S]=V(sd*-.62,.18,.76).normalize().applyQuaternion(Rh);
   // piernas
   const thR=J['th'+S],shR=J['sh'+S],ftR=J['foot'+S],a1=thR.distanceTo(shR),a2=shR.distanceTo(ftR),hp=thR.clone().applyMatrix4(M.pelvis),sx=num(S==='R'&&m.sx2||m.sx||.135);let Kn,An,kp;
   if(m.TH||m.sh){const d=ang(num(m.TH||m.th)),e=ang(num(m.SH||m.sh));Kn=hp.clone().addScaledVector(d,a1);An=Kn.clone().addScaledVector(e,a2);kp=V(0,d.z,-d.y).multiplyScalar(f)}
   else{const sp=S==='R'&&m.a2?m.a2:(m.A||m.a),w=p3(pt(sp)).addScaledVector(lat,sd*sx),d=w.clone().sub(hp),n2=V(0,d.z,-d.y).normalize().multiplyScalar(f);[Kn,An,kp]=ik(hp,w,a1,a2,n2.addScaledVector(side,m.kn??(sx>.16?.35:.08)))}
   const e1=Kn.clone().sub(hp).normalize(),e2=An.clone().sub(Kn).normalize(),g1=shR.clone().sub(thR).normalize(),g2=ftR.clone().sub(shR).normalize();
   const Rt=q(turn(g1,z,e1,kp)),hr=g1.clone().cross(z).normalize(),hk=hr.clone().applyQuaternion(Rt),Rs=q(turn(g2,hr.clone().cross(g2),e2,hk.clone().cross(e2)));
   put('th'+S,Rt,hp,thR);put('hip'+S,slerp(q(M.pelvis),Rt,.5),hp,thR);put('sh'+S,Rs,Kn,shR);
   let fd;const ts=S==='R'&&m.toe2||m.toe;if(ts){const v=pt(ts);fd=V(0,-v[1],v[0]).normalize()}else if((m.TH||m.sh)&&!m.ft)fd=V(0,-e2.z*-1,e2.y*-1).multiplyScalar(f).addScaledVector(e2,.7).normalize();else fd=V(0,-.02,1).addScaledVector(side,sx>.16?.3:.12).normalize();
   if(ts)fd.y=ts===m.toe&&!Array.isArray(m.toe[0])||S==='R'&&m.toe2?fd.y:-(pt(ts)[1]-5)/13;
   const upv=e2.clone().negate();put('foot'+S,q(turn(z,V(0,1,0),fd,upv)),An,ftR);
   out.K[S]=Kn;out.A[S]=An;out.pts.push(p,E,Q,Q.clone().add(V(0,m.p==='bar'?.2:m.p?.07:0,0)),hp,Kn,An,An.clone().addScaledVector(fd,.15));
  }
  out.pts.push(V(0,.17,0).add(J.head).applyMatrix4(M.head));
  if(m.roll3||m.dx||m.dy){const a=num(m.roll3||0)*Math.PI/180,X=new T3.Matrix4().makeRotationZ(a);X.setPosition(num(m.dx||0),num(m.dy||0),0);for(const n in M){M[n].premultiply(X);bones[BODY.bones.indexOf(n)].matrixWorld.copy(M[n])}for(const S of['L','R']){out.ax[S].applyMatrix4(new T3.Matrix4().makeRotationZ(a));out.K[S]=out.K[S].clone().applyMatrix4(X);out.A[S]=out.A[S].clone().applyMatrix4(X);out.Q[S]=out.Q[S].clone().applyMatrix4(X)}out.h=out.h.clone().applyMatrix4(X);out.pts=out.pts.map(p=>p.clone().applyMatrix4(X))}
  return out;
 }
 function gear(m,o){
  for(const n in props)props[n].visible=false;const show=n=>{props[n].visible=true;return props[n]},mid=o.Q.L.clone().add(o.Q.R).multiplyScalar(.5);
  const seg=(n,a,b)=>{const c=show(n);c.position.copy(a).add(b).multiplyScalar(.5);c.lookAt(b);c.scale.set(1,1,a.distanceTo(b))};
  if(m.p==='bar'){const b=show('bar');b.position.copy(m.at==='s'?V(0,1.455,-.075).applyMatrix4(M.sp3):m.at==='h'?o.h.clone().addScaledVector(o.f,.15):mid)}
  if(m.p==='db'||m.p==='db1')for(const S of m.p==='db1'?['L']:['L','R']){const d=show('db'+S);d.position.copy(o.Q[S]);d.quaternion.setFromUnitVectors(V(1,0,0),o.ax[S])}
  if(m.p==='dbc'){const d=show('dbc');d.scale.setScalar(1.35);d.position.copy(m.at==='h'?o.h.clone().addScaledVector(o.f,.18):mid);d.quaternion.setFromUnitVectors(V(1,0,0),m.at==='h'?V(1,0,0):o.f)}
  if(m.p==='cable'||m.p==='band')for(const S of m.one?['L']:['L','R']){const x=(m.cx||(m.p==='band'?.13:.02))*(S==='L'?1:-1);seg('cab'+S,o.Q[S],V(x,wy(m.c[1]),wz(m.c[0])))}
  if(m.pad){const[x,y,w,a]=m.pad,A=a*Math.PI/180,p=show('pad'),l=w*K;p.scale.z=l;p.position.set(0,wy(y)-l/2*Math.sin(A)-.045,wz(x)+l/2*Math.cos(A));p.rotation.x=A;[['leg1',.18],['leg2',.82]].forEach(([n,k])=>{const g=show(n),top=wy(y)-l*k*Math.sin(A)-.07;g.scale.y=Math.max(.02,top);g.position.set(0,top/2,wz(x)+l*k*Math.cos(A))})}
  if(m.box){const[x,y,w,h]=m.box,b=show('box');b.scale.set(1,h*K,w*K);b.position.set(0,wy(y)-h*K/2,wz(x+w/2))}
  if(m.plate){const p=show('plate'),a=o.A.L.clone().add(o.A.R).multiplyScalar(.5),d=a.clone().sub(o.h).normalize();p.position.copy(a).addScaledVector(d,.1);p.position.x=0;p.lookAt(p.position.clone().add(d))}
  if(m.kb){const k=V(0,.02,.075);seg('cabL',o.K.L.clone().add(k),o.K.R.clone().add(k))}
  if(m.top)show('top').position.copy(mid);
  if(m.roller){const r=show('roller'),S=o.A;r.position.copy(m.roller===2?o.K.L.clone().add(o.K.R).multiplyScalar(.5).add(V(0,.09,-.04)):S.L.clone().add(S.R).multiplyScalar(.5).addScaledVector(V(0,o.A.L.z-o.K.L.z,-(o.A.L.y-o.K.L.y)).normalize(),(m.f||1)*.09))}
  if(m.rail)for(const S of['L','R']){show('rail'+S).position.copy(o.Q[S])}
 }
 // Recorrido del peso: dónde va la mano, la barra o la mancuerna de un extremo a otro
 function track(k,m){
  if(k===trKey)return;trKey=k;for(const c of[...trail.children]){trail.remove(c);c.geometry.dispose()}
  if(!m||!m.p||m.fix)return;const at=S=>{const o=pose(m,S[1]),mid=o.Q.L.clone().add(o.Q.R).multiplyScalar(.5);if(m.p==='bar'){const b=m.at==='s'?V(0,1.455,-.075).applyMatrix4(M.sp3):m.at==='h'?o.h.clone().addScaledVector(o.f,.15):mid;return b.clone().add(V(S[0]*.7,0,0))}return m.p==='dbc'?(m.at==='h'?o.h.clone().addScaledVector(o.f,.18):mid):o.Q[S[0]>0?'L':'R']};
  const mt=new T3.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8,toneMapped:false});
  for(const sd of m.p==='dbc'||m.p==='db1'?[1]:[1,-1]){const P=[...Array(13)].map((_,i)=>at([sd,i/12]).clone());let L=0;for(let i=1;i<13;i++)L+=P[i].distanceTo(P[i-1]);if(L<.16)continue;
   trail.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(P),40,.0065,8),mt));for(const p of[P[0],P[12]]){const b=new T3.Mesh(new T3.SphereGeometry(.019,16,12),mt);b.position.copy(p);trail.add(b)}}
 }
 const fits={};
 function fit(key,m){if(fits[key])return fits[key];const b=new T3.Box3();for(const t of[0,.5,1])pose(m,t).pts.forEach(p=>b.expandByPoint(p));b.expandByPoint(V(0,-(m.lift||0),b.getCenter(V()).z));const c=b.getCenter(V());const z=b.getSize(V());return fits[key]={c,hh:Math.max(.42,z.y/2),hw:Math.max(.42,Math.hypot(z.x,z.z)/2+(m.p==='bar'?.12:0)),r:Math.max(.62,z.length()/2)}}
 function render(m,name,t,prim,sec,w,h,az,zoom=1,path=0){
  if(bad)return null;try{if(!R)init()}catch(e){bad=true;return null}
  dress();paint(prim,sec);const F=name==='cara'?{c:V(0,1.65,.05),r:.2}:fit(name,m);track(path?name:'',path?m:0);const o=pose(m,t);gear(m,o);headG.matrix.copy(M.head).multiply(HS);neckM.matrix.copy(M.neck);neckM.matrixWorldNeedsUpdate=true;headG.matrixWorldNeedsUpdate=true;for(const S of['L','R']){shoes[S].matrix.copy(M['foot'+S]);shoes[S].matrixWorldNeedsUpdate=true;const hk=m.flat?'p':m.p||m.fix?'g':'r';for(const k of['g','r','p']){const o=hands[k+S];o.visible=k===hk;o.matrix.copy(M['hand'+S]);o.matrixWorldNeedsUpdate=true}}
  const a=az*Math.PI/180,asp=w/h,half=Math.tan(13*Math.PI/180),d=(F.hh?Math.max((F.hh+.2*F.hw)/half,F.hw*1.02/half/asp)+F.hw*.55:F.r/half)*1.05/zoom;
  cam.aspect=asp;cam.position.set(F.c.x-Math.sin(a)*d*.975,F.c.y+d*.2,F.c.z+Math.cos(a)*d*.975);cam.lookAt(F.c);mesh.morphTargetInfluences[0]=m.flat?1:0;cam.updateProjectionMatrix();
  {const b=a-.75;key.target.position.copy(F.c);key.position.set(F.c.x-Math.sin(b)*2.6,F.c.y+4.4,F.c.z+Math.cos(b)*2.6)}floor.position.y=.002-(m.lift||0);floor.visible=name!=='cara'&&!m.noShadow;
  shadow.position.z=F.c.z;shadow.position.y=.004-(m.lift||0);shadow.scale.set(1.15,F.r*1.75,1);shadow.visible=!m.noShadow&&name!=='cara';
  R.setPixelRatio(1);R.setSize(w,h,false);R.render(scene,cam);return R.domElement;
 }
 return{render,who:Object.fromEntries(Object.entries(WHO).map(([k,w])=>[k,w.n])),look:o=>{LOOK={...LOOK,...o};if(o.hot&&T3)HOT.value=new T3.Vector3(...o.hot)},get ok(){return!bad}};
})();
