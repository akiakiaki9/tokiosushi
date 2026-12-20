// ============================================================
// TOKIO SUSHI — ПОЛНОЕ МЕНЮ
// Фото: /images/menu/{id}.png
// ============================================================

export const CATEGORIES = [
  { id: 'all', name: 'Всё меню', emoji: '🍽' },
  { id: 'mini', name: 'Мини-роллы', emoji: '🍥' },
  { id: 'rolls', name: 'Роллы', emoji: '🍣' },
  { id: 'baked', name: 'Запечённые', emoji: '🔥' },
  { id: 'signature', name: 'Фирменные', emoji: '⭐' },
  // { id: 'hot', name: 'Горячие роллы', emoji: '🍤' },
  { id: 'sushi', name: 'Суши', emoji: '🍙' },
  // { id: 'sandwich', name: 'Сэндвичи', emoji: '🥪' },
  { id: 'sets', name: 'Сеты', emoji: '🍱' },
  { id: 'pizza', name: 'Пиццы', emoji: '🍕' },
  { id: 'khachapuri', name: 'Хачапури', emoji: '🧀' },
  { id: 'onigiri', name: 'Онигири', emoji: '🍙' },
  { id: 'rice', name: 'Рис', emoji: '🍚' },
  { id: 'salads', name: 'Салаты', emoji: '🥗' },
  { id: 'snacks', name: 'Закуски', emoji: '🍟' },
  { id: 'sauces', name: 'Соусы', emoji: '🥫' },
];

