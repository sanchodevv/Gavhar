import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        menu: 'Menu',
        about: 'About',
        contact: 'Contact',
        profile: 'Profile',
        cart: 'Cart'
      },
      hero: {
        title: 'Delicious Fast Food',
        subtitle: 'Fresh, Fast & Always Tasty',
        description: 'Experience the best fast food in town with our premium ingredients and lightning-fast delivery.',
        orderNow: 'Order Now',
        viewMenu: 'View Menu'
      },
      menu: {
        title: 'Our Menu',
        searchPlaceholder: 'Search for food...',
        categories: 'Categories',
        all: 'All',
        burgers: 'Burgers',
        pizza: 'Pizza',
        drinks: 'Drinks',
        desserts: 'Desserts',
        addToCart: 'Add to Cart',
        spicy: 'Spicy',
        vegetarian: 'Vegetarian'
      },
      cart: {
        title: 'Your Cart',
        empty: 'Your cart is empty',
        total: 'Total',
        checkout: 'Checkout',
        continue: 'Continue Shopping',
        remove: 'Remove',
        quantity: 'Quantity'
      },
      footer: {
        about: 'About Gavhar',
        aboutText: 'Serving delicious fast food since 2020. We pride ourselves on quality ingredients and fast delivery.',
        quickLinks: 'Quick Links',
        contact: 'Contact Info',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        followUs: 'Follow Us',
        rights: 'All rights reserved.'
      }
    }
  },
  ru: {
    translation: {
      nav: {
        home: 'Главная',
        menu: 'Меню',
        about: 'О нас',
        contact: 'Контакты',
        profile: 'Профиль',
        cart: 'Корзина'
      },
      hero: {
        title: 'Вкусный Фастфуд',
        subtitle: 'Свежий, Быстрый и Всегда Вкусный',
        description: 'Насладитесь лучшим фастфудом в городе с нашими премиальными ингредиентами и молниеносной доставкой.',
        orderNow: 'Заказать',
        viewMenu: 'Посмотреть Меню'
      },
      menu: {
        title: 'Наше Меню',
        searchPlaceholder: 'Поиск блюд...',
        categories: 'Категории',
        all: 'Все',
        burgers: 'Бургеры',
        pizza: 'Пицца',
        drinks: 'Напитки',
        desserts: 'Десерты',
        addToCart: 'В Корзину',
        spicy: 'Острое',
        vegetarian: 'Вегетарианское'
      },
      cart: {
        title: 'Ваша Корзина',
        empty: 'Ваша корзина пуста',
        total: 'Итого',
        checkout: 'Оформить',
        continue: 'Продолжить Покупки',
        remove: 'Удалить',
        quantity: 'Количество'
      },
      footer: {
        about: 'О Gavhar',
        aboutText: 'Подаем вкусный фастфуд с 2020 года. Мы гордимся качественными ингредиентами и быстрой доставкой.',
        quickLinks: 'Быстрые Ссылки',
        contact: 'Контактная Информация',
        phone: 'Телефон',
        email: 'Email',
        address: 'Адрес',
        followUs: 'Подпишитесь',
        rights: 'Все права защищены.'
      }
    }
  },
  uz: {
    translation: {
      nav: {
        home: 'Bosh sahifa',
        menu: 'Menyu',
        about: 'Biz haqimizda',
        contact: 'Aloqa',
        profile: 'Profil',
        cart: 'Savat'
      },
      hero: {
        title: 'Mazali Tez Ovqat',
        subtitle: 'Yangi, Tez va Doimo Mazali',
        description: 'Premium ingredientlar va tezkor yetkazib berish bilan shahardagi eng yaxshi tez ovqatni his eting.',
        orderNow: 'Hozir buyurtma',
        viewMenu: 'Menyuni ko\'rish'
      },
      menu: {
        title: 'Bizning Menyu',
        searchPlaceholder: 'Ovqat qidirish...',
        categories: 'Kategoriyalar',
        all: 'Hammasi',
        burgers: 'Burgerlar',
        pizza: 'Pitsa',
        drinks: 'Ichimliklar',
        desserts: 'Desertlar',
        addToCart: 'Savatga qo\'shish',
        spicy: 'Achchiq',
        vegetarian: 'Vegetarian'
      },
      cart: {
        title: 'Sizning Savatingiz',
        empty: 'Savatingiz bo\'sh',
        total: 'Jami',
        checkout: 'Buyurtma berish',
        continue: 'Xaridni davom ettirish',
        remove: 'O\'chirish',
        quantity: 'Miqdor'
      },
      footer: {
        about: 'Gavhar haqida',
        aboutText: '2020 yildan beri mazali tez ovqat taqdim etamiz. Biz sifatli ingredientlar va tez yetkazib berish bilan faxrlanamiz.',
        quickLinks: 'Tezkor Havolalar',
        contact: 'Aloqa Ma\'lumotlari',
        phone: 'Telefon',
        email: 'Email',
        address: 'Manzil',
        followUs: 'Bizni kuzating',
        rights: 'Barcha huquqlar himoyalangan.'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;