'use strict';

// Stable item IDs link the bilingual catalog, saved carts, and kitchen orders.
const cafeCategories = {
  "coffee": {
    "es": "Café de especialidad",
    "en": "Specialty Coffee"
  },
  "breakfast": {
    "es": "Desayunos",
    "en": "Breakfast"
  },
  "brunch": {
    "es": "Brunch",
    "en": "Brunch"
  },
  "sandwiches": {
    "es": "Bocadillos",
    "en": "Sandwiches"
  },
  "bakery": {
    "es": "Repostería",
    "en": "Bakery"
  },
  "juice": {
    "es": "Zumos",
    "en": "Juices"
  }
};
const cafeMenu = [
  { id: "esp", category: "coffee", price: 3.25, allergens: [], diets: ["veg","vegan","sg"], image: "espresso",
    es: ["Espresso","Tueste medio, Brasil y Etiopía."],
    en: ["Espresso","Medium roast, Brazil and Ethiopia."] },
  { id: "cort", category: "coffee", price: 4, allergens: ["la"], diets: ["veg","sg"], image: "cortado",
    es: ["Cortado","Espresso con un toque de leche entera o de avena."],
    en: ["Cortado","Espresso with a splash of whole or oat milk."] },
  { id: "fw", category: "coffee", price: 4.75, allergens: ["la"], diets: ["veg","sg"], image: "flatwhite",
    es: ["Flat white de la casa","Doble ristretto con leche sedosa y un acabado de microespuma."],
    en: ["House Flat White","A double ristretto with silky steamed milk and a finish of fine microfoam."], featured: 4, badge: "coffee" },
  { id: "ccl", category: "coffee", price: 4.95, allergens: ["la"], diets: ["veg","sg"], image: "cafeconleche",
    es: ["Café con leche","En vaso, como se toma aquí."],
    en: ["Latte","Served in a glass, 12 oz."] },
  { id: "v60", category: "coffee", price: 5.5, allergens: [], diets: ["veg","vegan","sg"], image: "v60",
    es: ["Filtro V60","Café de origen que cambia cada mes."],
    en: ["Pour-over","Single-origin beans that change every month."] },
  { id: "tom", category: "breakfast", price: 7.5, allergens: ["gl"], diets: ["veg","vegan"], image: "hero",
    es: ["Tostada con tomate","Masa madre, tomate rallado, aceite de oliva virgen extra y sal en escamas."],
    en: ["Tomato Toast","Sourdough, grated tomato, extra-virgin olive oil, and flaky salt."] },
  { id: "jam", category: "breakfast", price: 11, allergens: ["gl"], diets: [], image: "jamon",
    es: ["Tostada con jamón","Tomate, jamón ibérico de cebo y aceite."],
    en: ["Prosciutto toast","Grated tomato, cured ham and olive oil."] },
  { id: "cro", category: "breakfast", price: 6.5, allergens: ["gl","la","hu","fc"], diets: ["veg"], image: "almond-croissant",
    es: ["Croissant de Almendras","Hojaldre de mantequilla, crema de almendras y almendras tostadas."],
    en: ["Almond Croissant","Flaky butter pastry filled with almond cream and topped with toasted almonds."], featured: 1, badge: "pastry" },
  { id: "sg1", category: "breakfast", price: 7, allergens: [], diets: ["veg","vegan","sg"], image: "singluten",
    es: ["Tostada sin gluten","Pan sin gluten envasado, tostadora aparte."],
    en: ["Gluten-free toast","Packaged gluten-free bread in its own toaster."] },
  { id: "des", category: "breakfast", price: 14, allergens: ["gl","la"], diets: ["veg"], image: "desayuno",
    es: ["Desayuno Almendro","Tostada con tomate, café con leche y zumo de naranja."],
    en: ["The Almond Tree breakfast","Tomato toast, a latte and fresh orange juice."] },
  { id: "bowl", category: "brunch", price: 15.5, allergens: ["se"], diets: ["veg","vegan","sg"], image: "botanical-bowl",
    es: ["Bowl Botánico","Quinoa, garbanzos especiados, aguacate, rábanos y tahini de limón."],
    en: ["Botanical Bowl","Quinoa, spiced chickpeas, avocado, radishes, and lemon tahini."], featured: 3, badge: "plant" },
  { id: "hue", category: "brunch", price: 14.5, allergens: ["hu"], diets: ["veg","sg"], image: "huevos",
    es: ["Huevos rotos con pisto","Pisto de la casa, patata confitada y pimentón de la Vera."],
    en: ["Crispy potatoes & eggs","Fried eggs over confit potatoes and house ratatouille, smoked paprika."] },
  { id: "tos", category: "brunch", price: 16, allergens: ["gl","pe","la","mo"], diets: [], image: "salmon",
    es: ["Tostada de Salmón Ahumado","Masa madre, salmón ahumado, queso crema, eneldo y mostaza con miel."],
    en: ["Smoked Salmon Toast","Sourdough with smoked salmon, cream cheese, dill, and honey mustard."], featured: 2, badge: "sourdough" },
  { id: "boc", category: "sandwiches", price: 13.5, allergens: ["gl","la"], diets: [], image: "bocadillo",
    es: ["Bocadillo de ibérico y manchego","Pan de cristal tostado, tomate y queso curado."],
    en: ["Cured ham & manchego","Toasted ciabatta, tomato and aged sheep’s cheese."] },
  { id: "veg", category: "sandwiches", price: 12, allergens: ["gl","se"], diets: ["veg","vegan"], image: "verduras",
    es: ["Bocadillo de verduras asadas","Berenjena, pimiento rojo, hummus y rúcula."],
    en: ["Roasted veggie","Eggplant, red pepper, hummus and arugula."] },
  { id: "tq", category: "bakery", price: 7, allergens: ["la","hu","gl"], diets: ["veg"], image: "tarta",
    es: ["Tarta de Queso Vasca","Cremosa por dentro, tostada por fuera y horneada cada mañana."],
    en: ["Basque Cheesecake","A creamy center and caramelized top. Baked fresh each morning."], featured: 6, badge: "pastry" },
  { id: "ban", category: "bakery", price: 4.5, allergens: ["gl","hu","fc"], diets: ["veg"], image: "bizcocho",
    es: ["Bizcocho de plátano y nuez","Con plátano muy maduro y nueces."],
    en: ["Banana walnut bread","Made with very ripe bananas and walnuts."] },
  { id: "cho", category: "bakery", price: 3.5, allergens: ["fc","so"], diets: ["veg","vegan","sg"], image: "bombon",
    es: ["Bombón de chocolate y almendra","Chocolate 70 % y almendra marcona."],
    en: ["Dark chocolate almond bite","70% dark chocolate and Marcona almonds."] },
  { id: "nar", category: "juice", price: 6, allergens: [], diets: ["veg","vegan","sg"], image: "naranja",
    es: ["Zumo de naranja natural","Exprimido al momento."],
    en: ["Fresh orange juice","Squeezed to order."] },
  { id: "ver", category: "juice", price: 8, allergens: ["ap"], diets: ["veg","vegan","sg"], image: "verde",
    es: ["Zumo verde","Manzana, apio, pepino y jengibre."],
    en: ["Green juice","Apple, celery, cucumber and ginger."] },
  { id: "avo", category: "breakfast", price: 13.5, allergens: ["gl","hu"], diets: ["veg"], image: "avocado-toast",
    es: ["Tostada de Aguacate y Huevo","Masa madre tostada, aguacate maduro, huevo frito y pimienta recién molida."],
    en: ["Avocado & Egg Toast","Toasted sourdough with ripe avocado, a fried egg, and freshly cracked pepper."], featured: 5, badge: "sourdough" },
];
