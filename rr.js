
const products = [
    // TAKOYAKI
    {
        id: 1,
        name: 'Takoyaki (Octobits)',
        category: 'Takoyaki',
        price: 60, desc1: '4 pcs',
        price1: 85, desc2: '6 pcs',
        price2: 110, desc3: '8 pcs',
        price3: 150, desc4: '12 pcs',
        price4: 190, desc5: '16 pcs',
        price5: 270, desc6: '24 pcs',
        img: 'assets/oktobits-takoyaki.jpg'
    },
     {
        id: 2,
        name: 'Meatsy- Yaki (Ham & Cheese)',
        category: 'Takoyaki',
        price: 55, desc1: '4 pcs',
        price1: 80, desc2: '6 pcs',
        price2: 100, desc3: '8 pcs',
        price3: 140, desc4: '12 pcs',
        price4: 180, desc5: '16 pcs',
        price5: 250, desc6: '24 pcs',
        img: 'assets/meatsy-yaki-hamandcheese-takoyaki.jpg'
    },
    {
        id: 3,
        name: 'Takoyaki (Crabstick)',
        category: 'Takoyaki',
        price: 55, desc1: '4 pcs',
        price1: 80, desc2: '6 pcs',
        price2: 100, desc3: '8 pcs',
        price3: 140, desc4: '12 pcs',
        price4: 180, desc5: '16 pcs',
        price5: 250, desc6: '24 pcs',
        img: 'assets/crab-sticks-takoyaki.jpg'
    },
   {
        id: 4,
        name: 'Ibiyake (Shrimp)',
        category: 'Takoyaki',
        price: 55, desc1: '4 pcs',
        price1: 80, desc2: '6 pcs',
        price2: 100, desc3: '8 pcs',
        price3: 140, desc4: '12 pcs',
        price4: 180, desc5: '16 pcs',
        price5: 250, desc6: '24 pcs',
        img: 'assets/ibiyaki-shrimp-takoyaki.jpg'
    },

    // CHICKEN WINGS
    {
        id: 5,
        name: 'Wings N’ Rice',
        category: 'Chicken Wings',
        price: 110,
        desc: 'Chicken wings with rice',
        img: 'assets/cw.jpg'
    },
    {
        id: 6,
        name: 'Dozen Wings',
        category: 'Chicken Wings',
        price: 349,
        desc: '12 pieces',
        img: 'assets/dozen-cw.jpg'
    },
    {
        id: 7,
        name: 'Regular Wings',
        category: 'Chicken Wings',
        price: 519,
        desc: '18 pieces',
        img: 'assets/reg-cw.jpg'
    },
    {
        id: 8,
        name: 'Family Wings',
        category: ' Chicken Wings',
        price: 649,
        desc: '24 pieces',
        img: 'assets/fam-cw.jpg'
    },
    {
        id: 9,
        name: 'Party Wings',
        category: ' Chicken Wings',
        price: 1249,
        desc: '48 pieces',
        img: 'assets/party-cw.jpg'
    },

    // RICE MEALS
    {
        id: 10,
        name: 'Pork Sisig with Rice',
        category: 'Meals',
        price: 120,
        desc: 'Pork sisig with rice',
        img: 'assets/pork-rm.jpg'
    },
    {
        id: 11,
        name: 'Chicken Sisig with Rice',
        category: 'Meals',
        price: 100,
        desc: 'Chicken sisig with rice',
        img: 'assets/chicksilog.jpg'
    },
    {
        id: 12,
        name: 'Beef Burger Steak',
        category: 'Meals',
        price: 85,
        desc: 'Burger steak with rice',
        img: 'assets/bs-rm.jpg'
    },
     {
        id: 13,
        name: 'Hungarian Sausage',
        category: 'Meals',
        price: 85,
        desc: 'Hungarian Sausage with rice',
        img: 'assets/hungarian-sausage.jpg'
    },
     {
        id: 14,
        name: 'Nuggets',
        category: 'Meals',
        price: 85,
        desc: 'Nuggets with rice',
        img: 'assets/nuggs-rm.jpg'
    },
    {
        id: 15,
        name: 'Tapa Silog',
        category: 'Meals',
        price: 100,
        desc: 'Silog meal',
        img: 'assets/tapsilog.jpg'
    },
    {
        id: 16,
        name: 'Tocino Silog',
        category: 'Meals',
        price: 70,
        desc: 'Silog meal',
        img: 'assets/tosilog.jpg'
    },
    {
        id: 17,
        name: 'Hotdog Silog',
        category: 'Meals',
        price: 70,
        desc: 'Silog meal',
        img: 'assets/hotdog-rm.jpg'
    },
    {
        id: 18,
        name: 'Corn Beef Silog',
        category: 'Meals',
        price: 80,
        desc: 'Silog meal',
        img: 'assets/cb-rm.jpg'
    },
    {
        id: 19,
        name: 'Porkchop Silog',
        category: 'Meals',
        price: 70,
        desc: 'Silog meal',
        img: 'assets/porksilog-rm.jpg'
    },
    {
        id: 20,
        name: 'Tocino Silog',
        category: 'Meals',
        price: 90,
        desc: 'Silog meal',
        img: 'assets/tosilog.jpg'
    },
    {
        id: 21,
        name: 'Chicken Silog',
        category: 'Meals',
        price: 90,
        desc: 'Silog meal',
        img: 'assets/chicksilog.jpg'
    },
    {
        id: 22,
        name: 'Spam Silog',
        category: 'Meals',
        price: 80,
        desc: 'Silog meal',
        img: 'assets/spam-rm.jpg'
    },

    // BURGERS AND SANDWICHES
    {
        id: 23,
        name: 'Bacon Mushroom Melt',
        category: 'Burgers',
        price: 100, desc1: 'Ala carte burger',
        price1: 110, desc2: 'With Fries',
        price2: 140, desc3: 'With Fries & Milktea',
        img: 'assets/.jpg'
    },
     {
        id: 24,
        name: 'Cheesy Beef Burger',
        category: 'Burgers',
        price: 90, desc1: 'Ala carte burger',
        price1: 100, desc2: 'With Fries',
        price2: 130, desc3: 'With Fries & Milktea',
        img: 'assets/cheesy-beef-burger.jpg'
    },
      {
        id: 25,
        name: 'Club House',
        category: 'Burgers',
        price: 90, desc1: 'Ala carte burger',
        price1: 100, desc2: 'With Fries',
        price2: 130, desc3: 'With Fries & Milktea',
        img: 'assets/clubhouse-with-fries.jpg'
    },
      {
        id: 26,
        name: 'Tuna',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/.jpg'
    },
     {
        id: 27,
        name: 'Ham & Cheese',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/.jpg'
    },
     {
        id: 28,
        name: 'Hotdog',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/.jpg'
    },
     {
        id: 29,
        name: 'Hungarian Sandwitch',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/.jpg'
    },

    // FINGER FOODS
    {
        id: 32,
        name: 'French Fries',
        category: 'Finger food',
        price: 30, desc1: 'Solo serving',
        price1: 60, desc2: 'Duo',
        price2: 30, desc3: 'Group',
        img: 'assets/flavored-fries.jpg'
    },
     {
        id: 33,
        name: 'Hash Brown',
        category: 'Finger food',
        price: 29, desc1: 'Solo serving',
        price1: 58, desc2: 'Duo',
        price2: 110, desc3: 'Group',
        img: 'assets/hash-brown-duo-finger.jpg'
    },
     {
        id: 34,
        name: 'Cheese Sticks',
        category: 'Finger food',
        price: 35, desc1: 'Solo serving',
        price1: 50, desc2: 'Duo',
        price2: 70, desc3: 'Group',
        img: 'assets/cheese-sticks-solo.jpg'
    },
  {
        id: 35,
        name: 'Cheese Overload',
        category: 'Finger food',
        price: 80, desc1: 'Duo',
        price1: 125, desc2: 'Group',
        img: 'assets/cheese-overload-duo.jpg'
    },
  {
        id: 36,
        name: 'Beef N Cheese',
        category: 'Finger food',
        price: 90, desc1: 'Duo',
        price1: 135, desc1: 'Group',
        img: 'assets/.jpg'
    },
    {
        id: 37,
        name: 'Garlic Parmesan',
        category: 'Finger food',
        price: 90, desc1: 'Duo',
        price1: 135, desc1: 'Group',
        img: 'assets/finger-foods.jpg'
    },
    {
        id: 38,
        name: 'Chicken Nuggets',
        category: 'Finger food',
        price: 69, desc1: 'Duo',
        price1: 110, desc1: 'Group',
        img: 'assets/.jpg'
    },
     {
        id: 39,
        name: 'Potato Wedge',
        category: 'Finger food',
        price: 75, desc1: 'Duo',
        price1: 110, desc1: 'Group',
        img: 'assets/potato-wedge-duo.jpg'
    },
    {
        id: 40,
        name: 'Nachos Overload',
        category: 'Finger food',
        price: 130, desc1: 'Group',
        img: 'assets/nachos-overload-group.jpg'
    },
    // DRINKS
    {
    //Milktea
        id: 41,
        flavor: 'Okinawa',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/okinawa-milktea.jpg'
    },
    {
        id: 42,
        flavor: 'Wintermelon',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/wintermelon-milktea.jpg'
    },
    {
        id: 43,
        flavor: 'Hokkaido',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/hokkaido-milktea.jpg'
    },
    {
        id: 44,
        flavor: 'Matcha',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/matcha-milktea.jpg'
    },
    {
        id: 45,
        flavor: 'Taro',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/taro-milktea.jpg'
    },
    {
        id: 46,
        flavor: 'Salted Caramel',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/salted-caramel-milktea.jpg'
    },
    {
        id: 47,
       flavor: 'Red Velvet',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/red-velvet-milktea.jpg'
    },
    {
        id: 48,
        flavor: 'Chocolate',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/choc-milktea.jpg'
    },
     {
        id: 49,
        flavor: 'Dark Chocolate',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/dark-choc-milktea.jpg'
    },
 {
        id: 50,
        flavor: 'Cheese Cake',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/cheesecake-milktea.jpg'
    },
    {
     id: 51,
        flavor: 'Nutella',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/nutella-milktea.jpg'
    },
      {
     id: 52,
        flavor: 'Creamy Avocado',
        category: 'Milktea',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/creamy-avo-milktea.jpg'
    },

    //Frappe
      {
     id: 53,
        flavor: 'Chocolate',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/chocolate-frappe.jpg'
    },
    {
     id: 54,
        flavor: 'Double Dutch',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/double-dutch-frappe.jpg'
    },
    {
     id: 55,
        flavor: 'Cookies and Cream',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/cookies-and-cream-frappe.jpg'
    },
    {
     id: 56,
        flavor: 'Matcha',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/matcha-frappe.jpg'
    },
    {
     id: 57,
        flavor: 'Red Velvet',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/red-velvet-frappe.jpg'
    },
    {
     id: 58,
        flavor: 'Black Forest',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/black-forest.jpg'
    },
    {
     id: 59,
        flavor: 'Java Chip',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/java-chip-frappe(1).jpg'
    },
    {
     id: 60,
        flavor: 'Strawberry',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/strawberry-frappe.jpg'
    },
    {
     id: 61,
        flavor: 'Blueberry',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/blueberry-frappe.jpg'
    },
    {
     id: 62,
        flavor: 'Creamy Avocado',
        category: 'Frappe',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/creamy-avocado-frappe.jpg'
    },
    //BEVERAGE
    //Milk series
    {
     id: 63,
        flavor: 'Strawberry Milk',
        category: 'Beverage(Milk)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/straw-milk.jpg'
    },
     {
     id: 64,
        flavor: 'Blueberry Milk',
        category: 'Beverage(Milk)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/bluebmilk.jpg'
    },
     {
     id: 65,
        flavor: 'Matcha Milk',
        category: 'Beverage(Milk)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/matcha-milk.jpg'
    },
     {
     id: 66,
        flavor: 'Mango Milk',
        category: 'Beverage(Milk)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/mango-milk.jpg'
    },
     {
     id: 67,
        flavor: 'Choco Oreo Milk',
        category: 'Beverage(Milk)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/chocoreo-milk.jpg'
    },
     {
     id: 68,
        flavor: 'Oreo Milk',
        category: 'Beverage(Milk)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/oreo-milk-series.jpg'
    },
    //Summer coolers
     {
     id: 69,
        flavor: 'Blue Lemonade',
        category: 'Beverage(Summer coolers)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 70, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 70,
        flavor: 'Lemon Cucumber',
        category: 'Beverage(Summer coolers)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 70, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 71,
        flavor: 'Mango Grahan Shake',
        category: 'Beverage(Summer coolers)',
        price: 80, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 72,
        flavor: 'Oreo Cheesecake Shake',
        category: 'Beverage(Summer coolers)',
        price: 80, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    //milk series
     {
     id: 73,
        flavor: 'Strawberry Matcha',
        category: 'Beverage(Milk series)',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    //Hot drinks
     {
     id: 74,
        flavor: 'Americano',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 75,
        flavor: 'Capuccino',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 76,
        flavor: 'Latte',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 77,
        flavor: 'Mocha',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 78,
        flavor: 'Caramel',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 79,
        flavor: 'Matcha',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 80,
        flavor: 'Spanish Latte',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 81,
        flavor: 'Vanilla Latte',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 82,
        flavor: 'Sakura Latte',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 83,
        flavor: 'Dark Choco',
        category: 'Beverage(Hot drinks)',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
    //Soda pop
    {
     id: 84,
        flavor: 'Lemon',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/lemon-sp.jpg'
    },
    {
     id: 85,
        flavor: 'Blueberry',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/blueb-sp.jpg'
    },
    {
     id: 86,
        flavor: 'Mango',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/mango-sp.jpg'
    },
    {
     id: 87,
        flavor: 'Green Apple',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/apple-sp.jpg'
    },
    {
     id: 88,
        flavor: 'Strawberry',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/strawb-sp.jpg'
    },
    {
     id: 89,
        flavor: 'Lychee',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/yakult-sp.jpg'
    },
    {
     id: 90,
        flavor: 'Kiwi',
        category: 'Beverage(Soda pop)',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/kiwi-sp.jpg'
    },

    //Yakult tea
    { 
     id: 73,
        flavor: 'Lemon',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/lemon-ytea.jpg'
    },
     {
     id: 73,
        flavor: 'Blueberry',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/blue-ytea.jpg'
    },
     {
     id: 73,
        flavor: 'Mango',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/mango-ytea.jpg'
    },
     {
     id: 73,
        flavor: 'Green Apple',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/gapple-ytea.jpg'
    },
     {
     id: 73,
        flavor: 'Strawberry',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/straw-ytea.jpg'
    },
     {
     id: 73,
        flavor: 'Lychee',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/lychee-ytea.jpg'
    },
     {
     id: 73,
        flavor: 'Kiwi',
        category: 'Beverage(Yakult tea)',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/kiwi-ytea.jpg'
    },

    //Fruit tea
    {
     id: 73,
        flavor: 'Lemon',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
     {
     id: 73,
        flavor: 'Blueberry',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
     {
     id: 73,
        flavor: 'Mango',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
     {
     id: 73,
        flavor: 'Green Apple',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
     {
     id: 73,
        flavor: 'Strawberry',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
     {
     id: 73,
        flavor: 'Lychee',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
     {
     id: 73,
        flavor: 'Kiwi',
        category: 'Beverage(Fruit tea)',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    ];

const menuGrid = document.getElementById("menuGrid");
const categoryRow = document.getElementById("categoryRow");

function displayProducts(category) {

    // Filter the products
    const filteredProducts = category === "All"
        ? products
        : products.filter(product=> product.category === category);

    // Display the filtered products
    renderProducts(filteredProducts);
}

function myFunction() {
    var x = document.getElementById("myTopnav");
    if (x.className === "navlinks") {
    x.className += " responsive";
} else {
    x.className = "navlinks";
}
}

// Click category buttons
categoryRow.addEventListener("click", function(event) {

    const button = event.target.closest(".chip");
    if (!button) return;

    const category = button.getAttribute("food-category");

    // Change active button
    document.querySelectorAll("[food-category]").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    // Display products
    displayProducts(category);
});

function renderProducts(productList) {
    menuGrid.innerHTML = "";

    productList.forEach(product => {
        menuGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.desc || ""}</p>
                    <p>₱${product.price || product.price1}</p>
                </div>
            </div>
        `;
    });
}
displayProducts("All");