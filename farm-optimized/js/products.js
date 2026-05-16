// ============================================================
// ДАННЫЕ О ТОВАРАХ — единое хранилище для всего сайта
// ============================================================
const PRODUCTS = [
  // --- молочка ---
  {
    id: 1,
    category: 'dairy',
    name: 'Молоко',
    description: 'Свежее фермерское молоко, 1 л',
    price: 150,
    unit: '1 л',
    image: 'img/молоко.jpeg'
  },
  {
    id: 2,
    category: 'dairy',
    name: 'Масло сливочное',
    description: 'Натуральное сливочное масло, 200 г',
    price: 350,
    unit: '200 г',
    image: 'img/масло.png'
  },
  {
    id: 3,
    category: 'dairy',
    name: 'Творог',
    description: 'Домашний творог, 500 г',
    price: 250,
    unit: '500 г',
    image: 'img/творог.jpeg'
  },
  {
    id: 4,
    category: 'dairy',
    name: 'Сливки',
    description: 'Жирные фермерские сливки, 500 мл',
    price: 200,
    unit: '500 мл',
    image: 'img/сливки.jpeg'
  },
  {
    id: 5,
    category: 'dairy',
    name: 'Сметана',
    description: 'Деревенская сметана 25%, 400 г',
    price: 200,
    unit: '100 г',
    image: 'img/сыр.jpeg'
  },
  {
    id: 6,
    category: 'dairy',
    name: 'Кефир',
    description: 'Живой кефир 3.2%, 1 л',
    price: 130,
    unit: '1 л',
    image: 'img/кефир.webp'
  },
  // --- мясо ---
  {
    id: 7,
    category: 'meat',
    name: 'Шашлык из свинины',
    description: 'Отборная говяжье мясо, 1 кг',
    price: 850,
    unit: '1 кг',
    image: 'img/шашлык-свинина.jpg'
  },
  {
    id: 8,
    category: 'meat',
    name: 'Шашлык из курицы',
    description: 'Отборное куринное мясо, 1 кг',
    price: 550,
    unit: '1 кг',
    image: 'img/шашлык-свинина.jpg'
  },
    {
    id: 9,
    category: 'meat',
    name: 'Мясо говядина',
    description: 'Отборное горяжее мясо, 1 кг',
    price: 300,
    unit: '1 кг',
    image: 'img/мясо говядина.jpg'
  },
  {
    id: 10,
    category: 'meat',
    name: 'Курица целая',
    description: 'Домашняя курица, охлаждённая',
    price: 580,
    unit: '1 шт',
    image: 'img/мясо курицы.png'
  },
  {
    id: 11,
    category: 'meat',
    name: 'Фарш говяжий',
    description: 'Свежий говяжий фарш, 500 г',
    price: 450,
    unit: '500 г',
    image: 'img/фарш-говядина.webp'
  },
  {
    id: 12,
    category: 'meat',
    name: 'Фарш свиной',
    description: 'Свежий свиной фарш, 500 г',
    price: 470,
    unit: '500 г',
    image: 'img/Фарш-свиной.jpg'
  },
    {
    id: 13,
    category: 'meat',
    name: 'Фарш куринный',
    description: 'Свежий куринный фарш, 500 г',
    price: 445,
    unit: '500 г',
    image: 'img/фарш-курица.png'
  },
  // --- крупа ---
  {
    id: 14,
    category: 'grains',
    name: 'Гречка',
    description: 'Ядрица фермерская, 200 г',
    price: 80,
    unit: '200 г',
    image: 'img/гречка.jpeg'
  },
  {
    id: 15,
    category: 'grains',
    name: 'Перловая крупа',
    description: 'Иркутская перловка, 200 г',
    price: 80,
    unit: '200 г',
    image: 'img/перловая крупа.jpeg'
  },
    {
    id: 16,
    category: 'grains',
    name: 'Манная крупа',
    description: 'Отборная манная крупа, 200 г',
    price: 80,
    unit: '200 г',
    image: 'img/манная крупа.jpeg'
  },
  {
    id: 17,
    category: 'grains',
    name: 'Кукурузная крупа',
    description: 'Отборная кукурузная крупа, 200 г',
    price: 80,
    unit: '200 г',
    image: 'img/кукрузная-крупа.png'
  },
  {
    id: 18,
    category: 'grains',
    name: 'Булгур',
    description: 'Отборный булгур, 200 г',
    price: 80,
    unit: '200 г',
    image: 'img/булгур.webp'
  },



  {
    id: 19,
    category: 'grains',
    name: 'Пшено',
    description: 'Мелкого помола, 200 г',
    price: 80,
    unit: '200 г',
    image: 'img/пшено.jpeg'
  },
  {
    id: 20,
    category: 'grains',
    name: 'Овсянка',
    description: 'Геркулес крупный, 200 г',
    price: 70,
    unit: '200 г',
    image: 'img/овсянка.jpeg'
  },
    {
    id: 21,
    category: 'grains',
    name: 'Рис',
    description: 'Мелкого помола, 200 г',
    price: 70,
    unit: '200 г',
    image: 'img/рис.avif'
  },
  // --- удобрение ---
  {
    id: 22,
    category: 'fertilizer',
    name: 'Компост органический',
    description: 'Натуральное удобрение для всех культур, 5 кг',
    price: 300,
    unit: '5 кг',
    image: 'img/Компост органический.jpeg'
  },
  {
    id: 23,
    category: 'fertilizer',
    name: 'Навоз перепревший',
    description: 'Для улучшения структуры почвы, 10 кг',
    price: 250,
    unit: '10 кг',
    image: 'img/Навоз перепревший.jpg'
  },
  {
    id: 24,
    category: 'fertilizer',
    name: 'Зола древесная',
    description: 'Калийное удобрение, 3 кг',
    price: 150,
    unit: '3 кг',
    image: 'img/Калийное удобрение.jpg'
  },
  {
    id: 25,
    category: 'fertilizer',
    name: 'Биогумус',
    description: 'Вермикомпост высшего качества, 2 кг',
    price: 350,
    unit: '2 кг',
    image: 'img/Биогумус.jpeg'
  }
];

const CATEGORY_META = {
  dairy: {
    label: 'Молочная продукция',
  
    description: 'Кормим наших коровок, чтобы вы всегда наслаждались свежей и вкусной продукцией. Никакого порошкового молока — только настоящее, живое.'
  },
  meat: {
    label: 'Мясная продукция',
   description: 'Животные живут на свободном выгуле, питаются натуральными кормами. Мясо поступает прямо с фермы, без длительного хранения.'
  },
  grains: {
    label: 'Крупы ирк. фермеры',
  
    description: 'Крупы от иркутских фермеров — выращены без химии, обработаны бережно, чтобы сохранить все полезные вещества.'
  },
  fertilizer: {
    label: 'Удобрения для растений',

    description: 'Органические удобрения из нашего хозяйства. Огород зацветёт — и у вас будет 32 повода для улыбки!'
  }
};
