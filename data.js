// Демо-данные для прототипа GiftCraft.
// Все цены, шансы и коллекции здесь вымышленные/примерные —
// в реальном приложении они будут приходить из Telegram Bot API и агрегатора цен.

window.GIFTCRAFT_DATA = {
  // Примерный курс для наглядности (1 TON ≈ 3.0 USD ≈ 270 ₽; демо-значения)
  rates: {
    tonToRub: 270,
    tonToUsd: 3.0,
    starToUsd: 0.013,
  },

  tiertargets: {
    uncommon: 'rare',
    rare: 'epic',
    epic: 'legendary',
    legendary: 'legendary',
  },

  tiers: {
    uncommon: { ru: 'Обычный+', en: 'Uncommon', color: '#34C759', bg: 'rgba(52, 199, 89, 0.16)', permille: 150, order: 1 },
    rare:     { ru: 'Редкий',   en: 'Rare',     color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.18)', permille: 200, order: 2 },
    epic:     { ru: 'Эпический',en: 'Epic',     color: '#A855F7', bg: 'rgba(168, 85, 247, 0.18)', permille: 225, order: 3 },
    legendary:{ ru: 'Легендарный', en: 'Legendary', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.2)', permille: 250, order: 4 },
  },

  backdrops: {
    obsidian: { ru: 'Обсидиан', en: 'Obsidian', c1: '#353a4a', c2: '#11131a', dot: '#6e7794', rarity: '1.5%' },
    gold:     { ru: 'Золото',   en: 'Amber Gold', c1: '#b87414', c2: '#331b02', dot: '#d98a1c', rarity: '1.0%' },
    cobalt:   { ru: 'Кобальт',  en: 'Cobalt',   c1: '#2563eb', c2: '#0d1f59', dot: '#3b82f6', rarity: '2.0%' },
    emerald:  { ru: 'Изумруд',  en: 'Emerald',  c1: '#059669', c2: '#063326', dot: '#10b981', rarity: '2.0%' },
    amethyst: { ru: 'Аметист',  en: 'Amethyst', c1: '#9333ea', c2: '#2e0b54', dot: '#a855f7', rarity: '1.8%' },
    ruby:     { ru: 'Рубин',    en: 'Ruby',     c1: '#e11d48', c2: '#450717', dot: '#f43f5e', rarity: '1.2%' },
  },

  symbols: {
    star:     { ru: 'Звезда',  en: 'Star' },
    crown:    { ru: 'Корона',  en: 'Crown' },
    bolt:     { ru: 'Молния',  en: 'Bolt' },
    diamond:  { ru: 'Алмаз',   en: 'Diamond' },
    moon:     { ru: 'Луна',    en: 'Moon' },
  },

  collections: {
    bear: {
      ru: 'Плюшевый мишка',
      en: 'Plush Bear',
      // Ориентировочные «флоры» (минимальные цены) по редкостям в TON
      targetFloor: { uncommon: 2.8, rare: 18.5, epic: 56.0, legendary: 195.0 },
    },
    cat: {
      ru: 'Кибер-кот',
      en: 'Cyber Cat',
      targetFloor: { uncommon: 4.1, rare: 31.0, epic: 88.0, legendary: 290.0 },
    },
    starbox: {
      ru: 'Кристалл-звезда',
      en: 'Crystal Star',
      targetFloor: { uncommon: 1.9, rare: 12.0, epic: 38.0, legendary: 125.0 },
    },
  },

  // Примерные «экземпляры» подарков (часть помечена owned: true — якобы уже в профиле)
  gifts: [
    // --- Плюшевый мишка ---
    { id: 'b1', collection: 'bear', number: 142,  model: { ru: 'Классик', en: 'Classic' },      tier: 'uncommon', backdrop: 'obsidian', symbol: 'star',    floorTon: 3.1,  market: 'Portals',  owned: true,  cooldownHours: 0 },
    { id: 'b2', collection: 'bear', number: 894,  model: { ru: 'Уютный', en: 'Cozy' },          tier: 'uncommon', backdrop: 'obsidian', symbol: 'crown',   floorTon: 3.3,  market: 'MRKT',     owned: true,  cooldownHours: 0 },
    { id: 'b3', collection: 'bear', number: 2310, model: { ru: 'Сладкоежка', en: 'Honey' },     tier: 'uncommon', backdrop: 'gold',     symbol: 'star',    floorTon: 3.5,  market: 'Telegram', owned: true,  cooldownHours: 0 },
    { id: 'b4', collection: 'bear', number: 4812, model: { ru: 'Сонный', en: 'Sleepy' },        tier: 'uncommon', backdrop: 'obsidian', symbol: 'star',    floorTon: 2.8,  market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 'b5', collection: 'bear', number: 6105, model: { ru: 'Турист', en: 'Camper' },        tier: 'uncommon', backdrop: 'cobalt',   symbol: 'moon',    floorTon: 2.9,  market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 'b6', collection: 'bear', number: 519,  model: { ru: 'Новичок', en: 'Rookie' },       tier: 'uncommon', backdrop: 'obsidian', symbol: 'diamond', floorTon: 3.0,  market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 'b7', collection: 'bear', number: 77,   model: { ru: 'Астронавт', en: 'Astronaut' },  tier: 'rare',     backdrop: 'obsidian', symbol: 'star',    floorTon: 19.5, market: 'Telegram', owned: true,  cooldownHours: 14 },
    { id: 'b8', collection: 'bear', number: 308,  model: { ru: 'Пилот', en: 'Pilot' },          tier: 'rare',     backdrop: 'cobalt',   symbol: 'bolt',    floorTon: 18.5, market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 'b9', collection: 'bear', number: 412,  model: { ru: 'Дайвер', en: 'Diver' },         tier: 'rare',     backdrop: 'emerald',  symbol: 'diamond', floorTon: 19.0, market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 'b10', collection: 'bear', number: 29,  model: { ru: 'Самурай', en: 'Samurai' },      tier: 'epic',     backdrop: 'ruby',     symbol: 'crown',   floorTon: 58.0, market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 'b11', collection: 'bear', number: 7,   model: { ru: 'Золотой король', en: 'Gold King' }, tier: 'legendary', backdrop: 'gold', symbol: 'crown',  floorTon: 210.0, market: 'Telegram', owned: false, cooldownHours: 0 },

    // --- Кибер-кот ---
    { id: 'c1', collection: 'cat', number: 404,   model: { ru: 'Неон', en: 'Neon' },            tier: 'uncommon', backdrop: 'amethyst', symbol: 'bolt',    floorTon: 4.2,  market: 'Portals',  owned: true,  cooldownHours: 0 },
    { id: 'c2', collection: 'cat', number: 1024,  model: { ru: 'Пиксель', en: 'Pixel' },        tier: 'uncommon', backdrop: 'obsidian', symbol: 'bolt',    floorTon: 4.5,  market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 'c3', collection: 'cat', number: 1988,  model: { ru: 'Глитч', en: 'Glitch' },         tier: 'uncommon', backdrop: 'amethyst', symbol: 'moon',    floorTon: 4.1,  market: 'Telegram', owned: false, cooldownHours: 0 },
    { id: 'c4', collection: 'cat', number: 3321,  model: { ru: 'Байт', en: 'Byte' },            tier: 'uncommon', backdrop: 'amethyst', symbol: 'bolt',    floorTon: 4.4,  market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 'c5', collection: 'cat', number: 128,   model: { ru: 'Хакер', en: 'Hacker' },         tier: 'rare',     backdrop: 'emerald',  symbol: 'bolt',    floorTon: 26.0, market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 'c6', collection: 'cat', number: 52,    model: { ru: 'Кибер-ниндзя', en: 'Synth' },   tier: 'epic',     backdrop: 'obsidian', symbol: 'diamond', floorTon: 84.0, market: 'Telegram', owned: false, cooldownHours: 0 },
    { id: 'c7', collection: 'cat', number: 3,     model: { ru: 'Омега', en: 'Omega' },          tier: 'legendary', backdrop: 'amethyst', symbol: 'crown',  floorTon: 310.0, market: 'MRKT',    owned: false, cooldownHours: 0 },

    // --- Кристалл-звезда ---
    { id: 's1', collection: 'starbox', number: 912,  model: { ru: 'Искра', en: 'Spark' },       tier: 'uncommon', backdrop: 'gold',     symbol: 'star',    floorTon: 2.0,  market: 'Telegram', owned: true,  cooldownHours: 0 },
    { id: 's2', collection: 'starbox', number: 1502, model: { ru: 'Кварц', en: 'Quartz' },      tier: 'uncommon', backdrop: 'gold',     symbol: 'diamond', floorTon: 2.2,  market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 's3', collection: 'starbox', number: 2777, model: { ru: 'Луч', en: 'Ray' },           tier: 'uncommon', backdrop: 'gold',     symbol: 'star',    floorTon: 1.9,  market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 's4', collection: 'starbox', number: 3890, model: { ru: 'Топаз', en: 'Topaz' },       tier: 'uncommon', backdrop: 'gold',     symbol: 'star',    floorTon: 2.1,  market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 's5', collection: 'starbox', number: 88,   model: { ru: 'Сапфир', en: 'Sapphire' },   tier: 'rare',     backdrop: 'cobalt',   symbol: 'diamond', floorTon: 12.5, market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 's6', collection: 'starbox', number: 11,   model: { ru: 'Сверхновая', en: 'Supernova' }, tier: 'epic',  backdrop: 'gold',     symbol: 'crown',   floorTon: 39.0, market: 'Telegram', owned: false, cooldownHours: 0 },
  ],

  defaultWishlist: [
    { giftId: 'b1',  reserved: false },
    { giftId: 'b7',  reserved: true },
    { giftId: 'b11', reserved: false },
  ],

  defaultAlerts: [
    { id: 'a1', collection: 'bear', backdrop: 'obsidian', symbol: '', maxTon: 3.0, active: true },
  ],

  // Встроенный словарь для обучения пользователя простыми словами
  glossary: {
    craft: {
      title: 'Что такое крафт?',
      text: 'В Telegram можно взять от 1 до 4 улучшенных (коллекционных) подарков одной серии и «сплавить» их в один более редкий. Чем больше подарков положишь — тем выше шанс, но при неудаче все вложенные подарки сгорают навсегда.',
    },
    floor: {
      title: 'Что такое «флор»?',
      text: 'От английского floor («пол») — это просто самая низкая цена, за которую похожий подарок прямо сейчас можно купить на маркете. Как самая дешёвая квартира в доме.',
    },
    ev: {
      title: 'Как считается выгода (EV)?',
      text: 'Мы умножаем цену редкого подарка на шанс успеха и сравниваем с тем, сколько ты тратишь. Например: шанс 60%, приз стоит 18 TON → «средняя отдача» 10.8 TON. Если ты вкладываешь 12 TON, на дистанции это минус — проще купить готовый. Это математика для справки, а не гарантия.',
    },
    traits: {
      title: 'Наследование фона и символа',
      text: 'У каждого коллекционного подарка есть фон (цвет) и символ (узор). Если сложить в крафт 3–4 подарка с одинаковым фоном (например, «Обсидиан»), шанс сохранить этот фон в новом подарке резко растёт.',
    },
    readonly: {
      title: 'Почему написано «Только просмотр»?',
      text: 'Наше приложение никогда не просит ключи от кошелька и права на перевод подарков. Оно только читает открытые данные и подсказывает, как справочник цен. Украсть подарки через такой режим невозможно — поэтому пользователи ему доверяют.',
    },
    cooldown: {
      title: 'Почему подарок «на паузе» (кулдаун)?',
      text: 'Telegram ставит временный таймер (в API он называется can_craft_at) на только что купленные или переданные подарки — пока он не закончится, в крафт их положить нельзя.',
    },
    miniapp: {
      title: 'Что такое Mini App?',
      text: 'Это мини-сайт, который открывается прямо внутри Telegram (как твой Walt). Пользователю ничего не нужно скачивать из App Store или переподписывать через Xcode.',
    },
    wishlist: {
      title: 'Зачем тут вишлист?',
      text: 'Это бесплатный способ находить новых пользователей («виральность»). Человек собирает список подарков мечты, ставит ссылку в профиль, друзья заходят посмотреть — и часть из них сама начинает пользоваться твоим приложением.',
    },
    stars: {
      title: 'Как работают Звёзды (Stars)?',
      text: 'Это внутренняя валюта Telegram для оплаты цифровых подписок внутри ботов. Telegram держит заработанные Звёзды 21 день (от 1 000 шт.), затем их выводят через Fragment в монету TON.',
    },
  },
};
