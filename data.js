// Примерные данные каталога giftcraft.
// В продакшне заменяются на ответы Telegram Bot API и агрегатора цен.

window.GIFTCRAFT_DATA = {
  rates: {
    tonToRub: 270,
    tonToUsd: 3.0,
  },

  tierNext: {
    uncommon: 'rare',
    rare: 'epic',
    epic: 'legendary',
    legendary: 'legendary',
  },

  tiers: {
    uncommon:  { ru: 'Базовый+',    en: 'Uncommon',  code: 'U', permille: 150, order: 1 },
    rare:      { ru: 'Редкий',      en: 'Rare',      code: 'R', permille: 200, order: 2 },
    epic:      { ru: 'Эпический',   en: 'Epic',      code: 'E', permille: 225, order: 3 },
    legendary: { ru: 'Легендарный', en: 'Legendary', code: 'L', permille: 250, order: 4 },
  },

  // Чистые светлые студийные пьедесталы с лёгким оттенком (белый фон рендера снимается через multiply)
  backdrops: {
    obsidian: { ru: 'Обсидиан', en: 'Obsidian', wash: '#f1f1f2', swatch: '#141414' },
    gold:     { ru: 'Золото',   en: 'Gold',     wash: '#f4f2ec', swatch: '#b5892e' },
    cobalt:   { ru: 'Кобальт',  en: 'Cobalt',   wash: '#eef2f6', swatch: '#2351a1' },
    emerald:  { ru: 'Изумруд',  en: 'Emerald',  wash: '#edf3f0', swatch: '#1c704a' },
    amethyst: { ru: 'Аметист',  en: 'Amethyst', wash: '#f2eff5', swatch: '#684291' },
    ruby:     { ru: 'Рубин',    en: 'Ruby',     wash: '#f5eeee', swatch: '#b02a2a' },
  },

  symbols: {
    star:    { ru: 'Звезда', en: 'Star' },
    crown:   { ru: 'Корона', en: 'Crown' },
    bolt:    { ru: 'Молния', en: 'Bolt' },
    diamond: { ru: 'Ромб',   en: 'Diamond' },
    moon:    { ru: 'Луна',   en: 'Moon' },
  },

  collections: {
    bear: {
      ru: 'Мишка',
      en: 'Bear',
      targetFloor: { uncommon: 2.8, rare: 18.5, epic: 56.0, legendary: 195.0 },
    },
    cat: {
      ru: 'Кибер-кот',
      en: 'Cyber Cat',
      targetFloor: { uncommon: 4.1, rare: 31.0, epic: 88.0, legendary: 290.0 },
    },
    starbox: {
      ru: 'Кристалл',
      en: 'Monolith',
      targetFloor: { uncommon: 1.9, rare: 12.0, epic: 38.0, legendary: 125.0 },
    },
  },

  images: {
    bearBase:   'assets/bear-matte.jpg',
    bearRare:   'assets/bear-gold.jpg',
    catBase:    'assets/cat-matte.jpg',
    catRare:    'assets/cat-glass.jpg',
    starBase:   'assets/star-stone.jpg',
    starRare:   'assets/star-bronze.jpg',
  },

  gifts: [
    // Мишка
    { id: 'b1',  collection: 'bear', number: 142,  model: { ru: 'Глина',    en: 'Clay' },      tier: 'uncommon',  backdrop: 'obsidian', symbol: 'star',    floorTon: 3.1,   market: 'Portals',  owned: true,  cooldownHours: 0 },
    { id: 'b2',  collection: 'bear', number: 894,  model: { ru: 'Песок',    en: 'Sand' },      tier: 'uncommon',  backdrop: 'obsidian', symbol: 'crown',   floorTon: 3.3,   market: 'MRKT',     owned: true,  cooldownHours: 0 },
    { id: 'b3',  collection: 'bear', number: 2310, model: { ru: 'Камень',   en: 'Stone' },     tier: 'uncommon',  backdrop: 'gold',     symbol: 'star',    floorTon: 3.5,   market: 'Telegram', owned: true,  cooldownHours: 0 },
    { id: 'b4',  collection: 'bear', number: 4812, model: { ru: 'Мат',      en: 'Matte' },     tier: 'uncommon',  backdrop: 'obsidian', symbol: 'star',    floorTon: 2.8,   market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 'b5',  collection: 'bear', number: 6105, model: { ru: 'Сланцевый',en: 'Slate' },     tier: 'uncommon',  backdrop: 'cobalt',   symbol: 'moon',    floorTon: 2.9,   market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 'b6',  collection: 'bear', number: 519,  model: { ru: 'Терракота',en: 'Terra' },     tier: 'uncommon',  backdrop: 'obsidian', symbol: 'diamond', floorTon: 3.0,   market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 'b7',  collection: 'bear', number: 77,   model: { ru: 'Титан',    en: 'Titanium' },  tier: 'rare',      backdrop: 'obsidian', symbol: 'star',    floorTon: 19.5,  market: 'Telegram', owned: true,  cooldownHours: 14 },
    { id: 'b8',  collection: 'bear', number: 308,  model: { ru: 'Графит',   en: 'Graphite' },  tier: 'rare',      backdrop: 'cobalt',   symbol: 'bolt',    floorTon: 18.5,  market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 'b10', collection: 'bear', number: 29,   model: { ru: 'Антрацит', en: 'Anthracite' },tier: 'epic',      backdrop: 'ruby',     symbol: 'crown',   floorTon: 58.0,  market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 'b11', collection: 'bear', number: 7,    model: { ru: 'Суверен',  en: 'Sovereign' }, tier: 'legendary', backdrop: 'gold',     symbol: 'crown',   floorTon: 210.0, market: 'Telegram', owned: false, cooldownHours: 0 },

    // Кибер-кот
    { id: 'c1',  collection: 'cat',  number: 404,  model: { ru: 'Базальт',  en: 'Basalt' },    tier: 'uncommon',  backdrop: 'amethyst', symbol: 'bolt',    floorTon: 4.2,   market: 'Portals',  owned: true,  cooldownHours: 0 },
    { id: 'c2',  collection: 'cat',  number: 1024, model: { ru: 'Уголь',    en: 'Charcoal' },  tier: 'uncommon',  backdrop: 'obsidian', symbol: 'bolt',    floorTon: 4.5,   market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 'c3',  collection: 'cat',  number: 1988, model: { ru: 'Пепел',    en: 'Ash' },       tier: 'uncommon',  backdrop: 'amethyst', symbol: 'moon',    floorTon: 4.1,   market: 'Telegram', owned: false, cooldownHours: 0 },
    { id: 'c4',  collection: 'cat',  number: 3321, model: { ru: 'Сажа',     en: 'Soot' },      tier: 'uncommon',  backdrop: 'amethyst', symbol: 'bolt',    floorTon: 4.4,   market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 'c5',  collection: 'cat',  number: 128,  model: { ru: 'Кобальт',  en: 'Cobalt' },    tier: 'rare',      backdrop: 'emerald',  symbol: 'bolt',    floorTon: 31.0,  market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 'c6',  collection: 'cat',  number: 52,   model: { ru: 'Мурано',   en: 'Murano' },    tier: 'epic',      backdrop: 'cobalt',   symbol: 'diamond', floorTon: 88.0,  market: 'Telegram', owned: false, cooldownHours: 0 },
    { id: 'c7',  collection: 'cat',  number: 3,    model: { ru: 'Омега',    en: 'Omega' },     tier: 'legendary', backdrop: 'amethyst', symbol: 'crown',   floorTon: 310.0, market: 'MRKT',     owned: false, cooldownHours: 0 },

    // Кристалл
    { id: 's1',  collection: 'starbox', number: 912,  model: { ru: 'Известняк', en: 'Limestone' }, tier: 'uncommon', backdrop: 'gold',   symbol: 'star',    floorTon: 2.0,  market: 'Telegram', owned: true,  cooldownHours: 0 },
    { id: 's2',  collection: 'starbox', number: 1502, model: { ru: 'Кварц',     en: 'Quartz' },    tier: 'uncommon', backdrop: 'gold',   symbol: 'diamond', floorTon: 2.2,  market: 'MRKT',     owned: false, cooldownHours: 0 },
    { id: 's3',  collection: 'starbox', number: 2777, model: { ru: 'Бетон',     en: 'Concrete' },  tier: 'uncommon', backdrop: 'gold',   symbol: 'star',    floorTon: 1.9,  market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 's4',  collection: 'starbox', number: 3890, model: { ru: 'Мрамор',    en: 'Marble' },    tier: 'uncommon', backdrop: 'gold',   symbol: 'star',    floorTon: 2.1,  market: 'Getgems',  owned: false, cooldownHours: 0 },
    { id: 's5',  collection: 'starbox', number: 88,   model: { ru: 'Бронза',    en: 'Bronze' },    tier: 'rare',     backdrop: 'cobalt', symbol: 'diamond', floorTon: 12.5, market: 'Portals',  owned: false, cooldownHours: 0 },
    { id: 's6',  collection: 'starbox', number: 11,   model: { ru: 'Янтарь',    en: 'Amber' },     tier: 'epic',     backdrop: 'obsidian', symbol: 'crown', floorTon: 39.0, market: 'Telegram', owned: false, cooldownHours: 0 },
  ],

  defaultWishlist: [
    { giftId: 'b11', reserved: false },
    { giftId: 'c6',  reserved: true },
    { giftId: 's6',  reserved: false },
    { giftId: 'c1',  reserved: false },
  ],

  defaultAlerts: [
    { id: 'a1', collection: 'bear', backdrop: 'obsidian', symbol: '', maxTon: 3.0 },
  ],
};
