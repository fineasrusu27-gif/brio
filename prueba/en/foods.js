/* Alimentos: nombre | ración | gramos | por 100 g: kcal, proteína, carbohidratos, grasa | otros momentos (d, a, c, m, n). Valores medios aproximados. */
const FOODG=[['desayuno','Breakfast'],['almuerzo','Mid-morning'],['comida','Lunch'],['merienda','Afternoon snack'],['cena','Dinner'],['plato','Meals'],['prote','Meat, fish and eggs'],['base','Bread, rice and pasta'],['fruta','Fruit and veg'],['lacteo','Dairy'],['snack','Snacks and sweets'],['bebida','Drinks and sauces']];
const FOODS=Object.entries({desayuno:`Toast with jam|1 slice|65|263|6|57|1.2
Toast with butter and jam|1 slice|75|325|5.4|50|11.5
Toast with butter|1 slice|55|352|7|45|16
Toast with avocado|1 slice|110|191|4.8|25|8
Toast with avocado and egg|1 slice|160|184|7.5|17.5|9.3
Toast with ham and tomato|1 slice|110|211|11|26|7
Toast with turkey and fresh cheese|1 slice|110|180|11|24|4.5
Toast with peanut butter|1 slice|65|321|13|38|13
Toast with chocolate spread|1 slice|65|335|7|52|11
Toast with honey|1 slice|65|279|6|61|1.2
Scrambled eggs on toast|1 plate|170|198|11|15|10.5
Porridge with milk and banana|1 bowl|350|117|4.5|18.5|2.8
Cereal with milk|1 bowl|240|103|4.2|17|2
Chocolate cereal with milk|1 bowl|240|112|4|18.5|2.4
Yogurt with granola and fruit|1 bowl|250|124|4.6|17|4.2
Chocolate milk and biscuits|1 glass|280|126|4.2|19|3.7
Pancakes with syrup|3 cakes|180|261|5.5|44|7
Oat and banana pancakes|3 cakes|180|177|8|25|5
Homemade sponge cake|1 slice|70|377|6|50|17
Black coffee|1 cup|60|0|0.1|0|0
Coffee with milk and sugar|1 cup|205|50|2|6.8|1.6`,
almuerzo:`Ham and cheese baguette|1 baguette|180|265|14|32|9
Tuna and tomato baguette|1 baguette|200|231|12|30|7
Chorizo baguette|1 baguette|150|335|13|37|15
Turkey baguette|1 baguette|170|215|13|34|3
Cheese baguette|1 baguette|150|330|14|37|14
Pork loin and pepper baguette|1 baguette|230|227|14|27|7
Bacon and cheese baguette|1 baguette|200|320|14|30|16
Fried squid baguette|1 baguette|220|253|10|33|9
Tuna salad baguette|1 baguette|230|206|8.5|25|8
Slice of Spanish omelette with bread|1 slice|150|206|7|23|9.5
Small pork loin sandwich|1 piece|90|247|16|30|7
Small tuna pasties|2 pieces|120|296|8|30|16
Ham and cheese croissant|1 piece|110|335|13|28|19
Mini ham roll|1 piece|70|266|16|37|6
Toast with sobrasada|1 slice|75|342|8|37|18
Fruit and nuts|1 serving|180|145|3|13|9
Fruit salad|1 bowl|200|57|0.7|13|0.2
Protein shake with milk|1 glass|330|78|10|5|2`,
comida:`Macaroni bolognese|1 plate|350|158|8|19|5.5
Spaghetti with tomato sauce|1 plate|320|137|4.5|23|3
Pasta with tuna|1 plate|350|160|9|21|4.5
Pasta with pesto|1 plate|300|216|6.5|25|10
Rice with chicken and vegetables|1 plate|380|138|8.5|18|3.5
Rice with vegetables|1 plate|350|122|2.8|21|3
Black rice with squid|1 plate|350|156|6.5|20|5.5
Fideuà (seafood noodles)|1 plate|350|158|8|19|5.5
Lentils with vegetables|1 plate|350|96|6|13|2.2
Chickpeas with spinach|1 plate|350|120|6|14|4.5
Roast chicken with potatoes|1 plate|400|159|13|11|7
Chicken breast with rice|1 plate|350|151|15|16|3
Breaded steak with chips|1 plate|350|247|12.5|20|13
Beef steak with salad|1 plate|350|122|14|2|6.5
Pork loin with chips|1 plate|330|221|13.5|17|11
Beef stew with potatoes|1 plate|380|117|9.5|8.5|5
Salmon with rice|1 plate|350|168|11.5|16|6.5
Cod in tomato sauce|1 plate|300|106|12|4.5|4.5
Hake with potatoes|1 plate|350|103|9.5|9.5|3
Fried eggs and chips|1 plate|300|234|8|18|14.5
Meat-stuffed peppers|1 plate|300|129|7.5|9|7
Meat cannelloni|1 plate|300|154|7.5|13|8
Salmon poke bowl|1 bowl|400|160|8.5|18|6
Pasta salad|1 plate|300|158|6|20|6`,
merienda:`Ham and cheese sandwich|1 sandwich|110|269|14|33|9
Turkey sandwich|1 sandwich|110|203|12|32|3
Chocolate spread sandwich|1 sandwich|90|330|7.5|49|11.5
Peanut butter sandwich|1 sandwich|90|341|13.5|38|15
Chocolate baguette|1 baguette|100|371|8.5|55|13
Salami baguette|1 baguette|120|343|14|38|15
Bread with olive oil and sugar|1 slice|75|327|7|50|11
Yogurt with fruit|1 bowl|225|66|2.6|10|1.7
Greek yogurt with honey and walnuts|1 bowl|160|197|5|15|13
Yogurt with cereal|1 bowl|160|109|4|17|2.8
Banana milkshake|1 glass|300|76|2.4|12|2
Strawberry milkshake|1 glass|250|73|2.7|11|2
Apple with peanut butter|1 piece|200|102|2.6|13.5|4.2
Jelly|1 piece|100|62|1.5|14|0
Egg custard (flan)|1 piece|100|140|5|21|4
Rice pudding|1 piece|130|121|3.3|21|2.6
Doughnut|1 piece|55|419|6|47|23
Chocolate palmier pastry|1 piece|90|474|5.5|50|28
Custard pastry|1 piece|90|366|6|45|18
Waffle|1 piece|75|396|6|48|20
Churros with hot chocolate|1 serving|250|223|4|27|11`,
cena:`Chicken salad|1 plate|300|104|9.5|4|5.5
Caesar salad|1 plate|300|154|9|7|10
Caprese salad|1 plate|250|163|8.5|3|13
Chickpea salad|1 plate|300|125|6|14|5
Ham and cheese omelette|1 omelette|160|200|15|1.2|15
Tuna omelette|1 omelette|160|177|16.5|0.8|12
Omelette with bread|1 plate|165|198|11|15|10.5
Scrambled eggs with mushrooms|1 plate|200|123|8.5|2|9
Scrambled eggs with prawns|1 plate|200|136|14|0.8|8.5
Chicken breast with salad|1 plate|320|108|15|2|4.5
Turkey with vegetables|1 plate|320|99|14|4|3
Salmon with vegetables|1 plate|320|138|11.5|4|8.5
Hake with vegetables|1 plate|320|83|10.5|4|2.8
Chicken soup|1 plate|300|45|3.5|5|1.2
Courgette soup|1 plate|300|48|1.3|5|2.5
Pumpkin soup|1 plate|300|51|1|6.5|2.3
Green beans with potato|1 plate|300|64|1.9|8.5|2.5
Spinach with chickpeas and egg|1 plate|300|120|7.5|10|5.5
Burger with chips|1 plate|350|260|10.5|24|13.5
Margherita pizza|1 pizza|350|246|10.5|32|8.5
Barbecue pizza|1 pizza|400|264|12.5|31|10
Chicken and cheese quesadilla|1 piece|160|264|16|23|12
Chicken fajitas|2 pieces|300|164|10.5|17|6
Chicken wrap|1 piece|220|198|11.5|20|8
Meat-stuffed aubergine|1 piece|300|115|7|6|7
Chicken noodles|1 plate|350|164|8.5|20|5.5
Egg fried rice with ham|1 plate|300|165|5|25|5`,
plato:`Spanish omelette|1 slice|150|195|6.5|14|12.5|cn
Lentils with chorizo|1 plate|350|125|7|14|4.5|c
Chickpea stew (cocido)|1 plate|400|140|9|13|5.5|c
Mixed paella|1 plate|350|155|8|20|4.8|c
Rice with tomato sauce and egg|1 plate|350|165|4.5|24|5.5|c
Macaroni with tomato and meat|1 plate|350|155|7.5|19|5.2|c
Spaghetti carbonara|1 plate|350|200|8|22|8.8|c
Beef lasagne|1 serving|300|145|8|12|7|c
Ham and cheese pizza|1 portion|110|260|12|31|9.5|n
Ham and cheese pizza, whole|1 pizza|400|260|12|31|9.5
Cheeseburger|1 piece|200|255|13.5|22|12.5
Hot dog|1 piece|130|265|10|24|14
Kebab in bread|1 piece|350|215|11|20|10|n
Serrano ham baguette|1 baguette|180|270|15.5|37|6.5|a
Omelette baguette|1 baguette|250|230|8|29|9|a
Pork and cheese baguette|1 baguette|230|260|16|28|9.5|a
Ham and cheese toastie|1 sandwich|140|270|14|26|12|an
Mixed salad with tuna|1 plate|250|80|6|4|4.6|cn
Potato and tuna mayo salad|1 serving|200|170|3.5|11|12.5|c
Gazpacho|1 glass|250|45|0.8|4|2.8|c
Ham croquettes|6 croquettes|180|225|7|21|12.5|n
Vegetable purée soup|1 plate|300|50|1.4|6.5|2|n
Noodle soup|1 plate|300|40|2|6.5|0.7|n
Fabada bean stew|1 plate|350|155|8.5|13|7.5|c
Chicken with rice|1 plate|350|150|12|17|3.5|c
Mixed sushi|8 pieces|240|145|6|25|2.3|n
Chicken burrito|1 piece|280|195|10.5|23|6.5
Fried eggs with potatoes and ham|1 plate|300|190|9|15|10.5
Tuna pie|1 slice|150|280|9|28|14.5|a
Chicken nuggets|6 pieces|110|280|15|17|17|n`,
prote:`Grilled chicken breast|1 fillet|150|160|31|0|3.6
Roast chicken thigh|1 piece|130|210|25|0|12
Grilled turkey breast|1 fillet|150|140|29|0|2
Beef steak|1 fillet|150|190|28|0|8.5
Grilled pork loin|2 fillets|130|185|28|0|8
Meatballs in sauce|5 pieces|200|165|11|7|10|c
Mixed mince (beef and pork)|1 serving|150|240|19|0|18
Grilled salmon|1 fillet|150|210|22|0|13.5|n
Baked hake|1 fillet|180|95|18|0|2.5|n
Canned tuna in water|1 can|56|110|25|0|1
Canned tuna in oil, drained|1 can|52|195|26|0|10
Canned sardines|1 can|85|205|24|0|12
Grilled prawns|1 serving|120|105|22|0.5|1.6
Fried squid rings|1 serving|150|220|14|16|11
Boiled egg|1 egg|55|150|12.6|1|10.6
Fried egg|1 egg|55|195|13.5|0.8|15.5
2-egg omelette|1 omelette|115|175|12|0.8|14|n
Serrano ham|3 slices|45|235|31|0.5|12
Cooked ham|3 slices|60|110|18|1.5|3.5
Sliced turkey breast|3 slices|60|100|18|2.5|2
Cured pork loin|5 slices|40|250|38|1|10.5
Chorizo|5 slices|40|410|22|2|35
Tofu|1 serving|125|125|13|2|7.5
Cooked chickpeas|1 plate|200|140|8|20|2.6
Cooked lentils|1 plate|200|115|9|18|0.5
Cooked white beans|1 plate|200|115|8|18|0.6`,
base:`Cooked white rice|1 plate|200|130|2.7|28|0.3
Cooked pasta|1 plate|220|150|5.5|29|0.9
Boiled potato|1 medium|180|80|1.9|17|0.1
Homemade chips|1 serving|150|275|3.5|33|14
Roast potatoes|1 serving|200|115|2.3|20|2.8
Mashed potato|1 serving|200|105|2|15|4
Cooked couscous|1 plate|200|115|3.8|23|0.3
Cooked quinoa|1 plate|180|120|4.4|21|1.9
Baguette|1 slice|60|265|8.5|54|1.4
Wholemeal bread|2 slices|70|245|10|42|3.5
Sliced white bread|2 slices|50|265|8.5|48|3.8
Toast with tomato and olive oil|1 slice|100|230|5|29|10|d
Flour tortilla|1 piece|60|305|8|50|7.5
Oats|1 bowl|50|375|13|60|7|d
Corn flakes|1 bowl|40|380|7.5|84|0.9|d
Muesli|1 bowl|50|370|10|63|7.5|d`,
fruta:`Banana|1 piece|120|90|1.1|21|0.3|dam
Apple|1 piece|180|52|0.3|12.5|0.2|am
Orange|1 piece|180|45|0.9|10|0.1
Tangerine|2 pieces|140|48|0.8|11|0.2|m
Pear|1 piece|170|55|0.4|13|0.1
Strawberries|1 bowl|150|33|0.7|6.5|0.3
Grapes|1 handful|120|70|0.7|17|0.2
Melon|1 slice|200|33|0.8|7.5|0.1
Watermelon|1 slice|250|31|0.6|7|0.2
Kiwi|1 piece|80|60|1.1|13|0.5|d
Avocado|half|80|165|2|3|16
Tomato|1 piece|130|20|0.9|3.5|0.2
Green salad with olive oil|1 plate|150|75|1.2|2.5|6.8
Cooked broccoli|1 serving|200|35|2.8|4.5|0.4
Cooked green beans|1 serving|200|32|1.9|5|0.2
Grilled vegetables|1 serving|200|70|1.7|6|4.3|n
Sautéed mushrooms|1 serving|150|60|3|2|4.3
Carrot|1 piece|80|38|0.9|8|0.2
Cooked peas|1 serving|150|78|5.4|12|0.4`,
lacteo:`Whole milk|1 glass|250|63|3.1|4.7|3.6
Semi-skimmed milk|1 glass|250|46|3.2|4.8|1.6
Oat drink|1 glass|250|45|0.8|7.5|1.3
Plain yogurt|1 pot|125|61|3.6|4.6|3.2|dm
Greek yogurt|1 pot|125|120|4.5|4|9.5
Flavoured yogurt|1 pot|125|85|3.2|12.5|2.4
High-protein yogurt|1 pot|160|60|10|4|0.4
Fresh cheese|1 tub|80|170|11|3|12.5
Fromage frais, low-fat|1 bowl|200|47|8|3.6|0.1
Mature cheese|3 wedges|40|400|26|0.5|33
Sliced cheese|2 slices|40|310|21|2|24.5
Mozzarella|1 ball|125|245|18|1.5|18.5
Ricotta|1 serving|100|100|11|3.5|4.5
Hot chocolate with milk|1 glass|250|80|3.3|11|2.4|d
Ice cream|2 scoops|100|205|3.5|24|10.5|m
Custard dessert|1 piece|125|115|3|18|3.4|m`,
snack:`Walnuts|1 handful|30|670|15|7|64|m
Almonds|1 handful|30|600|21|9|52
Peanuts|1 handful|30|595|26|13|49
Sunflower seeds|1 handful|30|590|21|15|49
Crisps|1 small bag|45|535|6|51|33
Olives|10 pieces|40|150|1|2.5|15
Plain biscuits (María)|5 biscuits|30|440|7|73|13|dm
Chocolate biscuits|3 biscuits|40|490|6|64|24|m
Croissant|1 piece|60|405|8|45|21|d
Spanish muffin (magdalena)|1 piece|40|405|6|48|21|dm
Churros|4 churros|100|350|5|40|19|d
Chocolate pastry|1 piece|80|415|7|46|22|m
Dark chocolate|4 squares|30|560|8|42|40
Milk chocolate|4 squares|30|540|7.5|57|31
Cereal bar|1 bar|25|400|6|69|11|am
Popcorn|1 bag|80|490|9|52|27
Rice cakes|3 cakes|25|385|8|81|2.8|m
Cheesecake|1 portion|120|320|6|26|21.5
Hummus|3 tablespoons|60|240|7|13|17`,
bebida:`Orange juice|1 glass|250|44|0.7|10|0.2|d
Cola|1 can|330|42|0|10.6|0
Sugar-free soft drink|1 can|330|0|0|0|0
Coffee with milk|1 cup|200|35|2|3|1.7|da
Chocolate milkshake|1 carton|200|80|3.2|12|2|m
Horchata (tiger nut drink)|1 glass|250|75|0.7|13|2.3
Sports drink|1 bottle|500|25|0|6|0
Olive oil|1 tablespoon|10|900|0|0|100
Butter|1 portion|10|745|0.7|0.6|82
Mayonnaise|1 tablespoon|15|690|1|2|75
Ketchup|1 tablespoon|17|105|1.2|24|0.2
Tomato sauce|3 tablespoons|60|80|1.4|9|4
Honey|1 tablespoon|20|315|0.4|79|0
Jam|1 tablespoon|20|245|0.4|60|0.1
Peanut butter|1 tablespoon|16|600|25|14|50
Chocolate spread|1 tablespoon|20|540|6|57|31`}).flatMap(([g,t])=>t.split('\n').map(l=>{const[n,r,q,kc0,p0,c0,f0,m='']=l.split('|'),v=[kc0,p0,c0,f0],k=q/100,[kc,p,c,f]=v.map(x=>x*k);return{n,r,g,m,q:+q,kcal:Math.round(kc/5)*5,p:Math.round(p),c:Math.round(c),f:Math.round(f),_:v.map(Number)}}));
