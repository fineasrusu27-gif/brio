/* Alimentos: nombre | ración | gramos | por 100 g: kcal, proteína, carbohidratos, grasa. Valores medios aproximados. */
const FOODG=[['plato','Platos'],['prote','Carne, pescado y huevo'],['base','Pan, arroz y pasta'],['fruta','Fruta y verdura'],['lacteo','Lácteos'],['snack','Picoteo y dulces'],['bebida','Bebidas y salsas']];
const FOODS=Object.entries({plato:`Tortilla de patatas|1 trozo|150|195|6.5|14|12.5
Lentejas con chorizo|1 plato|350|125|7|14|4.5
Cocido de garbanzos|1 plato|400|140|9|13|5.5
Paella mixta|1 plato|350|155|8|20|4.8
Arroz a la cubana con huevo|1 plato|350|165|4.5|24|5.5
Macarrones con tomate y carne|1 plato|350|155|7.5|19|5.2
Espaguetis carbonara|1 plato|350|200|8|22|8.8
Lasaña de carne|1 ración|300|145|8|12|7
Pizza de jamón y queso|1 porción|110|260|12|31|9.5
Pizza de jamón y queso, entera|1 pizza|400|260|12|31|9.5
Hamburguesa con queso|1 unidad|200|255|13.5|22|12.5
Perrito caliente|1 unidad|130|265|10|24|14
Kebab en pan|1 unidad|350|215|11|20|10
Bocadillo de jamón serrano|1 bocadillo|180|270|15.5|37|6.5
Bocadillo de tortilla|1 bocadillo|250|230|8|29|9
Bocadillo de lomo con queso|1 bocadillo|230|260|16|28|9.5
Sándwich mixto|1 sándwich|140|270|14|26|12
Ensalada mixta con atún|1 plato|250|80|6|4|4.6
Ensaladilla rusa|1 ración|200|170|3.5|11|12.5
Gazpacho|1 vaso|250|45|0.8|4|2.8
Croquetas de jamón|6 croquetas|180|225|7|21|12.5
Puré de verduras|1 plato|300|50|1.4|6.5|2
Sopa de fideos|1 plato|300|40|2|6.5|0.7
Fabada|1 plato|350|155|8.5|13|7.5
Pollo con arroz|1 plato|350|150|12|17|3.5
Sushi variado|8 piezas|240|145|6|25|2.3
Burrito de pollo|1 unidad|280|195|10.5|23|6.5
Huevos rotos con jamón|1 plato|300|190|9|15|10.5
Empanada de atún|1 trozo|150|280|9|28|14.5
Nuggets de pollo|6 unidades|110|280|15|17|17`,
prote:`Pechuga de pollo a la plancha|1 filete|150|160|31|0|3.6
Muslo de pollo asado|1 unidad|130|210|25|0|12
Pechuga de pavo a la plancha|1 filete|150|140|29|0|2
Filete de ternera|1 filete|150|190|28|0|8.5
Lomo de cerdo a la plancha|2 filetes|130|185|28|0|8
Albóndigas en salsa|5 unidades|200|165|11|7|10
Carne picada mixta|1 ración|150|240|19|0|18
Salmón a la plancha|1 lomo|150|210|22|0|13.5
Merluza al horno|1 lomo|180|95|18|0|2.5
Atún en lata al natural|1 lata|56|110|25|0|1
Atún en aceite, escurrido|1 lata|52|195|26|0|10
Sardinas en lata|1 lata|85|205|24|0|12
Gambas a la plancha|1 ración|120|105|22|0.5|1.6
Calamares a la romana|1 ración|150|220|14|16|11
Huevo cocido|1 huevo|55|150|12.6|1|10.6
Huevo frito|1 huevo|55|195|13.5|0.8|15.5
Tortilla francesa de 2 huevos|1 tortilla|115|175|12|0.8|14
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
Tostada con tomate y aceite|1 tostada|100|230|5|29|10
Tortilla de trigo|1 unidad|60|305|8|50|7.5
Copos de avena|1 tazón|50|375|13|60|7
Cereales de maíz|1 tazón|40|380|7.5|84|0.9
Muesli|1 tazón|50|370|10|63|7.5`,
fruta:`Plátano|1 unidad|120|90|1.1|21|0.3
Manzana|1 unidad|180|52|0.3|12.5|0.2
Naranja|1 unidad|180|45|0.9|10|0.1
Mandarina|2 unidades|140|48|0.8|11|0.2
Pera|1 unidad|170|55|0.4|13|0.1
Fresas|1 tazón|150|33|0.7|6.5|0.3
Uvas|1 puñado|120|70|0.7|17|0.2
Melón|1 tajada|200|33|0.8|7.5|0.1
Sandía|1 tajada|250|31|0.6|7|0.2
Kiwi|1 unidad|80|60|1.1|13|0.5
Aguacate|medio|80|165|2|3|16
Tomate|1 unidad|130|20|0.9|3.5|0.2
Ensalada verde con aceite|1 plato|150|75|1.2|2.5|6.8
Brócoli cocido|1 ración|200|35|2.8|4.5|0.4
Judías verdes cocidas|1 ración|200|32|1.9|5|0.2
Verduras a la plancha|1 ración|200|70|1.7|6|4.3
Champiñones salteados|1 ración|150|60|3|2|4.3
Zanahoria|1 unidad|80|38|0.9|8|0.2
Guisantes cocidos|1 ración|150|78|5.4|12|0.4`,
lacteo:`Leche entera|1 vaso|250|63|3.1|4.7|3.6
Leche semidesnatada|1 vaso|250|46|3.2|4.8|1.6
Bebida de avena|1 vaso|250|45|0.8|7.5|1.3
Yogur natural|1 yogur|125|61|3.6|4.6|3.2
Yogur griego|1 yogur|125|120|4.5|4|9.5
Yogur de sabores|1 yogur|125|85|3.2|12.5|2.4
Yogur alto en proteínas|1 yogur|160|60|10|4|0.4
Queso fresco|1 tarrina|80|170|11|3|12.5
Queso fresco batido|1 tazón|200|47|8|3.6|0.1
Queso curado|3 cuñas|40|400|26|0.5|33
Queso en lonchas|2 lonchas|40|310|21|2|24.5
Mozzarella|1 bola|125|245|18|1.5|18.5
Requesón|1 ración|100|100|11|3.5|4.5
Cacao con leche|1 vaso|250|80|3.3|11|2.4
Helado|2 bolas|100|205|3.5|24|10.5
Natillas|1 unidad|125|115|3|18|3.4`,
snack:`Nueces|1 puñado|30|670|15|7|64
Almendras|1 puñado|30|600|21|9|52
Cacahuetes|1 puñado|30|595|26|13|49
Pipas de girasol|1 puñado|30|590|21|15|49
Patatas de bolsa|1 bolsa pequeña|45|535|6|51|33
Aceitunas|10 unidades|40|150|1|2.5|15
Galletas tipo María|5 galletas|30|440|7|73|13
Galletas con chocolate|3 galletas|40|490|6|64|24
Croissant|1 unidad|60|405|8|45|21
Magdalena|1 unidad|40|405|6|48|21
Churros|4 churros|100|350|5|40|19
Napolitana de chocolate|1 unidad|80|415|7|46|22
Chocolate negro|4 onzas|30|560|8|42|40
Chocolate con leche|4 onzas|30|540|7.5|57|31
Barrita de cereales|1 barrita|25|400|6|69|11
Palomitas|1 bolsa|80|490|9|52|27
Tortitas de arroz|3 tortitas|25|385|8|81|2.8
Tarta de queso|1 porción|120|320|6|26|21.5
Hummus|3 cucharadas|60|240|7|13|17`,
bebida:`Zumo de naranja|1 vaso|250|44|0.7|10|0.2
Refresco de cola|1 lata|330|42|0|10.6|0
Refresco sin azúcar|1 lata|330|0|0|0|0
Café con leche|1 taza|200|35|2|3|1.7
Batido de chocolate|1 brik|200|80|3.2|12|2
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
Crema de cacao|1 cucharada|20|540|6|57|31`}).flatMap(([g,t])=>t.split('\n').map(l=>{const[n,r,q,...v]=l.split('|'),k=q/100,[kc,p,c,f]=v.map(x=>x*k);return{n,r,g,q:+q,kcal:Math.round(kc/5)*5,p:Math.round(p),c:Math.round(c),f:Math.round(f),_:v.map(Number)}}));
