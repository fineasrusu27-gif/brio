/* Alimentos: nombre | ración | gramos | por 100 g: kcal, proteína, carbohidratos, grasa | otros momentos (d, a, c, m, n). Valores medios aproximados. */
const FOODG=[['desayuno','Desayuno'],['almuerzo','Almuerzo'],['comida','Comida'],['merienda','Merienda'],['cena','Cena'],['plato','Platos'],['prote','Carne, pescado y huevo'],['base','Pan, arroz y pasta'],['fruta','Fruta y verdura'],['lacteo','Lácteos'],['snack','Picoteo y dulces'],['bebida','Bebidas y salsas']];
const FOODS=Object.entries({desayuno:`Tostada con mermelada|1 tostada|65|263|6|57|1.2
Tostada con mantequilla y mermelada|1 tostada|75|325|5.4|50|11.5
Tostada con mantequilla|1 tostada|55|352|7|45|16
Tostada con aguacate|1 tostada|110|191|4.8|25|8
Tostada con aguacate y huevo|1 tostada|160|184|7.5|17.5|9.3
Tostada con jamón y tomate|1 tostada|110|211|11|26|7
Tostada con pavo y queso fresco|1 tostada|110|180|11|24|4.5
Tostada con crema de cacahuete|1 tostada|65|321|13|38|13
Tostada con crema de cacao|1 tostada|65|335|7|52|11
Tostada con miel|1 tostada|65|279|6|61|1.2
Huevos revueltos con tostada|1 plato|170|198|11|15|10.5
Avena con leche y plátano|1 tazón|350|117|4.5|18.5|2.8
Cereales con leche|1 tazón|240|103|4.2|17|2
Cereales de chocolate con leche|1 tazón|240|112|4|18.5|2.4
Yogur con granola y fruta|1 tazón|250|124|4.6|17|4.2
Leche con cacao y galletas|1 vaso|280|126|4.2|19|3.7
Tortitas americanas con sirope|3 tortitas|180|261|5.5|44|7
Tortitas de avena y plátano|3 tortitas|180|177|8|25|5
Bizcocho casero|1 trozo|70|377|6|50|17
Café solo|1 taza|60|0|0.1|0|0
Café con leche y azúcar|1 taza|205|50|2|6.8|1.6`,
almuerzo:`Bocadillo de jamón y queso|1 bocadillo|180|265|14|32|9
Bocadillo de atún con tomate|1 bocadillo|200|231|12|30|7
Bocadillo de chorizo|1 bocadillo|150|335|13|37|15
Bocadillo de pavo|1 bocadillo|170|215|13|34|3
Bocadillo de queso|1 bocadillo|150|330|14|37|14
Bocadillo de lomo y pimientos|1 bocadillo|230|227|14|27|7
Bocadillo de beicon con queso|1 bocadillo|200|320|14|30|16
Bocadillo de calamares|1 bocadillo|220|253|10|33|9
Bocadillo vegetal con atún|1 bocadillo|230|206|8.5|25|8
Pincho de tortilla con pan|1 trozo|150|206|7|23|9.5
Montadito de lomo|1 unidad|90|247|16|30|7
Empanadilla de atún|2 unidades|120|296|8|30|16
Croissant con jamón y queso|1 unidad|110|335|13|28|19
Pulguita de jamón|1 unidad|70|266|16|37|6
Tostada con sobrasada|1 tostada|75|342|8|37|18
Fruta y frutos secos|1 ración|180|145|3|13|9
Macedonia de fruta|1 tazón|200|57|0.7|13|0.2
Batido de proteínas con leche|1 vaso|330|78|10|5|2`,
comida:`Macarrones boloñesa|1 plato|350|158|8|19|5.5
Espaguetis con tomate|1 plato|320|137|4.5|23|3
Pasta con atún|1 plato|350|160|9|21|4.5
Pasta al pesto|1 plato|300|216|6.5|25|10
Arroz con pollo y verduras|1 plato|380|138|8.5|18|3.5
Arroz con verduras|1 plato|350|122|2.8|21|3
Arroz negro|1 plato|350|156|6.5|20|5.5
Fideuá|1 plato|350|158|8|19|5.5
Lentejas con verduras|1 plato|350|96|6|13|2.2
Garbanzos con espinacas|1 plato|350|120|6|14|4.5
Pollo asado con patatas|1 plato|400|159|13|11|7
Pechuga de pollo con arroz|1 plato|350|151|15|16|3
Filete empanado con patatas|1 plato|350|247|12.5|20|13
Filete de ternera con ensalada|1 plato|350|122|14|2|6.5
Lomo con patatas fritas|1 plato|330|221|13.5|17|11
Estofado de ternera con patatas|1 plato|380|117|9.5|8.5|5
Salmón con arroz|1 plato|350|168|11.5|16|6.5
Bacalao con tomate|1 plato|300|106|12|4.5|4.5
Merluza con patatas|1 plato|350|103|9.5|9.5|3
Huevos fritos con patatas|1 plato|300|234|8|18|14.5
Pimientos rellenos de carne|1 plato|300|129|7.5|9|7
Canelones de carne|1 plato|300|154|7.5|13|8
Poke de salmón|1 tazón|400|160|8.5|18|6
Ensalada de pasta|1 plato|300|158|6|20|6`,
merienda:`Sándwich de jamón y queso|1 sándwich|110|269|14|33|9
Sándwich de pavo|1 sándwich|110|203|12|32|3
Sándwich de crema de cacao|1 sándwich|90|330|7.5|49|11.5
Sándwich de crema de cacahuete|1 sándwich|90|341|13.5|38|15
Bocadillo de chocolate|1 bocadillo|100|371|8.5|55|13
Bocadillo de salchichón|1 bocadillo|120|343|14|38|15
Pan con aceite y azúcar|1 trozo|75|327|7|50|11
Yogur con fruta|1 tazón|225|66|2.6|10|1.7
Yogur griego con miel y nueces|1 tazón|160|197|5|15|13
Yogur con cereales|1 tazón|160|109|4|17|2.8
Batido de plátano y leche|1 vaso|300|76|2.4|12|2
Batido de fresa|1 vaso|250|73|2.7|11|2
Manzana con crema de cacahuete|1 unidad|200|102|2.6|13.5|4.2
Gelatina|1 unidad|100|62|1.5|14|0
Flan de huevo|1 unidad|100|140|5|21|4
Arroz con leche|1 unidad|130|121|3.3|21|2.6
Donut|1 unidad|55|419|6|47|23
Palmera de chocolate|1 unidad|90|474|5.5|50|28
Napolitana de crema|1 unidad|90|366|6|45|18
Gofre|1 unidad|75|396|6|48|20
Chocolate con churros|1 ración|250|223|4|27|11`,
cena:`Ensalada de pollo|1 plato|300|104|9.5|4|5.5
Ensalada César|1 plato|300|154|9|7|10
Ensalada caprese|1 plato|250|163|8.5|3|13
Ensalada de garbanzos|1 plato|300|125|6|14|5
Tortilla de jamón y queso|1 tortilla|160|200|15|1.2|15
Tortilla de atún|1 tortilla|160|177|16.5|0.8|12
Tortilla francesa con pan|1 plato|165|198|11|15|10.5
Revuelto de champiñones|1 plato|200|123|8.5|2|9
Revuelto de gambas|1 plato|200|136|14|0.8|8.5
Pechuga de pollo con ensalada|1 plato|320|108|15|2|4.5
Pavo con verduras|1 plato|320|99|14|4|3
Salmón con verduras|1 plato|320|138|11.5|4|8.5
Merluza con verduras|1 plato|320|83|10.5|4|2.8
Sopa de pollo|1 plato|300|45|3.5|5|1.2
Crema de calabacín|1 plato|300|48|1.3|5|2.5
Crema de calabaza|1 plato|300|51|1|6.5|2.3
Judías verdes con patata|1 plato|300|64|1.9|8.5|2.5
Espinacas con garbanzos y huevo|1 plato|300|120|7.5|10|5.5
Hamburguesa con patatas|1 plato|350|260|10.5|24|13.5
Pizza margarita|1 pizza|350|246|10.5|32|8.5
Pizza barbacoa|1 pizza|400|264|12.5|31|10
Quesadilla de pollo y queso|1 unidad|160|264|16|23|12
Fajitas de pollo|2 unidades|300|164|10.5|17|6
Wrap de pollo|1 unidad|220|198|11.5|20|8
Berenjena rellena de carne|1 unidad|300|115|7|6|7
Fideos chinos con pollo|1 plato|350|164|8.5|20|5.5
Arroz tres delicias|1 plato|300|165|5|25|5`,
plato:`Tortilla de patatas|1 trozo|150|195|6.5|14|12.5|cn
Lentejas con chorizo|1 plato|350|125|7|14|4.5|c
Cocido de garbanzos|1 plato|400|140|9|13|5.5|c
Paella mixta|1 plato|350|155|8|20|4.8|c
Arroz a la cubana con huevo|1 plato|350|165|4.5|24|5.5|c
Macarrones con tomate y carne|1 plato|350|155|7.5|19|5.2|c
Espaguetis carbonara|1 plato|350|200|8|22|8.8|c
Lasaña de carne|1 ración|300|145|8|12|7|c
Pizza de jamón y queso|1 porción|110|260|12|31|9.5|n
Pizza de jamón y queso, entera|1 pizza|400|260|12|31|9.5
Hamburguesa con queso|1 unidad|200|255|13.5|22|12.5
Perrito caliente|1 unidad|130|265|10|24|14
Kebab en pan|1 unidad|350|215|11|20|10|n
Bocadillo de jamón serrano|1 bocadillo|180|270|15.5|37|6.5|a
Bocadillo de tortilla|1 bocadillo|250|230|8|29|9|a
Bocadillo de lomo con queso|1 bocadillo|230|260|16|28|9.5|a
Sándwich mixto|1 sándwich|140|270|14|26|12|an
Ensalada mixta con atún|1 plato|250|80|6|4|4.6|cn
Ensaladilla rusa|1 ración|200|170|3.5|11|12.5|c
Gazpacho|1 vaso|250|45|0.8|4|2.8|c
Croquetas de jamón|6 croquetas|180|225|7|21|12.5|n
Puré de verduras|1 plato|300|50|1.4|6.5|2|n
Sopa de fideos|1 plato|300|40|2|6.5|0.7|n
Fabada|1 plato|350|155|8.5|13|7.5|c
Pollo con arroz|1 plato|350|150|12|17|3.5|c
Sushi variado|8 piezas|240|145|6|25|2.3|n
Burrito de pollo|1 unidad|280|195|10.5|23|6.5
Huevos rotos con jamón|1 plato|300|190|9|15|10.5
Empanada de atún|1 trozo|150|280|9|28|14.5|a
Nuggets de pollo|6 unidades|110|280|15|17|17|n`,
prote:`Pechuga de pollo a la plancha|1 filete|150|160|31|0|3.6
Muslo de pollo asado|1 unidad|130|210|25|0|12
Pechuga de pavo a la plancha|1 filete|150|140|29|0|2
Filete de ternera|1 filete|150|190|28|0|8.5
Lomo de cerdo a la plancha|2 filetes|130|185|28|0|8
Albóndigas en salsa|5 unidades|200|165|11|7|10|c
Carne picada mixta|1 ración|150|240|19|0|18
Salmón a la plancha|1 lomo|150|210|22|0|13.5|n
Merluza al horno|1 lomo|180|95|18|0|2.5|n
Atún en lata al natural|1 lata|56|110|25|0|1
Atún en aceite, escurrido|1 lata|52|195|26|0|10
Sardinas en lata|1 lata|85|205|24|0|12
Gambas a la plancha|1 ración|120|105|22|0.5|1.6
Calamares a la romana|1 ración|150|220|14|16|11
Huevo cocido|1 huevo|55|150|12.6|1|10.6
Huevo frito|1 huevo|55|195|13.5|0.8|15.5
Tortilla francesa de 2 huevos|1 tortilla|115|175|12|0.8|14|n
Jamón serrano|3 lonchas|45|235|31|0.5|12
Jamón cocido|3 lonchas|60|110|18|1.5|3.5
Pechuga de pavo en lonchas|3 lonchas|60|100|18|2.5|2
Lomo embuchado|5 lonchas|40|250|38|1|10.5
Chorizo|5 rodajas|40|410|22|2|35
Tofu|1 ración|125|125|13|2|7.5
Garbanzos cocidos|1 plato|200|140|8|20|2.6
Lentejas cocidas|1 plato|200|115|9|18|0.5
Alubias cocidas|1 plato|200|115|8|18|0.6`,
base:`Arroz blanco cocido|1 plato|200|130|2.7|28|0.3
Pasta cocida|1 plato|220|150|5.5|29|0.9
Patata cocida|1 mediana|180|80|1.9|17|0.1
Patatas fritas caseras|1 ración|150|275|3.5|33|14
Patatas asadas|1 ración|200|115|2.3|20|2.8
Puré de patata|1 ración|200|105|2|15|4
Cuscús cocido|1 plato|200|115|3.8|23|0.3
Quinoa cocida|1 plato|180|120|4.4|21|1.9
Pan de barra|1 trozo|60|265|8.5|54|1.4
Pan integral|2 rebanadas|70|245|10|42|3.5
Pan de molde|2 rebanadas|50|265|8.5|48|3.8
Tostada con tomate y aceite|1 tostada|100|230|5|29|10|d
Tortilla de trigo|1 unidad|60|305|8|50|7.5
Copos de avena|1 tazón|50|375|13|60|7|d
Cereales de maíz|1 tazón|40|380|7.5|84|0.9|d
Muesli|1 tazón|50|370|10|63|7.5|d`,
fruta:`Plátano|1 unidad|120|90|1.1|21|0.3|dam
Manzana|1 unidad|180|52|0.3|12.5|0.2|am
Naranja|1 unidad|180|45|0.9|10|0.1
Mandarina|2 unidades|140|48|0.8|11|0.2|m
Pera|1 unidad|170|55|0.4|13|0.1
Fresas|1 tazón|150|33|0.7|6.5|0.3
Uvas|1 puñado|120|70|0.7|17|0.2
Melón|1 tajada|200|33|0.8|7.5|0.1
Sandía|1 tajada|250|31|0.6|7|0.2
Kiwi|1 unidad|80|60|1.1|13|0.5|d
Aguacate|medio|80|165|2|3|16
Tomate|1 unidad|130|20|0.9|3.5|0.2
Ensalada verde con aceite|1 plato|150|75|1.2|2.5|6.8
Brócoli cocido|1 ración|200|35|2.8|4.5|0.4
Judías verdes cocidas|1 ración|200|32|1.9|5|0.2
Verduras a la plancha|1 ración|200|70|1.7|6|4.3|n
Champiñones salteados|1 ración|150|60|3|2|4.3
Zanahoria|1 unidad|80|38|0.9|8|0.2
Guisantes cocidos|1 ración|150|78|5.4|12|0.4`,
lacteo:`Leche entera|1 vaso|250|63|3.1|4.7|3.6
Leche semidesnatada|1 vaso|250|46|3.2|4.8|1.6
Bebida de avena|1 vaso|250|45|0.8|7.5|1.3
Yogur natural|1 yogur|125|61|3.6|4.6|3.2|dm
Yogur griego|1 yogur|125|120|4.5|4|9.5
Yogur de sabores|1 yogur|125|85|3.2|12.5|2.4
Yogur alto en proteínas|1 yogur|160|60|10|4|0.4
Queso fresco|1 tarrina|80|170|11|3|12.5
Queso fresco batido|1 tazón|200|47|8|3.6|0.1
Queso curado|3 cuñas|40|400|26|0.5|33
Queso en lonchas|2 lonchas|40|310|21|2|24.5
Mozzarella|1 bola|125|245|18|1.5|18.5
Requesón|1 ración|100|100|11|3.5|4.5
Cacao con leche|1 vaso|250|80|3.3|11|2.4|d
Helado|2 bolas|100|205|3.5|24|10.5|m
Natillas|1 unidad|125|115|3|18|3.4|m`,
snack:`Nueces|1 puñado|30|670|15|7|64|m
Almendras|1 puñado|30|600|21|9|52
Cacahuetes|1 puñado|30|595|26|13|49
Pipas de girasol|1 puñado|30|590|21|15|49
Patatas de bolsa|1 bolsa pequeña|45|535|6|51|33
Aceitunas|10 unidades|40|150|1|2.5|15
Galletas tipo María|5 galletas|30|440|7|73|13|dm
Galletas con chocolate|3 galletas|40|490|6|64|24|m
Croissant|1 unidad|60|405|8|45|21|d
Magdalena|1 unidad|40|405|6|48|21|dm
Churros|4 churros|100|350|5|40|19|d
Napolitana de chocolate|1 unidad|80|415|7|46|22|m
Chocolate negro|4 onzas|30|560|8|42|40
Chocolate con leche|4 onzas|30|540|7.5|57|31
Barrita de cereales|1 barrita|25|400|6|69|11|am
Palomitas|1 bolsa|80|490|9|52|27
Tortitas de arroz|3 tortitas|25|385|8|81|2.8|m
Tarta de queso|1 porción|120|320|6|26|21.5
Hummus|3 cucharadas|60|240|7|13|17`,
bebida:`Zumo de naranja|1 vaso|250|44|0.7|10|0.2|d
Refresco de cola|1 lata|330|42|0|10.6|0
Refresco sin azúcar|1 lata|330|0|0|0|0
Café con leche|1 taza|200|35|2|3|1.7|da
Batido de chocolate|1 brik|200|80|3.2|12|2|m
Horchata|1 vaso|250|75|0.7|13|2.3
Bebida isotónica|1 botella|500|25|0|6|0
Aceite de oliva|1 cucharada|10|900|0|0|100
Mantequilla|1 porción|10|745|0.7|0.6|82
Mayonesa|1 cucharada|15|690|1|2|75
Kétchup|1 cucharada|17|105|1.2|24|0.2
Tomate frito|3 cucharadas|60|80|1.4|9|4
Miel|1 cucharada|20|315|0.4|79|0
Mermelada|1 cucharada|20|245|0.4|60|0.1
Crema de cacahuete|1 cucharada|16|600|25|14|50
Crema de cacao|1 cucharada|20|540|6|57|31`}).flatMap(([g,t])=>t.split('\n').map(l=>{const[n,r,q,kc0,p0,c0,f0,m='']=l.split('|'),v=[kc0,p0,c0,f0],k=q/100,[kc,p,c,f]=v.map(x=>x*k);return{n,r,g,m,q:+q,kcal:Math.round(kc/5)*5,p:Math.round(p),c:Math.round(c),f:Math.round(f),_:v.map(Number)}}));