export const MENU = [
  // ============================================================
  // 1. МИНИ-РОЛЛЫ (id 1–6)
  // ============================================================
  {
    id: 1, name: 'Ролл с огурцом', price: 15000, category: 'mini', image: '/images/menu/1.png',
    description: 'Огурец, кунжут. 8 шт.'
  },
  {
    id: 2, name: 'Ролл с тунцом', price: 28000, category: 'mini', image: '/images/menu/2.png',
    description: 'Тунец. 8 шт.'
  },
  {
    id: 3, name: 'Ролл с крабом', price: 20000, category: 'mini', image: '/images/menu/3.png',
    description: 'Снежный краб, масаго, майонез. 8 шт.'
  },
  {
    id: 4, name: 'Ролл с лососем', price: 25000, category: 'mini', image: '/images/menu/4.png',
    description: 'Лосось. 8 шт.'
  },
  {
    id: 5, name: 'Ролл с креветкой', price: 28000, category: 'mini', image: '/images/menu/5.png',
    description: 'Креветка, масаго. 8 шт.'
  },
  {
    id: 6, name: 'Ролл с угрём', price: 27000, category: 'mini', image: '/images/menu/6.png',
    description: 'Угорь, огурец, кунжут. 8 шт.'
  },

  // ============================================================
  // 2. РОЛЛЫ (id 7–40)
  // ============================================================
  {
    id: 7, name: 'Сливочный Куисей', price: 45000, category: 'rolls', image: '/images/menu/7.png',
    description: 'Сливочный сыр, копчёный лосось, огурец, масаго. 8 шт.'
  },
  {
    id: 8, name: 'Сливочный Сальмон', price: 40000, category: 'rolls', image: '/images/menu/8.png',
    description: 'Лосось, сливочный сыр, салат айсберг. 8 шт.'
  },
  {
    id: 9, name: 'Сливочная Креветка', price: 46000, category: 'rolls', image: '/images/menu/9.png',
    description: 'Сливочный сыр, креветка, огурец, масаго. 8 шт.'
  },
  {
    id: 10, name: 'Ролл Цезарь', price: 40000, category: 'rolls', image: '/images/menu/10.png',
    description: 'Курица, помидор, соус Цезарь, сыр моцарелла, салат айсберг. 8 шт.'
  },
  {
    id: 11, name: 'Бонито с копчёным лососем', price: 40000, category: 'rolls', image: '/images/menu/11.png',
    description: 'Копчёный лосось, сливочный сыр, огурец, стружка тунца. 8 шт.'
  },
  {
    id: 12, name: 'Тори Чиз', price: 35000, category: 'rolls', image: '/images/menu/12.png',
    description: 'Курица, сливочный сыр, соус унаги, огурец, кунжут. 8 шт.'
  },
  {
    id: 13, name: 'Бонито с угрём', price: 45000, category: 'rolls', image: '/images/menu/13.png',
    description: 'Сливочный сыр, угорь, огурец, стружка тунца. 8 шт.'
  },
  {
    id: 14, name: 'Сливочный Тунец', price: 55000, category: 'rolls', image: '/images/menu/14.png',
    description: 'Сливочный сыр, тунец, салат айсберг, масаго. 8 шт.'
  },
  {
    id: 15, name: 'Сливочный Угорь', price: 55000, category: 'rolls', image: '/images/menu/15.png',
    description: 'Сливочный сыр, угорь, такуан, масаго, соус унаги, кунжут. 8 шт.'
  },
  {
    id: 16, name: 'Окинава', price: 38000, category: 'rolls', image: '/images/menu/16.png',
    description: 'Снежный краб, сливочный сыр, масаго, огурец. 8 шт.'
  },
  {
    id: 17, name: 'Инь-Янь', price: 65000, category: 'rolls', image: '/images/menu/17.png',
    description: 'Сливочный сыр, тунец, лосось, масаго. 8 шт.'
  },
  {
    id: 18, name: 'Белые ночи', price: 40000, category: 'rolls', image: '/images/menu/18.png',
    description: 'Сливочный сыр, курица, снежный краб, огурец, соус унаги, кунжут. 8 шт.'
  },
  {
    id: 19, name: 'Эби Темпура', price: 50000, category: 'rolls', image: '/images/menu/19.png',
    description: 'Креветка, креветка темпура, масаго, огурец, спайси соус, кунжут. 8 шт.'
  },
  {
    id: 20, name: 'Бонито с тунцом', price: 50000, category: 'rolls', image: '/images/menu/20.png',
    description: 'Тунец, сливочный сыр, огурец, стружка тунца. 8 шт.'
  },
  {
    id: 21, name: 'Филадельфия Классик', price: 58000, category: 'rolls', image: '/images/menu/21.png',
    description: 'Лосось, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 22, name: 'Филадельфия Лайт с огурцом', price: 45000, category: 'rolls', image: '/images/menu/22.png',
    description: 'Лосось, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 23, name: 'Филадельфия с тунцом', price: 58000, category: 'rolls', image: '/images/menu/23.png',
    description: 'Тунец, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 24, name: 'Калифорния с лососем', price: 55000, category: 'rolls', image: '/images/menu/24.png',
    description: 'Лосось, масаго, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 25, name: 'Калифорния с креветкой', price: 55000, category: 'rolls', image: '/images/menu/25.png',
    description: 'Креветка, масаго, сливочный сыр, огурец, майонез. 8 шт.'
  },
  {
    id: 26, name: 'Дракон Делюкс', price: 58000, category: 'rolls', image: '/images/menu/26.png',
    description: 'Угорь, сливочный сыр, снежный краб, соус унаги, кунжут. 8 шт.'
  },
  {
    id: 27, name: 'Южный', price: 40000, category: 'rolls', image: '/images/menu/27.png',
    description: 'Масаго, сливочный сыр, огурец, краб, курица. 8 шт.'
  },
  {
    id: 28, name: 'Аляска', price: 58000, category: 'rolls', image: '/images/menu/28.png',
    description: 'Лосось, угорь, сливочный сыр, огурец, кунжут. 8 шт.'
  },
  {
    id: 29, name: 'Грин с копчёным лососем', price: 45000, category: 'rolls', image: '/images/menu/29.png',
    description: 'Копчёный лосось, сливочный сыр, огурец, укроп. 8 шт.'
  },
  {
    id: 30, name: 'Грин с курицей', price: 35000, category: 'rolls', image: '/images/menu/30.png',
    description: 'Копчёная курица, сливочный сыр, огурец, укроп. 8 шт.'
  },
  {
    id: 31, name: 'Филадельфия Лайт', price: 60000, category: 'rolls', image: '/images/menu/31.png',
    description: 'Сливочный сыр, лосось. 8 шт.'
  },
  {
    id: 32, name: 'Филадельфия с угрём', price: 60000, category: 'rolls', image: '/images/menu/32.png',
    description: 'Лосось, сливочный сыр, угорь, огурец. 8 шт.'
  },
  {
    id: 33, name: 'Филадельфия с креветкой', price: 55000, category: 'rolls', image: '/images/menu/33.png',
    description: 'Креветка, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 34, name: 'Норвежский', price: 50000, category: 'rolls', image: '/images/menu/34.png',
    description: 'Сливочный сыр, копчёный лосось, сырный соус, огурец. 8 шт.'
  },
  {
    id: 35, name: 'Калифорния Оранж', price: 45000, category: 'rolls', image: '/images/menu/35.png',
    description: 'Снежный краб, масаго, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 36, name: 'Асака', price: 60000, category: 'rolls', image: '/images/menu/36.png',
    description: 'Сливочный сыр, лосось, тунец, масаго, огурец, кунжут. 8 шт.'
  },
  {
    id: 37, name: 'Дракон', price: 55000, category: 'rolls', image: '/images/menu/37.png',
    description: 'Сливочный сыр, угорь, огурец, соус унаги, кунжут. 8 шт.'
  },
  {
    id: 38, name: 'Канада', price: 58000, category: 'rolls', image: '/images/menu/38.png',
    description: 'Угорь, сливочный сыр, лосось, огурец, соус унаги, масаго, кунжут. 8 шт.'
  },
  {
    id: 39, name: 'Малибу', price: 45000, category: 'rolls', image: '/images/menu/39.png',
    description: 'Лосось терияки, сливочный сыр, огурец, кунжут. 8 шт.'
  },
  {
    id: 40, name: 'Филадельфия А (опалённая карамель)', price: 45000, category: 'rolls', image: '/images/menu/40.png',
    description: 'Рис, сливочный сыр, огурец, лосось, зелёный лук, красная масаго, кунжут, соус унаги. 8 шт.'
  },

  // ============================================================
  // 3. ЗАПЕЧЁННЫЕ РОЛЛЫ (id 41–52)
  // ============================================================
  {
    id: 41, name: 'Динамит с крабом', price: 40000, category: 'baked', image: '/images/menu/41.png',
    description: 'Снежный краб, сырный соус, сливочный сыр, огурец, масаго. 8 шт.'
  },
  {
    id: 42, name: 'Динамит Спайси Кунсей', price: 40000, category: 'baked', image: '/images/menu/42.png',
    description: 'Копчёный лосось, спайси сырный соус, огурец, стружка тунца. 8 шт.'
  },
  {
    id: 43, name: 'Динамит с креветкой', price: 40000, category: 'baked', image: '/images/menu/43.png',
    description: 'Креветка, сырный соус, сливочный сыр, огурец, масаго. 8 шт.'
  },
  {
    id: 44, name: 'Динамит с лососем', price: 40000, category: 'baked', image: '/images/menu/44.png',
    description: 'Лосось, сырный соус, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 45, name: 'Динамит с угрём', price: 45000, category: 'baked', image: '/images/menu/45.png',
    description: 'Угорь, сырный соус, огурец, сливочный сыр, кунжут. 8 шт.'
  },
  {
    id: 46, name: 'Динамит с курицей', price: 28000, category: 'baked', image: '/images/menu/46.png',
    description: 'Курица, огурец, сливочный сыр, сырный соус, кунжут. 8 шт.',
    variantTitle: 'Внешний вид',
    variants: [
      { id: 'view-1', label: 'Вариант 1', price: 28000, image: '/images/menu/46.png' },
      { id: 'view-2', label: 'Вариант 2', price: 28000, image: '/images/menu/46.1.png' },
    ]
  },
  {
    id: 47, name: 'Динамит Кунсей', price: 45000, category: 'baked', image: '/images/menu/47.png',
    description: 'Лосось, огурец, сливочный сыр, сырный соус, стружка тунца. 8 шт.'
  },
  {
    id: 48, name: 'Динамит Спайси с креветкой', price: 40000, category: 'baked', image: '/images/menu/48.png',
    description: 'Креветка, спайси сырный соус, огурец, масаго. 8 шт.'
  },
  {
    id: 49, name: 'Динамит Спайси с крабом', price: 40000, category: 'baked', image: '/images/menu/49.png',
    description: 'Снежный краб, масаго, огурец, спайси сырный соус, зелёный лук. 8 шт.'
  },
  {
    id: 50, name: 'Динамит Спайси с лососем', price: 40000, category: 'baked', image: '/images/menu/50.png',
    description: 'Лосось, спайси сырный соус, огурец. 8 шт.'
  },
  {
    id: 51, name: 'Динамит Спайси с угрём', price: 45000, category: 'baked', image: '/images/menu/51.png',
    description: 'Угорь, спайси сырный соус, огурец, кунжут. 8 шт.'
  },
  {
    id: 52, name: 'Динамит Спайси с курицей', price: 28000, category: 'baked', image: '/images/menu/52.png',
    description: 'Курица, спайси сырный соус, огурец, кунжут, зелёный лук. 8 шт.'
  },

  // ============================================================
  // 4. ФИРМЕННЫЕ РОЛЛЫ (id 53–56)
  // ============================================================
  {
    id: 53, name: 'Южный запечённый', price: 35000, category: 'signature', image: '/images/menu/53.png',
    description: 'Снежный краб, курица, масаго, сырный соус, сливочный сыр, огурец. 8 шт.'
  },
  {
    id: 54, name: 'Калифорния Хот', price: 35000, category: 'signature', image: '/images/menu/54.png',
    description: 'Снежный краб, масаго, сырный соус, сыр, огурец. 8 шт.'
  },
  {
    id: 55, name: 'Миланский запечённый', price: 35000, category: 'signature', image: '/images/menu/55.png',
    description: 'Курица, сыр моцарелла, сливочный сыр, сыр чеддер, соус унаги. 8 шт.'
  },
  {
    id: 56, name: 'Капачиз', price: 28000, category: 'signature', image: '/images/menu/56.png',
    description: 'Сливочный сыр, огурец. 8 шт.'
  },

  // // ============================================================
  // // 5. ГОРЯЧИЕ РОЛЛЫ (id 57–65)
  // // Кляр входит в состав всех горячих роллов.
  // // ============================================================
  // {
  //   id: 57, name: 'Кавасаки Темпура', price: 50000, category: 'hot', image: '/images/menu/57.png',
  //   description: 'Угорь, креветка, сливочный сыр, огурец, кляр, панировочные сухари, масаго.'
  // },
  // {
  //   id: 58, name: 'Темпура с курицей', category: 'hot', image: '/images/menu/58.png',
  //   description: 'Курица, сливочный сыр, огурец, кляр, панировочные сухари.',
  //   variants: [
  //     { id: '4', label: '4 шт. / 130 г', price: 27500 },
  //     { id: '8', label: '8 шт. / 260 г', price: 55000 },
  //   ]
  // },
  // {
  //   id: 59, name: 'Сяки Темпура Терияки', price: 45000, category: 'hot', image: '/images/menu/59.png',
  //   description: 'Лосось терияки, сливочный сыр, огурец, кляр, панировка. 8 шт.'
  // },
  // {
  //   id: 60, name: 'Темпура с креветкой', category: 'hot', image: '/images/menu/60.png',
  //   description: 'Креветка, сливочный сыр, огурец, кляр, панировочные сухари, масаго.',
  //   variants: [
  //     { id: '4', label: '4 шт. / 133 г', price: 30000 },
  //     { id: '8', label: '8 шт. / 266 г', price: 60000 },
  //   ]
  // },
  // {
  //   id: 61, name: 'Йоко Гамма Темпура', price: 55000, category: 'hot', image: '/images/menu/61.png',
  //   description: 'Креветка, лосось, сливочный сыр, огурец, кляр, панировочные сухари, масаго. 8 шт.'
  // },
  // {
  //   id: 62, name: 'Темпура с крабом', category: 'hot', image: '/images/menu/62.png',
  //   description: 'Снежный краб, сливочный сыр, огурец, кляр, панировочные сухари, масаго.',
  //   variants: [
  //     { id: '4', label: '4 шт. / 133 г', price: 25000 },
  //     { id: '8', label: '8 шт. / 266 г', price: 50000 },
  //   ]
  // },
  // {
  //   id: 63, name: 'Асака Темпура', price: 55000, category: 'hot', image: '/images/menu/63.png',
  //   description: 'Тунец, лосось, сливочный сыр, огурец, кляр, панировочные сухари, масаго. 8 шт.'
  // },
  // {
  //   id: 64, name: 'Темпура с лососем', category: 'hot', image: '/images/menu/64.png',
  //   description: 'Лосось, сливочный сыр, огурец, кляр, панировочные сухари.',
  //   variants: [
  //     { id: '4', label: '4 шт. / 130 г', price: 27500 },
  //     { id: '8', label: '8 шт. / 260 г', price: 55000 },
  //   ]
  // },
  // {
  //   id: 65, name: 'Темпура с угрём', price: 50000, category: 'hot', image: '/images/menu/65.png',
  //   description: 'Угорь, сливочный сыр, огурец, кляр, панировочные сухари. 8 шт.'
  // },

  // ============================================================
  // 6. СУШИ (id 66–74)
  // ============================================================
  {
    id: 66, name: 'Суши с лососем', price: 15000, category: 'sushi', image: '/images/menu/66.png',
    description: 'Лосось. 32 г.'
  },
  {
    id: 67, name: 'Суши с угрём', price: 15000, category: 'sushi', image: '/images/menu/67.png',
    description: 'Угорь. 32 г.'
  },
  {
    id: 68, name: 'Суши с креветкой', price: 15000, category: 'sushi', image: '/images/menu/68.png',
    description: 'Креветка. 32 г.'
  },
  {
    id: 69, name: 'Суши Спайси с лососем', price: 15000, category: 'sushi', image: '/images/menu/69.png',
    description: 'Лосось, соус спайси. 37 г.'
  },
  {
    id: 70, name: 'Суши Спайси с креветкой', price: 15000, category: 'sushi', image: '/images/menu/70.png',
    description: 'Креветка, соус спайси. 37 г.'
  },
  {
    id: 71, name: 'Суши запечённый лосось', price: 15000, category: 'sushi', image: '/images/menu/71.png',
    description: 'Лосось, сырный соус. 37 г.'
  },
  {
    id: 72, name: 'Суши Спайси с угрём', price: 15000, category: 'sushi', image: '/images/menu/72.png',
    description: 'Угорь, соус спайси. 37 г.'
  },
  {
    id: 73, name: 'Суши запечённая креветка', price: 15000, category: 'sushi', image: '/images/menu/73.png',
    description: 'Креветка, соус спайси. 37 г.'
  },
  {
    id: 74, name: 'Суши запечённый угорь', price: 15000, category: 'sushi', image: '/images/menu/74.png',
    description: 'Угорь, соус спайси. 37 г.'
  },

  // // ============================================================
  // // 7. СЭНДВИЧИ (id 75–78)
  // // ============================================================
  // {
  //   id: 75, name: 'Сэндвич с лососем', price: 50000, category: 'sandwich', image: '/images/menu/75.png',
  //   description: 'Рис, масаго, кунжут, зелёный лук, сливочный сыр, соус спайси, лосось, салат айсберг, нори, кляр, панировочные сухари. 4 шт.'
  // },
  // {
  //   id: 76, name: 'Сэндвич с тунцом', price: 50000, category: 'sandwich', image: '/images/menu/76.png',
  //   description: 'Рис, масаго, кунжут, зелёный лук, тунец, спайси, лосось, салат айсберг, соус спайси, нори, кляр, панировочные сухари. 4 шт.'
  // },
  // {
  //   id: 77, name: 'Сэндвич с угрём и чуккой', price: 50000, category: 'sandwich', image: '/images/menu/77.png',
  //   description: 'Рис, масаго, кунжут, чука, нори, ореховый соус, панировочные сухари, кляр, сливочный сыр. 4 шт.'
  // },
  // {
  //   id: 78, name: 'Сэндвич с угрём', price: 50000, category: 'sandwich', image: '/images/menu/78.png',
  //   description: 'Рис, масаго, кунжут, чука, нори, ореховый соус, панировочные сухари, кляр, сливочный сыр. 4 шт.'
  // },

  // ============================================================
  // 8. СЕТЫ (id 79–108)
  // ============================================================
  {
    id: 79, name: 'Сет «Квартет Хот»', price: 145000, category: 'sets', image: '/images/menu/79.png',
    description: 'Динамит с лососем, с крабом, с креветкой, с курицей. 32 шт.'
  },
  {
    id: 80, name: 'Сет «Компания»', price: 250000, category: 'sets', image: '/images/menu/80.png',
    description: 'Тори Чиз, Калифорния Оранж, Инь-Янь, Динамит с лососем, с крабом, с курицей. 60 шт.'
  },
  {
    id: 81, name: 'Сет «Темпура 4 звезды»', price: 190000, category: 'sets', image: '/images/menu/81.png',
    description: 'Темпура с крабом, лососем, креветкой, курицей. 32 шт.'
  },
  // {
  //   id: 82, name: 'Сет «Темпура Квартет»', price: 200000, category: 'sets', image: '/images/menu/82.png',
  //   description: 'Темпура с курицей, лососем, угрём, креветкой. 32 шт.'
  // },
  {
    id: 83, name: 'Сет «Ням-Ням»', price: 170000, category: 'sets', image: '/images/menu/83.png',
    description: 'Калифорния Оранж, Калифорния Классик, Динамит с лососем, Динамит с крабом. 32 шт.'
  },
  {
    id: 84, name: 'Сет «Брикс»', price: 130000, category: 'sets', image: '/images/menu/84.png',
    description: 'Инь-Янь, Бонито с тунцом, Грин с курицей. 24 шт.'
  },
  {
    id: 85, name: 'Сет «Микс»', price: 160000, category: 'sets', image: '/images/menu/85.png',
    description: 'Сливочный Сальмон, Норвежский, Окинава, Белые ночи, Бонито с тунцом. 40 шт.'
  },
  // {
  //   id: 86, name: 'Сет «Темпура Грант»', price: 250000, category: 'sets', image: '/images/menu/86.png',
  //   description: 'Темпура с крабом, лососем, креветкой, курицей, угрём. 40 шт.'
  // },
  {
    id: 87, name: 'Сет «5 звёзд запечённый»', price: 190000, category: 'sets', image: '/images/menu/87.png',
    description: 'Динамит с лососем, крабом, креветкой, курицей, угрём. 40 шт.'
  },
  {
    id: 88, name: 'Сет «Романтика»', price: 150000, category: 'sets', image: '/images/menu/88.png',
    description: 'Ролл с лососем, с крабом, Калифорния с креветкой, Аляска. 32 шт.'
  },
  {
    id: 89, name: 'Сет «Хот Мини»', price: 120000, category: 'sets', image: '/images/menu/89.png',
    description: 'Динамит с лососем, крабом, креветкой. 24 шт.'
  },
  // {
  //   id: 90, name: 'Сет «4 на 4»', price: 160000, category: 'sets', image: '/images/menu/91.png',
  //   description: 'Темпура с лососем, крабом, Динамит с курицей, Южный запечённый. 32 шт.'
  // },
  // {
  //   id: 91, name: 'Сет «Сакура Пати»', price: 280000, category: 'sets', image: '/images/menu/90.png',
  //   description: 'Тори Чиз, Калифорния Оранж, Инь-Янь, Темпура с крабом, лососем, курицей. 48 шт.'
  // },
  {
    id: 92, name: 'Сет «Гранд Запечённый»', price: 220000, category: 'sets', image: '/images/menu/92.png',
    description: 'Динамит с лососем, крабом, креветкой, курицей, Спайси с курицей, с угрём. 48 шт. + соусы'
  },
  {
    id: 93, name: 'Сет «Мега»', price: 300000, category: 'sets', image: '/images/menu/93.png',
    description: 'Калифорния Оранж, Калифорния с лососем, Южный, Сливочный Сальмон, Динамит с лососем, курицей, угрём, крабом. 64 шт.'
  },
  {
    id: 94, name: 'Сет «Спринг»', price: 130000, category: 'sets', image: '/images/menu/94.png',
    description: 'Калифорния Оранж, Филадельфия Классик, Южный. 24 шт.'
  },
  {
    id: 95, name: 'Сет «Биг»', price: 250000, category: 'sets', image: '/images/menu/95.png',
    description: 'Сливочный Сальмон, Сливочный Тунец, Грин с курицей, Калифорния Оранж, Белые ночи, Малибу. 48 шт.'
  },
  {
    id: 96, name: 'Сет «Кан Син»', price: 85000, category: 'sets', image: '/images/menu/96.png',
    description: 'Ролл с лососем, с крабом, Белые ночи. 24 шт.'
  },
  {
    id: 97, name: 'Сет «Минор»', price: 100000, category: 'sets', image: '/images/menu/97.png',
    description: 'Суши запечённый лосось, запечённый угорь, запечённая креветка, Динамит с курицей. 14 шт.'
  },
  {
    id: 98, name: 'Сет «Минимал»', price: 130000, category: 'sets', image: '/images/menu/98.png',
    description: 'Суши с лососем, Ролл с лососем, Филадельфия Классик, Калифорния Оранж. 18 шт.'
  },
  {
    id: 99, name: 'Сет «Студенческий»', price: 95000, category: 'sets', image: '/images/menu/99.png',
    description: 'Калифорния Оранж, Филадельфия Классик, Дракон, Тори Чиз. 16 шт.'
  },
  // {
  //   id: 100, name: 'Сет «Праздничный»', price: 200000, category: 'sets', image: '/images/menu/100.png',
  //   description: 'Темпура с лососем, курицей, Динамит с шитаке, крабом, Южный запечённый. 40 шт.'
  // },
  {
    id: 101, name: 'Сет «Гармония»', price: 250000, category: 'sets', image: '/images/menu/101.png',
    description: 'Филадельфия Лайт с огурцом, Калифорния Оранж, Южный, Сливочная Креветка, Бонито с тунцом, Грин с курицей. 48 шт.'
  },
  {
    id: 102, name: 'Сет «Филадельфия»', price: 200000, category: 'sets', image: '/images/menu/102.png',
    description: 'Филадельфия Лайт, с креветкой, Лайт с огурцом, Дракон. 32 шт.'
  },
  {
    id: 103, name: 'Сет «Пятница»', price: 90000, category: 'sets', image: '/images/menu/103.png',
    description: 'Ролл с лососем, Калифорния Оранж, Тори Чиз. 24 шт.'
  },
  // {
  //   id: 104, name: 'Сет «Трио Темпура»', price: 150000, category: 'sets', image: '/images/menu/104.png',
  //   description: 'Темпура с курицей, лососем, креветкой. 24 шт.'
  // },
  {
    id: 105, name: 'Сет «Кабуки»', price: 130000, category: 'sets', image: '/images/menu/105.png',
    description: 'Суши с лососем, Спайси с угрём, Инь-Янь, Динамит с крабом. 20 шт.'
  },
  {
    id: 106, name: 'Сет «Спайси Мини»', price: 70000, category: 'sets', image: '/images/menu/106.png',
    description: 'Динамит Спайси с лососем, с крабом. 16 шт.'
  },
  {
    id: 107, name: 'Сет «Флэш»', price: 200000, category: 'sets', image: '/images/menu/107.png',
    description: 'Филадельфия Лайт, Дракон, Южный, Динамит с курицей, крабом. 40 шт.'
  },
  {
    id: 108, name: 'Сет «Старт»', price: 43000, category: 'sets', image: '/images/menu/108.png',
    description: 'Ролл с огурцом, лососем, угрём, крабом. 16 шт.'
  },

  // ============================================================
  // 9. ПИЦЦЫ (id 109–126)
  // ============================================================
  {
    id: 109, name: 'Четыре сыра', category: 'pizza', image: '/images/menu/109.png',
    description: 'Чеддер, Пармезан, сыр Гауда, Моцарелла, белый соус.',
    variants: [
      { id: '25', label: '25 см', price: 45000 },
      { id: '35', label: '35 см', price: 60000 },
    ]
  },
  {
    id: 110, name: 'Сырный цыплёнок', category: 'pizza', image: '/images/menu/110.png',
    description: 'Белый соус, Моцарелла, Пармезан, Чеддер, копчёная курица, томаты, рукола, оливковое масло.',
    variants: [
      { id: '25', label: '25 см', price: 40000 },
      { id: '35', label: '35 см', price: 55000 },
    ]
  },
  {
    id: 111, name: 'Сальмоне', category: 'pizza', image: '/images/menu/111.png',
    description: 'Белый соус, Моцарелла, лосось, каперсы, укроп, оливковое масло.',
    variants: [
      { id: '25', label: '25 см', price: 45000 },
      { id: '35', label: '35 см', price: 60000 },
    ]
  },
  {
    id: 112, name: 'Пицца Цезарь', category: 'pizza', image: '/images/menu/112.png',
    description: 'Моцарелла, курица, соус Цезарь, белый соус, айсберг, томаты.',
    variants: [
      { id: '25', label: '25 см', price: 40000 },
      { id: '35', label: '35 см', price: 55000 },
    ]
  },
  {
    id: 113, name: 'Пицца «Два вкуса»', price: 60000, category: 'pizza', image: '/images/menu/113.png',
    description: 'Половина Цезарь, половина Пепперони. 35 см.'
  },
  // {
  //   id: 114, name: 'Охотничья', category: 'pizza', image: '/images/menu/114.png',
  //   description: 'Охотничьи колбаски, ковежи, бекон, Моцарелла, красный лук, томатный соус, сладкий чили, рукола.',
  //   variants: [
  //     { id: '25', label: '25 см', price: 40000 },
  //     { id: '35', label: '35 см', price: 55000 },
  //   ]
  // },
  {
    id: 115, name: 'Микс Нью', price: 60000, category: 'pizza', image: '/images/menu/115.png',
    description: 'Половина Гавайская, половина Пепперони. 35 см.'
  },
  {
    id: 116, name: 'Пепперони Классик', category: 'pizza', image: '/images/menu/116.png',
    description: 'Моцарелла, колбаса Пепперони.',
    variants: [
      { id: '25', label: '25 см', price: 40000 },
      { id: '35', label: '35 см', price: 55000 },
    ]
  },
  {
    id: 117, name: 'Пепперони Нью', category: 'pizza', image: '/images/menu/117.png',
    description: 'Моцарелла, томатный соус, Пепперони, паприка, маслины, оливковое масло.',
    variants: [
      { id: '25', label: '25 см', price: 45000 },
      { id: '35', label: '35 см', price: 58000 },
    ]
  },
  {
    id: 118, name: 'Мясная', category: 'pizza', image: '/images/menu/118.png',
    description: 'Моцарелла, томатный соус, курица, ветчина, говядина, бекон, охотничьи колбаски, рукола, оливковое масло.',
    variants: [
      { id: '25', label: '25 см', price: 40000 },
      { id: '35', label: '35 см', price: 60000 },
    ]
  },
  {
    id: 119, name: 'Маргарита', category: 'pizza', image: '/images/menu/119.png',
    description: 'Томатный соус, Моцарелла, соус Песто.',
    variants: [
      { id: '25', label: '25 см', price: 35000 },
      { id: '35', label: '35 см', price: 50000 },
    ]
  },
  // {
  //   id: 120, name: 'Капричоза', category: 'pizza', image: '/images/menu/120.png',
  //   description: 'Белый соус, Моцарелла, белые грибы, шампиньоны, рукола.',
  //   variants: [
  //     { id: '25', label: '25 см', price: 40000 },
  //     { id: '35', label: '35 см', price: 55000 },
  //   ]
  // },
  // {
  //   id: 121, name: 'Кальцоне с ветчиной и шпинатом', price: 45000, category: 'pizza', image: '/images/menu/121.png',
  //   description: 'Белый соус, Моцарелла, ветчина, шпинат, рукола, оливковое масло. 35 см.'
  // },
  {
    id: 122, name: 'Ветчина и грибы', category: 'pizza', image: '/images/menu/122.png',
    description: 'Ветчина, грибы, Моцарелла, белый соус, рукола.',
    variants: [
      { id: '25', label: '25 см', price: 40000 },
      { id: '35', label: '35 см', price: 55000 },
    ]
  },
  {
    id: 123, name: 'Гавайская', category: 'pizza', image: '/images/menu/123.png',
    description: 'Моцарелла, копчёная курица, ананас, белый соус, рукола.',
    variants: [
      { id: '25', label: '25 см', price: 40000 },
      { id: '35', label: '35 см', price: 55000 },
    ]
  },
  {
    id: 124, name: 'Барбекю', category: 'pizza', image: '/images/menu/124.png',
    description: 'Томатный соус, Моцарелла, Пепперони, охотничьи колбаски, говяжий бекон, копчёная курица, красный лук, соус Барбекю, рукола.',
    variants: [
      { id: '25', label: '25 см', price: 45000 },
      { id: '35', label: '35 см', price: 60000 },
    ]
  },
  // {
  //   id: 125, name: 'Пицца с курицей и колбасками с соусом Песто', category: 'pizza', image: '/images/menu/125.png',
  //   description: 'Белый соус, Моцарелла, томаты, курица, охотничьи колбаски, соус Песто, оливковое масло.',
  //   variants: [
  //     { id: '25', label: '25 см', price: 40000 },
  //     { id: '35', label: '35 см', price: 55000 },
  //   ]
  // },
  {
    id: 126, name: 'Пицца Хот-Дог', price: 25000, category: 'pizza', image: '/images/menu/126.png',
    description: 'Сосиска, Моцарелла, фирменный белый соус, соус Барбекю, горчичный соус, лук фри. 25 см.'
  },

  // ============================================================
  // 10. ХАЧАПУРИ (id 127–128)
  // ============================================================
  {
    id: 127, name: 'Хачапури по-аджарски', price: 37000, category: 'khachapuri', image: '/images/menu/127.png',
    description: 'Классическое аджарское хачапури с яйцом и маслом.'
  },
  {
    id: 128, name: 'Хачапури по-мегрельски', price: 45000, category: 'khachapuri', image: '/images/menu/128.png',
    description: 'Мегрельское хачапури с двойным сыром.'
  },

  // ============================================================
  // 11. ОНИГИРИ (id 129–131)
  // ============================================================
  {
    id: 129, name: 'Онигири с крабом', price: 18000, category: 'onigiri', image: '/images/menu/129.png',
    description: 'Рис, снежный краб, ореховый соус, спайси соус, нори. 120 г.'
  },
  {
    id: 130, name: 'Онигири с лососем', price: 18000, category: 'onigiri', image: '/images/menu/130.png',
    description: 'Рис, жареный лосось, чука, ореховый соус, нори. 120 г.'
  },
  {
    id: 131, name: 'Онигири с креветкой', price: 18000, category: 'onigiri', image: '/images/menu/131.png',
    description: 'Рис, креветка, огурец, майонез.'
  },

  // ============================================================
  // 12. РИС (id 132–134)
  // ============================================================
  {
    id: 132, name: 'Рис обжаренный с овощами', price: 30000, category: 'rice', image: '/images/menu/132.png',
    description: 'Рис, овощной микс, соевый соус, яйцо.'
  },
  {
    id: 133, name: 'Рис обжаренный с креветками', price: 45000, category: 'rice', image: '/images/menu/133.png',
    description: 'Рис, креветки, овощной микс, соевый соус, яйцо.'
  },
  {
    id: 134, name: 'Рис обжаренный с курицей', price: 35000, category: 'rice', image: '/images/menu/134.png',
    description: 'Рис, курица, овощной микс, соевый соус, яйцо.'
  },

  // ============================================================
  // 13. САЛАТЫ (id 135–138)
  // ============================================================
  {
    id: 135, name: 'Салат Чукка', price: 25000, category: 'salads', image: '/images/menu/135.png',
    description: 'Водоросли чука с ореховым соусом.'
  },
  {
    id: 136, name: 'Цезарь с лососем', price: 45000, category: 'salads', image: '/images/menu/136.png',
    description: 'Айсберг, лосось, черри, соус Цезарь, гренки, сыр Моцарелла.'
  },
  {
    id: 137, name: 'Цезарь с креветкой', price: 45000, category: 'salads', image: '/images/menu/137.png',
    description: 'Айсберг, креветка, соус Цезарь, черри, гренки, сыр Моцарелла.'
  },
  {
    id: 138, name: 'Цезарь с курицей', price: 35000, category: 'salads', image: '/images/menu/138.png',
    description: 'Айсберг, курица, соус Цезарь, черри, гренки, сыр Моцарелла.'
  },

  // ============================================================
  // 14. ЗАКУСКИ (id 139–142)
  // ============================================================
  {
    id: 139, name: 'Картофель по-деревенски', price: 12000, category: 'snacks', image: '/images/menu/139.png',
    description: '150 г.'
  },
  {
    id: 140, name: 'Картофель фри', price: 12000, category: 'snacks', image: '/images/menu/140.png',
    description: '150 г.'
  },
  {
    id: 141, name: 'Креветки темпура', category: 'snacks', image: '/images/menu/141.png',
    description: 'Хрустящие креветки в кляре темпура.',
    variants: [
      { id: '3', label: '3 шт.', price: 30000 },
      { id: '5', label: '5 шт.', price: 45000 },
    ]
  },
  {
    id: 142, name: 'Тартар-хлеб', price: 15000, category: 'snacks', image: '/images/menu/142.png',
    description: 'Хрустящий тартар-хлеб.'
  },

  // ============================================================
  // 15. СОУСЫ (id 143–148)
  // ============================================================
  {
    id: 143, name: 'Соевый соус', price: 5000, category: 'sauces', image: '/images/menu/143.png',
    description: '40 г.'
  },
  {
    id: 144, name: 'Васаби', price: 5000, category: 'sauces', image: '/images/menu/144.png',
    description: '10 г.'
  },
  {
    id: 145, name: 'Имбирь', price: 5000, category: 'sauces', image: '/images/menu/145.png',
    description: '40 г.'
  },
  {
    id: 146, name: 'Спайси соус', price: 5000, category: 'sauces', image: '/images/menu/146.png',
    description: '40 г.'
  },
  {
    id: 147, name: 'Ореховый соус', price: 5000, category: 'sauces', image: '/images/menu/147.png',
    description: '40 г.'
  },
  {
    id: 148, name: 'Сырный соус', price: 5000, category: 'sauces', image: '/images/menu/148.png',
    description: '40 г.'
  },
];