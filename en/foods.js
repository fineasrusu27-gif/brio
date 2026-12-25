/* Alimentos: nombre | ración | gramos | por 100 g: kcal, proteína, carbohidratos, grasa. Valores medios aproximados. */
const FOODG=[['plato','Meals'],['prote','Meat, fish and eggs'],['base','Bread, rice and pasta'],['fruta','Fruit and veg'],['lacteo','Dairy'],['snack','Snacks and sweets'],['bebida','Drinks and sauces']];
const FOODS=Object.entries({plato:`Spanish omelette|1 slice|150|195|6.5|14|12.5
Lentils with chorizo|1 plate|350|125|7|14|4.5
Chickpea stew (cocido)|1 plate|400|140|9|13|5.5
Mixed paella|1 plate|350|155|8|20|4.8
Rice with tomato sauce and egg|1 plate|350|165|4.5|24|5.5
Macaroni with tomato and meat|1 plate|350|155|7.5|19|5.2
Spaghetti carbonara|1 plate|350|200|8|22|8.8
Beef lasagne|1 serving|300|145|8|12|7
Ham and cheese pizza|1 portion|110|260|12|31|9.5
Ham and cheese pizza, whole|1 pizza|400|260|12|31|9.5
Cheeseburger|1 piece|200|255|13.5|22|12.5
Hot dog|1 piece|130|265|10|24|14
Kebab in bread|1 piece|350|215|11|20|10
Serrano ham baguette|1 baguette|180|270|15.5|37|6.5
Omelette baguette|1 baguette|250|230|8|29|9
Pork and cheese baguette|1 baguette|230|260|16|28|9.5
Ham and cheese toastie|1 sandwich|140|270|14|26|12
Mixed salad with tuna|1 plate|250|80|6|4|4.6
Potato and tuna mayo salad|1 serving|200|170|3.5|11|12.5
Gazpacho|1 glass|250|45|0.8|4|2.8
Ham croquettes|6 croquettes|180|225|7|21|12.5
Vegetable purée soup|1 plate|300|50|1.4|6.5|2
Noodle soup|1 plate|300|40|2|6.5|0.7
Fabada bean stew|1 plate|350|155|8.5|13|7.5
Chicken with rice|1 plate|350|150|12|17|3.5
Mixed sushi|8 pieces|240|145|6|25|2.3
Chicken burrito|1 piece|280|195|10.5|23|6.5
Fried eggs with potatoes and ham|1 plate|300|190|9|15|10.5
Tuna pie|1 slice|150|280|9|28|14.5
Chicken nuggets|6 pieces|110|280|15|17|17`,
prote:`Grilled chicken breast|1 fillet|150|160|31|0|3.6
Roast chicken thigh|1 piece|130|210|25|0|12
Grilled turkey breast|1 fillet|150|140|29|0|2
Beef steak|1 fillet|150|190|28|0|8.5
Grilled pork loin|2 fillets|130|185|28|0|8
Meatballs in sauce|5 pieces|200|165|11|7|10
Mixed mince (beef and pork)|1 serving|150|240|19|0|18
Grilled salmon|1 fillet|150|210|22|0|13.5
Baked hake|1 fillet|180|95|18|0|2.5
Canned tuna in water|1 can|56|110|25|0|1
Canned tuna in oil, drained|1 can|52|195|26|0|10
Canned sardines|1 can|85|205|24|0|12
Grilled prawns|1 serving|120|105|22|0.5|1.6
Fried squid rings|1 serving|150|220|14|16|11
Boiled egg|1 egg|55|150|12.6|1|10.6
Fried egg|1 egg|55|195|13.5|0.8|15.5
2-egg omelette|1 omelette|115|175|12|0.8|14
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
Toast with tomato and olive oil|1 slice|100|230|5|29|10
Flour tortilla|1 piece|60|305|8|50|7.5
Oats|1 bowl|50|375|13|60|7
Corn flakes|1 bowl|40|380|7.5|84|0.9
Muesli|1 bowl|50|370|10|63|7.5`,
fruta:`Banana|1 piece|120|90|1.1|21|0.3
Apple|1 piece|180|52|0.3|12.5|0.2
Orange|1 piece|180|45|0.9|10|0.1
Tangerine|2 pieces|140|48|0.8|11|0.2
Pear|1 piece|170|55|0.4|13|0.1
Strawberries|1 bowl|150|33|0.7|6.5|0.3
Grapes|1 handful|120|70|0.7|17|0.2
Melon|1 slice|200|33|0.8|7.5|0.1
Watermelon|1 slice|250|31|0.6|7|0.2
Kiwi|1 piece|80|60|1.1|13|0.5
Avocado|half|80|165|2|3|16
Tomato|1 piece|130|20|0.9|3.5|0.2
Green salad with olive oil|1 plate|150|75|1.2|2.5|6.8
Cooked broccoli|1 serving|200|35|2.8|4.5|0.4
Cooked green beans|1 serving|200|32|1.9|5|0.2
Grilled vegetables|1 serving|200|70|1.7|6|4.3
Sautéed mushrooms|1 serving|150|60|3|2|4.3
Carrot|1 piece|80|38|0.9|8|0.2
Cooked peas|1 serving|150|78|5.4|12|0.4`,
lacteo:`Whole milk|1 glass|250|63|3.1|4.7|3.6
Semi-skimmed milk|1 glass|250|46|3.2|4.8|1.6
Oat drink|1 glass|250|45|0.8|7.5|1.3
Plain yogurt|1 pot|125|61|3.6|4.6|3.2
Greek yogurt|1 pot|125|120|4.5|4|9.5
Flavoured yogurt|1 pot|125|85|3.2|12.5|2.4
High-protein yogurt|1 pot|160|60|10|4|0.4
Fresh cheese|1 tub|80|170|11|3|12.5
Fromage frais, low-fat|1 bowl|200|47|8|3.6|0.1
Mature cheese|3 wedges|40|400|26|0.5|33
Sliced cheese|2 slices|40|310|21|2|24.5
Mozzarella|1 ball|125|245|18|1.5|18.5
Ricotta|1 serving|100|100|11|3.5|4.5
Hot chocolate with milk|1 glass|250|80|3.3|11|2.4
Ice cream|2 scoops|100|205|3.5|24|10.5
Custard dessert|1 piece|125|115|3|18|3.4`,
snack:`Walnuts|1 handful|30|670|15|7|64
Almonds|1 handful|30|600|21|9|52
Peanuts|1 handful|30|595|26|13|49
Sunflower seeds|1 handful|30|590|21|15|49
Crisps|1 small bag|45|535|6|51|33
Olives|10 pieces|40|150|1|2.5|15
Plain biscuits (María)|5 biscuits|30|440|7|73|13
Chocolate biscuits|3 biscuits|40|490|6|64|24
Croissant|1 piece|60|405|8|45|21
Spanish muffin (magdalena)|1 piece|40|405|6|48|21
Churros|4 churros|100|350|5|40|19
Chocolate pastry|1 piece|80|415|7|46|22
Dark chocolate|4 squares|30|560|8|42|40
Milk chocolate|4 squares|30|540|7.5|57|31
Cereal bar|1 bar|25|400|6|69|11
Popcorn|1 bag|80|490|9|52|27
Rice cakes|3 cakes|25|385|8|81|2.8
Cheesecake|1 portion|120|320|6|26|21.5
Hummus|3 tablespoons|60|240|7|13|17`,
bebida:`Orange juice|1 glass|250|44|0.7|10|0.2
Cola|1 can|330|42|0|10.6|0
Sugar-free soft drink|1 can|330|0|0|0|0
Coffee with milk|1 cup|200|35|2|3|1.7
Chocolate milkshake|1 carton|200|80|3.2|12|2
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
Chocolate spread|1 tablespoon|20|540|6|57|31`}).flatMap(([g,t])=>t.split('\n').map(l=>{const[n,r,q,...v]=l.split('|'),k=q/100,[kc,p,c,f]=v.map(x=>x*k);return{n,r,g,q:+q,kcal:Math.round(kc/5)*5,p:Math.round(p),c:Math.round(c),f:Math.round(f),_:v.map(Number)}}));
