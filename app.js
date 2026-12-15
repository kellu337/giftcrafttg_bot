(function () {
  const DATA = window.GIFTCRAFT_DATA;
  const STORAGE_KEY = 'giftcraft_demo_v1';

  const I18N = {
    ru: {
      subtitle: 'мини-приложение',
      demoStrip: 'ДЕМО · примерные цены',
      readonly: 'Только просмотр',
      craftHeading: 'Калькулятор крафта',
      clear: 'Очистить',
      autoPick: 'Подобрать 4 дешёвых',
      add: 'Добавить',
      disclaimer: 'Примерные демо-цены и шансы. Это справочная математика, а не гарантия выигрыша или совет к покупке.',
      tabCraft: 'Крафт',
      tabWish: 'Вишлист',
      tabAlerts: 'Алерты',
      emptyTitle: 'Положи от 1 до 4 подарков',
      emptyText: 'В Telegram можно «сплавить» до 4 коллекционных подарков одной серии. Мы сразу покажем шанс успеха и выгодно ли это.',
      chanceLabel: 'Шанс успеха (демо)',
      targetLabel: 'Цель',
      burnNote: (n) => `При неудаче сгорят ${n === 1 ? 'вложенный 1 подарок' : `все ${n} подарка`} без возврата.`,
      risk: 'Твой риск',
      ready: 'Готовый',
      ev: 'Ср. отдача',
      verdictGood: (diff) => `По цифрам в плюс (+${diff} TON) — риск выглядит оправданным`,
      verdictEven: () => 'Примерно в ноль — на свой вкус и ради нужного фона',
      verdictBad: (diff) => `В минус (${diff} TON) — дешевле просто купить готовый`,
      inheritTitle: 'Шанс сохранить стиль',
      backdrops: 'Фон (цвет)',
      symbols: 'Символ (узор)',
      simBtn: 'Пробный бросок (без потерь)',
      simWin: (tier, bg, sym) => `Повезло! Выпал бы ${tier} (${bg}, ${sym})`,
      simLose: (cost) => `Не повезло — в реальном ТГ сгорело бы ${cost} TON`,
      simStats: (t, w) => `Симулятор · попыток: ${t}, успехов: ${w}`,
      wishHeading: 'Вишлист и профиль',
      wishOwner: 'Я (владелец)',
      wishFriend: 'Как видит друг',
      wishProfileName: 'Мой профиль · сет на ДР',
      shareBtn: 'Скопировать ссылку',
      addBtn: '+ Добавить',
      remove: 'Убрать',
      reserve: 'Забронировать тайно',
      reservedByYou: 'Забронировано тобой ✓',
      reservedTag: 'Кто-то подарит',
      viralOwner: 'Отправь ссылку друзьям или поставь в био — так о твоём боте узнают бесплатно.',
      viralFriend: 'Сделано в GiftCraft — собрать свой вишлист бесплатно',
      alertsHeading: 'Уведомления о лотах',
      newAlert: '+ Создать уведомление',
      anyBg: 'Любой фон',
      anySym: 'Любой символ',
      cheaperThan: 'дешевле',
      alertsDisclaimer: 'Нажми на колокольчик рядом с уведомлением, чтобы увидеть, как бот пришлёт сообщение о найденном подарке.',
      onPause: (h) => `Пауза ${h} ч`,
      alreadyIn: 'Уже в слоте',
      inProfile: 'В профиле',
    },
    en: {
      subtitle: 'mini app',
      demoStrip: 'DEMO · sample prices',
      readonly: 'Read-only',
      craftHeading: 'Craft Calculator',
      clear: 'Clear',
      autoPick: 'Pick 4 cheapest',
      add: 'Add',
      disclaimer: 'Sample demo prices and odds. Reference math only — not a guarantee or financial advice.',
      tabCraft: 'Craft',
      tabWish: 'Wishlist',
      tabAlerts: 'Alerts',
      emptyTitle: 'Add 1 to 4 gifts',
      emptyText: 'Combine up to 4 collectible gifts from the same collection. We estimate success odds and whether crafting beats buying.',
      chanceLabel: 'Success odds (demo)',
      targetLabel: 'Target',
      burnNote: (n) => `If it fails, all ${n} input gift${n === 1 ? ' is' : 's are'} permanently burned.`,
      risk: 'You risk',
      ready: 'Floor buy',
      ev: 'Avg EV',
      verdictGood: (diff) => `Positive EV (+${diff} TON) — math favors crafting`,
      verdictEven: () => 'Roughly break-even — mainly for chasing a backdrop',
      verdictBad: (diff) => `Negative EV (${diff} TON) — cheaper to buy directly`,
      inheritTitle: 'Trait inheritance odds',
      backdrops: 'Backdrop',
      symbols: 'Symbol',
      simBtn: 'Test roll (safe, no burn)',
      simWin: (tier, bg, sym) => `Success! Would mint ${tier} (${bg}, ${sym})`,
      simLose: (cost) => `Failed — would have burned ${cost} TON`,
      simStats: (t, w) => `Simulator · rolls: ${t}, wins: ${w}`,
      wishHeading: 'Wishlist & Showcase',
      wishOwner: 'Me (owner)',
      wishFriend: 'Friend view',
      wishProfileName: 'My profile · Birthday set',
      shareBtn: 'Copy share link',
      addBtn: '+ Add gift',
      remove: 'Remove',
      reserve: 'Reserve secretly',
      reservedByYou: 'Reserved by you ✓',
      reservedTag: 'Reserved',
      viralOwner: 'Share this link in your bio — friends discover your bot organically.',
      viralFriend: 'Made with GiftCraft — build your own wishlist',
      alertsHeading: 'Price & Combo Alerts',
      newAlert: '+ New alert',
      anyBg: 'Any backdrop',
      anySym: 'Any symbol',
      cheaperThan: 'below',
      alertsDisclaimer: 'Tap the bell icon to simulate a Telegram notification when a matching listing appears.',
      onPause: (h) => `Cooldown ${h}h`,
      alreadyIn: 'Selected',
      inProfile: 'Owned',
    },
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  const saved = loadSaved();
  const state = {
    lang: (saved && saved.lang) || 'ru',
    theme: (saved && saved.theme) || 'dark',
    hasSavedTheme: Boolean(saved && saved.theme),
    tgUser: null,
    tab: 'craft',
    collection: 'bear',
    slots: ['b1', 'b2', 'b4', null],
    simTries: 0,
    simWins: 0,
    simLast: null,
    wishlist: (saved && saved.wishlist) || DATA.defaultWishlist.map((x) => ({ ...x })),
    wishMode: 'owner',
    alerts: (saved && saved.alerts) || DATA.defaultAlerts.map((x) => ({ ...x })),
    isPro: Boolean(saved && saved.isPro),
    pickerMode: 'slot', // 'slot' | 'wishlist'
    pickerSlotIndex: 0,
    pickerSource: 'owned',
  };

  function save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          theme: state.theme,
          wishlist: state.wishlist,
          alerts: state.alerts,
          isPro: state.isPro,
        })
      );
    } catch (_) {}
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtTon(n) {
    return Number(n).toFixed(1).replace(/\.0$/, '');
  }

  function ruPlural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function fmtFiat(ton) {
    if (state.lang === 'en') {
      return `~$${Math.round(ton * DATA.rates.tonToUsd)}`;
    }
    const rub = Math.round(ton * DATA.rates.tonToRub);
    return `~${rub.toLocaleString('ru-RU')} ₽`;
  }

  function giftById(id) {
    return DATA.gifts.find((g) => g.id === id) || null;
  }

  function backdropStyle(key) {
    const b = DATA.backdrops[key];
    return `background: radial-gradient(circle at 50% 38%, ${b.c1} 0%, ${b.c2} 100%);`;
  }

  // Символы-узоры на фоне подарка
  function symbolPath(sym) {
    switch (sym) {
      case 'crown':
        return 'M2 16L4 6l5 4 3-6 3 6 5-4 2 10H2z';
      case 'bolt':
        return 'M13 2L4 14h6l-1 8 9-12h-6l1-8z';
      case 'diamond':
        return 'M12 2L22 10l-10 12L2 10 12 2z';
      case 'moon':
        return 'M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5z';
      default: // star
        return 'M12 2l2.9 6.3L22 9.2l-5.2 4.6 1.5 6.8L12 17.1 5.7 20.6l1.5-6.8L2 9.2l7.1-.9L12 2z';
    }
  }

  function patternSvg(sym) {
    const p = symbolPath(sym);
    return `<svg class="slot-pattern" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="#fff">
      <g transform="translate(8,8) scale(0.7)"><path d="${p}"/></g>
      <g transform="translate(74,10) scale(0.65) rotate(18)"><path d="${p}"/></g>
      <g transform="translate(12,72) scale(0.6) rotate(-14)"><path d="${p}"/></g>
      <g transform="translate(75,74) scale(0.7)"><path d="${p}"/></g>
      <g transform="translate(42,6) scale(0.45)"><path d="${p}"/></g>
      <g transform="translate(44,82) scale(0.45)"><path d="${p}"/></g>
    </svg>`;
  }

  // Векторные иллюстрации подарков (работают офлайн, без сторонних файлов)
  function giftArtSvg(gift, size) {
    const tier = gift.tier;
    const isGold = tier === 'legendary';
    const isEpic = tier === 'epic';
    const isRare = tier === 'rare';
    const accent = isGold ? '#FCD34D' : isEpic ? '#D8B4FE' : isRare ? '#93C5FD' : '#FDE68A';

    if (gift.collection === 'bear') {
      const fur = isGold ? '#F59E0B' : isEpic ? '#C084FC' : isRare ? '#60A5FA' : '#C98A5B';
      const dark = isGold ? '#92400E' : isEpic ? '#581C87' : isRare ? '#1E3A8A' : '#7C4A27';
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <circle cx="19" cy="18" r="8" fill="${fur}"/>
        <circle cx="19" cy="18" r="4.2" fill="${accent}"/>
        <circle cx="45" cy="18" r="8" fill="${fur}"/>
        <circle cx="45" cy="18" r="4.2" fill="${accent}"/>
        <ellipse cx="32" cy="46" rx="15" ry="13" fill="${fur}"/>
        <ellipse cx="32" cy="47" rx="9" ry="8" fill="${accent}" opacity="0.85"/>
        <circle cx="32" cy="29" r="16" fill="${fur}"/>
        <ellipse cx="32" cy="34" rx="7.5" ry="5.5" fill="${accent}"/>
        <circle cx="25.5" cy="26.5" r="2.3" fill="#111827"/>
        <circle cx="38.5" cy="26.5" r="2.3" fill="#111827"/>
        <circle cx="26.3" cy="25.7" r="0.8" fill="#fff"/>
        <circle cx="39.3" cy="25.7" r="0.8" fill="#fff"/>
        <ellipse cx="32" cy="32.2" rx="3" ry="2" fill="${dark}"/>
        <path d="M29.5 35.8q2.5 2.2 5 0" stroke="${dark}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        ${isGold ? '<path d="M23 13l4 3 5-6 5 6 4-3-2 7H25l-2-7z" fill="#FEF08A" stroke="#B45309" stroke-width="1.2"/>' : ''}
        ${isEpic ? '<rect x="19" y="20" width="26" height="4" rx="2" fill="#EF4444"/><circle cx="32" cy="22" r="2.6" fill="#FEF08A"/>' : ''}
      </svg>`;
    }

    if (gift.collection === 'cat') {
      const body = isGold ? '#FBBF24' : isEpic ? '#1F2937' : isRare ? '#34D399' : '#A78BFA';
      const visor = isGold ? '#FEF08A' : isEpic ? '#F43F5E' : isRare ? '#065F46' : '#22D3EE';
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <polygon points="15,30 14,10 30,20" fill="${body}"/>
        <polygon points="49,30 50,10 34,20" fill="${body}"/>
        <polygon points="17.5,25 17,14.5 26,20.5" fill="${visor}" opacity="0.7"/>
        <polygon points="46.5,25 47,14.5 38,20.5" fill="${visor}" opacity="0.7"/>
        <ellipse cx="32" cy="49" rx="14" ry="10" fill="${body}"/>
        <rect x="14" y="20" width="36" height="26" rx="13" fill="${body}"/>
        <rect x="19" y="27" width="26" height="10" rx="5" fill="#0F172A"/>
        <rect x="23" y="30.5" width="6.5" height="3.2" rx="1.6" fill="${visor}"/>
        <rect x="34.5" y="30.5" width="6.5" height="3.2" rx="1.6" fill="${visor}"/>
        <path d="M29 41l3 2 3-2" stroke="#F472B6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }

    // starbox
    const cMain = isGold ? '#FDE047' : isEpic ? '#F472B6' : isRare ? '#38BDF8' : '#FBBF24';
    const cEdge = isGold ? '#CA8A04' : isEpic ? '#9D174D' : isRare ? '#0369A1' : '#B45309';
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <polygon points="32,6 40,24 58,32 40,40 32,58 24,40 6,32 24,24" fill="${cMain}" stroke="${cEdge}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="32,14 37,27 50,32 37,37 32,50 27,37 14,32 27,27" fill="#fff" opacity="0.48"/>
      <circle cx="32" cy="32" r="5" fill="#fff"/>
    </svg>`;
  }

  // Тост-уведомление
  let toastTimer = null;
  function showToast(title, body) {
    const el = document.getElementById('toast');
    el.innerHTML = `<b>${esc(title)}</b>${esc(body)}`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  // Расчёт крафта (демо-модель, повторяющая округление промилле Telegram)
  function computeCraft() {
    const selected = state.slots.map(giftById).filter(Boolean);
    if (selected.length === 0) return null;

    const sumPermille = selected.reduce((acc, g) => acc + DATA.tiers[g.tier].permille, 0);
    // Округление как в клиенте Telegram: (permille + 5) / 10
    const chancePct = Math.min(100, Math.floor((sumPermille + 5) / 10));
    const inputTon = selected.reduce((acc, g) => acc + g.floorTon, 0);

    // Определяем целевую редкость: на ступень выше самой высокой среди вложенных
    let maxOrder = 1;
    let highestTier = 'uncommon';
    selected.forEach((g) => {
      if (DATA.tiers[g.tier].order >= maxOrder) {
        maxOrder = DATA.tiers[g.tier].order;
        highestTier = g.tier;
      }
    });
    const targetTier = DATA.tiertargets[highestTier];
    const col = DATA.collections[selected[0].collection];
    const targetFloor = col.targetFloor[targetTier];
    const evTon = (chancePct / 100) * targetFloor;
    const diffTon = evTon - inputTon;

    // Распределение фонов и символов (в демо — пропорционально с бонусом за совпадения)
    function dist(field) {
      const counts = {};
      selected.forEach((g) => {
        counts[g[field]] = (counts[g[field]] || 0) + 1;
      });
      const weights = {};
      let totalW = 0;
      Object.keys(counts).forEach((k) => {
        const c = counts[k];
        const w = c >= 3 ? c * 1.45 : c === 2 ? c * 1.2 : c;
        weights[k] = w;
        totalW += w;
      });
      const entries = Object.keys(weights)
        .map((k) => ({ key: k, pct: Math.round((weights[k] / totalW) * 100) }))
        .sort((a, b) => b.pct - a.pct);
      return entries;
    }

    return {
      selected,
      chancePct,
      inputTon,
      targetTier,
      targetFloor,
      evTon,
      diffTon,
      backdrops: dist('backdrop'),
      symbols: dist('symbol'),
    };
  }

  // Рендер коллекций
  function renderCollections() {
    const row = document.getElementById('collectionPills');
    row.innerHTML = Object.keys(DATA.collections)
      .map((key) => {
        const c = DATA.collections[key];
        return `<button class="pill ${state.collection === key ? 'active' : ''}" data-col="${key}">${esc(c[state.lang])}</button>`;
      })
      .join('');
    row.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.col;
        if (key === state.collection) return;
        state.collection = key;
        // Автоматически положим 1 подходящий подарок из выбранной серии
        const first = DATA.gifts.find((g) => g.collection === key && g.tier !== 'legendary' && g.cooldownHours === 0);
        state.slots = [first ? first.id : null, null, null, null];
        state.simLast = null;
        renderCraft();
      });
    });
  }

  // Рендер 4 слотов
  function renderSlots() {
    const grid = document.getElementById('slotsGrid');
    grid.innerHTML = state.slots
      .map((id, idx) => {
        const g = giftById(id);
        if (!g) {
          return `<div class="craft-slot" role="button" tabindex="0" data-slot="${idx}">
            <span class="slot-plus">+</span>
            <span>${esc(t('add'))}</span>
          </div>`;
        }
        return `<div class="craft-slot filled" role="button" tabindex="0" data-slot="${idx}" style="${backdropStyle(g.backdrop)}">
          ${patternSvg(g.symbol)}
          <button class="slot-remove" data-remove="${idx}" aria-label="Удалить">×</button>
          <span style="height: 8px"></span>
          <div class="slot-art">${giftArtSvg(g, 50)}</div>
          <span class="slot-price">${fmtTon(g.floorTon)} TON</span>
        </div>`;
      })
      .join('');

    grid.querySelectorAll('.craft-slot').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.slot-remove')) return;
        openPicker('slot', Number(el.dataset.slot));
      });
    });
    grid.querySelectorAll('.slot-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.slots[Number(btn.dataset.remove)] = null;
        state.simLast = null;
        renderCraft();
      });
    });
  }

  // Рендер карточки результата
  function renderCraftResult() {
    const card = document.getElementById('craftResultCard');
    const res = computeCraft();
    if (!res) {
      card.innerHTML = `<div class="empty-state">
        <b>${esc(t('emptyTitle'))}</b>
        ${esc(t('emptyText'))}
      </div>`;
      return;
    }

    const tierObj = DATA.tiers[res.targetTier];
    const diffRounded = Number(res.diffTon.toFixed(1));
    let verdictClass = 'even';
    let verdictText = t('verdictEven')();
    if (diffRounded >= 0.8) {
      verdictClass = 'good';
      verdictText = t('verdictGood')(diffRounded.toFixed(1));
    } else if (diffRounded <= -0.8) {
      verdictClass = 'bad';
      verdictText = t('verdictBad')(diffRounded.toFixed(1));
    }

    const bgRows = res.backdrops
      .map((item) => {
        const b = DATA.backdrops[item.key];
        return `<div class="trait-row">
          <div class="trait-row-top">
            <span><i class="trait-dot" style="background:${b.dot}"></i>${esc(b[state.lang])}</span>
            <b>${item.pct}%</b>
          </div>
          <div class="mini-bar"><span style="width:${item.pct}%; background:${b.dot}"></span></div>
        </div>`;
      })
      .join('');

    const symRows = res.symbols
      .map((item) => {
        const s = DATA.symbols[item.key];
        return `<div class="trait-row">
          <div class="trait-row-top">
            <span>${esc(s[state.lang])}</span>
            <b>${item.pct}%</b>
          </div>
          <div class="mini-bar"><span style="width:${item.pct}%"></span></div>
        </div>`;
      })
      .join('');

    let simHtml = '';
    if (state.simLast) {
      simHtml += `<div class="sim-result ${state.simLast.win ? 'win' : 'lose'}">${esc(state.simLast.text)}</div>`;
    }
    if (state.simTries > 0) {
      simHtml += `<div class="sim-stats">${esc(t('simStats')(state.simTries, state.simWins))}</div>`;
    }

    card.innerHTML = `
      <div class="chance-top">
        <div>
          <div class="chance-big">${res.chancePct}%</div>
          <div style="font-size:12px; color:var(--text-muted); margin-top:3px">${esc(t('chanceLabel'))}</div>
        </div>
        <div class="chance-meta">
          ${esc(t('targetLabel'))}:<br/>
          <b style="color:${tierObj.color}">${esc(tierObj[state.lang])}</b><br/>
          <span>${fmtTon(res.targetFloor)} TON (${fmtFiat(res.targetFloor)})</span>
        </div>
      </div>

      <div class="bar-track"><div class="bar-fill" style="width:${res.chancePct}%"></div></div>
      <div class="burn-note">🔥 ${esc(t('burnNote')(res.selected.length))}</div>

      <div class="metrics-grid">
        <div class="metric-box">
          <div class="metric-label">${esc(t('risk'))} <button class="help-dot" data-help="floor">?</button></div>
          <div class="metric-val">${fmtTon(res.inputTon)} TON</div>
          <div class="metric-sub">${fmtFiat(res.inputTon)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">${esc(t('ready'))}</div>
          <div class="metric-val">${fmtTon(res.targetFloor)} TON</div>
          <div class="metric-sub">${fmtFiat(res.targetFloor)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">${esc(t('ev'))} <button class="help-dot" data-help="ev">?</button></div>
          <div class="metric-val">${fmtTon(res.evTon)} TON</div>
          <div class="metric-sub">${fmtFiat(res.evTon)}</div>
        </div>
      </div>

      <div class="verdict ${verdictClass}">${esc(verdictText)}</div>

      <div class="section-head" style="margin-bottom:6px">
        <span style="font-size:13px; font-weight:650; display:flex; align-items:center; gap:5px">
          ${esc(t('inheritTitle'))}
          <button class="help-dot" data-help="traits">?</button>
        </span>
      </div>
      <div class="traits-block">
        <div>
          <div class="trait-col-title">${esc(t('backdrops'))}</div>
          ${bgRows}
        </div>
        <div>
          <div class="trait-col-title">${esc(t('symbols'))}</div>
          ${symRows}
        </div>
      </div>

      <div style="margin-top: 12px">
        <button class="btn btn-primary" style="width:100%" id="btnSimulate">🎲 ${esc(t('simBtn'))}</button>
        ${simHtml}
      </div>
    `;

    card.querySelector('#btnSimulate').addEventListener('click', () => {
      state.simTries += 1;
      const win = Math.random() * 100 < res.chancePct;
      if (win) {
        state.simWins += 1;
        const pickWeighted = (arr) => {
          const r = Math.random() * 100;
          let sum = 0;
          for (const item of arr) {
            sum += item.pct;
            if (r <= sum) return item.key;
          }
          return arr[0].key;
        };
        const bgKey = pickWeighted(res.backdrops);
        const symKey = pickWeighted(res.symbols);
        state.simLast = {
          win: true,
          text: t('simWin')(
            DATA.tiers[res.targetTier][state.lang],
            DATA.backdrops[bgKey][state.lang],
            DATA.symbols[symKey][state.lang]
          ),
        };
      } else {
        state.simLast = {
          win: false,
          text: t('simLose')(fmtTon(res.inputTon)),
        };
      }
      renderCraftResult();
    });
  }

  function renderCraft() {
    renderCollections();
    renderSlots();
    renderCraftResult();
  }

  // Вишлист
  function renderWishlist() {
    const isOwner = state.wishMode === 'owner';
    document.getElementById('wishModeOwner').classList.toggle('active', isOwner);
    document.getElementById('wishModeFriend').classList.toggle('active', !isOwner);
    document.getElementById('wishOwnerActions').style.display = isOwner ? 'flex' : 'none';

    const items = state.wishlist.map((w) => ({ ...w, gift: giftById(w.giftId) })).filter((x) => x.gift);
    const totalTon = items.reduce((acc, x) => acc + x.gift.floorTon, 0);
    const reservedCount = items.filter((x) => x.reserved).length;

    const avatarEl = document.querySelector('#panel-wishlist .avatar');
    if (state.tgUser && state.tgUser.first_name) {
      const name = state.tgUser.first_name;
      avatarEl.textContent = name.trim().charAt(0).toUpperCase() || 'Я';
      document.getElementById('wishProfileName').textContent =
        state.lang === 'ru' ? `${name} · сет на ДР` : `${name} · Birthday set`;
    } else {
      avatarEl.textContent = state.lang === 'ru' ? 'Я' : 'M';
      document.getElementById('wishProfileName').textContent = t('wishProfileName');
    }
    document.getElementById('wishProfileSub').textContent =
      state.lang === 'ru'
        ? `${items.length} ${ruPlural(items.length, 'подарок', 'подарка', 'подарков')} · ~${fmtTon(totalTon)} TON (${fmtFiat(totalTon)})`
        : `${items.length} gift${items.length === 1 ? '' : 's'} · ~${fmtTon(totalTon)} TON (${fmtFiat(totalTon)})`;

    const hintEl = document.getElementById('wishSecretHint');
    if (isOwner && reservedCount > 0) {
      hintEl.innerHTML = `<div class="secret-hint">🎁 ${
        state.lang === 'ru'
          ? `Кто-то из друзей уже тайно забронировал: ${reservedCount} шт. (имя скрыто, чтобы был сюрприз).`
          : `Friends secretly reserved ${reservedCount} item(s) — hidden to keep the surprise.`
      }</div>`;
    } else {
      hintEl.innerHTML = '';
    }

    const grid = document.getElementById('wishGrid');
    if (items.length === 0) {
      grid.innerHTML = `<div class="card empty-state" style="grid-column:1/-1"><b>${
        state.lang === 'ru' ? 'Пока пусто' : 'Empty wishlist'
      }</b>${state.lang === 'ru' ? 'Нажми «+ Добавить», чтобы собрать свой список.' : 'Tap "+ Add gift" to start.'}</div>`;
    } else {
      grid.innerHTML = items
        .map((item) => {
          const g = item.gift;
          const b = DATA.backdrops[g.backdrop];
          const s = DATA.symbols[g.symbol];
          let actionBtn = '';
          if (isOwner) {
            actionBtn = `<button class="wish-action" data-wremove="${g.id}">${esc(t('remove'))}</button>`;
          } else {
            actionBtn = `<button class="wish-action ${item.reserved ? 'reserved' : ''}" data-wreserve="${g.id}">
              ${esc(item.reserved ? t('reservedByYou') : t('reserve'))}
            </button>`;
          }
          return `<div class="wish-card">
            <div class="wish-thumb" style="${backdropStyle(g.backdrop)}">
              ${patternSvg(g.symbol)}
              <span class="wish-num">#${g.number}</span>
              <div style="z-index:1">${giftArtSvg(g, 66)}</div>
              ${!isOwner && item.reserved ? `<span class="wish-badge-res">${esc(t('reservedTag'))}</span>` : ''}
            </div>
            <div class="wish-body">
              <div class="wish-name">${esc(g.model[state.lang])}</div>
              <div class="wish-sub">${esc(b[state.lang])} · ${esc(s[state.lang])}</div>
              <div class="wish-price-row">
                <span>${fmtTon(g.floorTon)} TON</span>
                <span style="font-size:10.5px; color:var(--text-dim); font-weight:500">${esc(g.market)}</span>
              </div>
              ${actionBtn}
            </div>
          </div>`;
        })
        .join('');
    }

    grid.querySelectorAll('[data-wremove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.wishlist = state.wishlist.filter((w) => w.giftId !== btn.dataset.wremove);
        save();
        renderWishlist();
      });
    });

    grid.querySelectorAll('[data-wreserve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = state.wishlist.find((w) => w.giftId === btn.dataset.wreserve);
        if (entry) {
          entry.reserved = !entry.reserved;
          save();
          renderWishlist();
          showToast(
            entry.reserved ? 'Бронь поставлена' : 'Бронь снята',
            entry.reserved
              ? 'Владелец не увидит, кто именно выбрал этот подарок.'
              : 'Другие друзья снова могут выбрать этот подарок.'
          );
        }
      });
    });

    document.getElementById('viralFooter').textContent = isOwner ? t('viralOwner') : t('viralFriend');
  }

  // Алерты и Pro-блок
  function renderAlerts() {
    const limit = state.isPro ? 20 : 1;
    document.getElementById('alertsLimitLabel').textContent = `${state.alerts.length} / ${limit}`;

    const list = document.getElementById('alertsList');
    if (state.alerts.length === 0) {
      list.innerHTML = `<div class="empty-state" style="padding:12px 6px">${
        state.lang === 'ru' ? 'Уведомлений пока нет.' : 'No alerts yet.'
      }</div>`;
    } else {
      list.innerHTML = state.alerts
        .map((a) => {
          const col = DATA.collections[a.collection][state.lang];
          const bg = a.backdrop ? DATA.backdrops[a.backdrop][state.lang] : t('anyBg');
          const sym = a.symbol ? DATA.symbols[a.symbol][state.lang] : t('anySym');
          return `<div class="alert-item">
            <div class="alert-info">
              <b>${esc(col)} · ${esc(t('cheaperThan'))} ${fmtTon(a.maxTon)} TON</b>
              <span>${esc(bg)} · ${esc(sym)}</span>
            </div>
            <div class="alert-btns">
              <button class="icon-btn" data-aping="${a.id}" title="Проверить уведомление">🔔</button>
              <button class="icon-btn" data-adel="${a.id}" title="Удалить">×</button>
            </div>
          </div>`;
        })
        .join('');
    }

    list.querySelectorAll('[data-aping]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = state.alerts.find((x) => x.id === btn.dataset.aping);
        if (!a) return;
        const foundPrice = Math.max(0.5, a.maxTon - 0.2).toFixed(1);
        const col = DATA.collections[a.collection][state.lang];
        const bg = a.backdrop ? DATA.backdrops[a.backdrop][state.lang] : DATA.backdrops.obsidian[state.lang];
        showToast('GiftCraft Bot · Нашли лот!', `${col} #204 (${bg}) — ${foundPrice} TON на Portals`);
      });
    });

    list.querySelectorAll('[data-adel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.alerts = state.alerts.filter((x) => x.id !== btn.dataset.adel);
        save();
        renderAlerts();
      });
    });

    const proCard = document.getElementById('proCard');
    if (state.isPro) {
      proCard.innerHTML = `
        <h3>⭐ GiftCraft Pro активен (демо)</h3>
        <p>Открыто до 20 уведомлений и все функции. В реальном боте эта подписка оплачивается через Telegram Stars.</p>
        <button class="btn btn-soft" style="width:100%" id="btnTogglePro">Вернуться к бесплатному тарифу</button>
      `;
    } else {
      proCard.innerHTML = `
        <h3>⭐ GiftCraft Pro · 350 Stars / мес <button class="help-dot" data-help="stars">?</button></h3>
        <p>Так выглядит экран монетизации: пользователь платит Звёздами прямо в Telegram, без ввода карты.</p>
        <ul class="pro-list">
          <li>До 20 мгновенных уведомлений (вместо 1)</li>
          <li>Безлимитные расчёты и подбор рецептов</li>
          <li>Сколько угодно вишлистов</li>
        </ul>
        <button class="btn btn-stars" style="width:100%" id="btnTogglePro">Тест: включить Pro (0 ₽ в демо)</button>
      `;
    }
    proCard.querySelector('#btnTogglePro').addEventListener('click', () => {
      state.isPro = !state.isPro;
      save();
      renderAlerts();
      showToast(
        state.isPro ? 'Pro включён (демо)' : 'Обычный тариф',
        state.isPro ? 'Теперь можно создать до 20 уведомлений.' : 'Лимит снова 1 бесплатное уведомление.'
      );
    });
  }

  // Шторка выбора подарка
  function openPicker(mode, slotIndex) {
    state.pickerMode = mode;
    state.pickerSlotIndex = slotIndex;
    document.getElementById('pickerTitle').textContent =
      mode === 'slot'
        ? state.lang === 'ru'
          ? `Выбрать: ${DATA.collections[state.collection].ru}`
          : `Pick: ${DATA.collections[state.collection].en}`
        : state.lang === 'ru'
        ? 'Добавить в вишлист'
        : 'Add to wishlist';
    document.getElementById('pickerSourceSeg').style.display = mode === 'slot' ? 'grid' : 'none';
    renderPickerList();
    openSheet('pickerBackdrop');
  }

  function renderPickerList() {
    const list = document.getElementById('pickerList');
    document.getElementById('pickerTabOwned').classList.toggle('active', state.pickerSource === 'owned');
    document.getElementById('pickerTabAll').classList.toggle('active', state.pickerSource === 'all');

    let items = DATA.gifts.slice();
    if (state.pickerMode === 'slot') {
      items = items.filter((g) => g.collection === state.collection && g.tier !== 'legendary');
      if (state.pickerSource === 'owned') {
        const owned = items.filter((g) => g.owned);
        if (owned.length > 0) items = owned;
      }
    }

    list.innerHTML = items
      .map((g) => {
        const tier = DATA.tiers[g.tier];
        const b = DATA.backdrops[g.backdrop];
        const inSlot = state.pickerMode === 'slot' && state.slots.includes(g.id);
        const onCd = state.pickerMode === 'slot' && g.cooldownHours > 0;
        const inWish = state.pickerMode === 'wishlist' && state.wishlist.some((w) => w.giftId === g.id);
        const disabled = inSlot || onCd || inWish;

        let subRight = g.market;
        if (onCd) subRight = `⏳ ${t('onPause')(g.cooldownHours)}`;
        else if (inSlot || inWish) subRight = t('alreadyIn');
        else if (g.owned) subRight = t('inProfile');

        return `<button class="picker-row ${disabled ? 'disabled' : ''}" data-pick="${g.id}">
          <div class="picker-thumb" style="${backdropStyle(g.backdrop)}">
            ${giftArtSvg(g, 36)}
          </div>
          <div class="picker-meta">
            <b>${esc(g.model[state.lang])} #${g.number}
              <span class="tier-tag" style="color:${tier.color}; background:${tier.bg}">${esc(tier[state.lang])}</span>
            </b>
            <span>${esc(DATA.collections[g.collection][state.lang])} · ${esc(b[state.lang])} · ${esc(DATA.symbols[g.symbol][state.lang])}</span>
          </div>
          <div class="picker-right">
            ${fmtTon(g.floorTon)} TON
            <small>${esc(subRight)}</small>
          </div>
        </button>`;
      })
      .join('');

    list.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = giftById(btn.dataset.pick);
        if (!g) return;
        if (state.pickerMode === 'slot') {
          if (g.cooldownHours > 0) {
            openHelp('cooldown');
            return;
          }
          if (state.slots.includes(g.id)) return;
          state.slots[state.pickerSlotIndex] = g.id;
          state.simLast = null;
          closeSheet('pickerBackdrop');
          renderCraft();
        } else {
          if (state.wishlist.some((w) => w.giftId === g.id)) return;
          state.wishlist.push({ giftId: g.id, reserved: false });
          save();
          closeSheet('pickerBackdrop');
          renderWishlist();
        }
      });
    });
  }

  // Шторка создания алерта
  function initAlertForm() {
    const colSel = document.getElementById('alertCol');
    const bgSel = document.getElementById('alertBg');
    const symSel = document.getElementById('alertSym');

    colSel.innerHTML = Object.keys(DATA.collections)
      .map((k) => `<option value="${k}">${esc(DATA.collections[k][state.lang])}</option>`)
      .join('');
    bgSel.innerHTML =
      `<option value="">${esc(t('anyBg'))}</option>` +
      Object.keys(DATA.backdrops)
        .map((k) => `<option value="${k}">${esc(DATA.backdrops[k][state.lang])}</option>`)
        .join('');
    symSel.innerHTML =
      `<option value="">${esc(t('anySym'))}</option>` +
      Object.keys(DATA.symbols)
        .map((k) => `<option value="${k}">${esc(DATA.symbols[k][state.lang])}</option>`)
        .join('');
  }

  // Словарь и подсказки
  function renderDesktopGuide() {
    const chips = document.getElementById('guideChips');
    const answer = document.getElementById('guideAnswer');
    const labels = {
      craft: 'Крафт',
      floor: 'Флор',
      ev: 'Выгода (EV)',
      traits: 'Фон и символ',
      readonly: 'Только просмотр',
      cooldown: 'Кулдаун',
      miniapp: 'Mini App',
      wishlist: 'Зачем вишлист',
      stars: 'Звёзды (Stars)',
    };
    chips.innerHTML = Object.keys(labels)
      .map((k) => `<button class="guide-chip" data-gkey="${k}">${esc(labels[k])}</button>`)
      .join('');
    chips.querySelectorAll('.guide-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = DATA.glossary[btn.dataset.gkey];
        answer.innerHTML = `<strong>${esc(entry.title)}</strong>${esc(entry.text)}`;
      });
    });
  }

  function openHelp(key) {
    const titleEl = document.getElementById('helpTitle');
    const bodyEl = document.getElementById('helpBody');
    if (key && DATA.glossary[key]) {
      titleEl.textContent = DATA.glossary[key].title;
      bodyEl.innerHTML = `<p style="margin:2px 0 6px; font-size:14px; line-height:1.55; color:var(--text-muted)">${esc(
        DATA.glossary[key].text
      )}</p>`;
    } else {
      titleEl.textContent = 'Словарь простыми словами';
      bodyEl.innerHTML = Object.values(DATA.glossary)
        .map(
          (entry) =>
            `<div class="guide-answer"><strong>${esc(entry.title)}</strong>${esc(entry.text)}</div>`
        )
        .join('');
    }
    openSheet('helpBackdrop');
  }

  function openSheet(id) {
    document.getElementById(id).classList.add('open');
  }

  function closeSheet(id) {
    document.getElementById(id).classList.remove('open');
  }

  function applyStaticLabels() {
    document.getElementById('chromeSubtitle').textContent = t('subtitle');
    document.getElementById('demoStripText').textContent = t('demoStrip');
    document.getElementById('readonlyText').textContent = t('readonly');
    document.getElementById('craftHeading').textContent = t('craftHeading');
    document.getElementById('btnClearSlots').textContent = t('clear');
    document.getElementById('btnAutoPick').textContent = t('autoPick');
    document.getElementById('craftDisclaimer').textContent = t('disclaimer');
    document.getElementById('wishHeading').textContent = t('wishHeading');
    document.getElementById('wishModeOwner').textContent = t('wishOwner');
    document.getElementById('wishModeFriend').textContent = t('wishFriend');
    document.getElementById('btnShareWish').textContent = t('shareBtn');
    document.getElementById('btnAddWish').textContent = t('addBtn');
    document.getElementById('alertsHeading').textContent = t('alertsHeading');
    document.getElementById('btnNewAlert').textContent = t('newAlert');
    document.getElementById('alertsDisclaimer').textContent = t('alertsDisclaimer');
    document.getElementById('btnLang').textContent = state.lang === 'ru' ? 'EN' : 'RU';
    document.getElementById('btnTheme').textContent = state.theme === 'dark' ? '☀️' : '🌙';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
  }

  function renderAll() {
    document.body.classList.toggle('light', state.theme === 'light');
    applyStaticLabels();
    renderCraft();
    renderWishlist();
    renderAlerts();
  }

  function haptic(style) {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred(style || 'light');
    } catch (_) {}
  }

  function applyTelegramHeader() {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (!tg || !document.body.classList.contains('in-telegram')) return;
      const bg = state.theme === 'light' ? '#ffffff' : '#171a24';
      if (tg.setHeaderColor) tg.setHeaderColor(bg);
      if (tg.setBackgroundColor) tg.setBackgroundColor(state.theme === 'light' ? '#f2f4f8' : '#0f1118');
    } catch (_) {}
  }

  // События
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic('light');
      state.tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${state.tab}`));
    });
  });

  document.getElementById('btnClearSlots').addEventListener('click', () => {
    state.slots = [null, null, null, null];
    state.simLast = null;
    renderCraft();
  });

  document.getElementById('btnAutoPick').addEventListener('click', () => {
    const candidates = DATA.gifts
      .filter((g) => g.collection === state.collection && g.tier === 'uncommon' && g.cooldownHours === 0)
      .sort((a, b) => a.floorTon - b.floorTon);
    state.slots = [0, 1, 2, 3].map((i) => (candidates[i] ? candidates[i].id : null));
    state.simLast = null;
    renderCraft();
    showToast('Подобрали 4 самых дешёвых', 'Смотри расчёт выгоды и шанс сохранить фон ниже.');
  });

  document.getElementById('pickerTabOwned').addEventListener('click', () => {
    state.pickerSource = 'owned';
    renderPickerList();
  });
  document.getElementById('pickerTabAll').addEventListener('click', () => {
    state.pickerSource = 'all';
    renderPickerList();
  });

  document.getElementById('wishModeOwner').addEventListener('click', () => {
    state.wishMode = 'owner';
    renderWishlist();
  });
  document.getElementById('wishModeFriend').addEventListener('click', () => {
    state.wishMode = 'friend';
    renderWishlist();
  });
  document.getElementById('btnAddWish').addEventListener('click', () => openPicker('wishlist', 0));
  document.getElementById('btnShareWish').addEventListener('click', () => {
    const demoUrl = 'https://t.me/GiftCraftDemoBot/app?startapp=wl_demo';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(demoUrl).catch(() => {});
    }
    showToast('Ссылка скопирована (демо)', demoUrl);
  });

  document.getElementById('btnNewAlert').addEventListener('click', () => {
    const limit = state.isPro ? 20 : 1;
    if (state.alerts.length >= limit) {
      showToast('Лимит бесплатного тарифа', 'Нажми «Тест: включить Pro» ниже, чтобы снять ограничение.');
      return;
    }
    initAlertForm();
    openSheet('alertBackdrop');
  });

  document.getElementById('btnSaveAlert').addEventListener('click', () => {
    const maxTon = Math.max(0.5, parseFloat(document.getElementById('alertPrice').value) || 3);
    state.alerts.push({
      id: 'a' + Date.now(),
      collection: document.getElementById('alertCol').value,
      backdrop: document.getElementById('alertBg').value,
      symbol: document.getElementById('alertSym').value,
      maxTon,
      active: true,
    });
    save();
    closeSheet('alertBackdrop');
    renderAlerts();
    showToast('Уведомление создано', 'В реальном боте оно будет проверять цены каждые 30–60 секунд.');
  });

  document.getElementById('btnLang').addEventListener('click', () => {
    state.lang = state.lang === 'ru' ? 'en' : 'ru';
    save();
    renderAll();
  });

  document.getElementById('btnTheme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    state.hasSavedTheme = true;
    save();
    renderAll();
    applyTelegramHeader();
  });

  document.getElementById('btnHelpAll').addEventListener('click', () => openHelp(null));

  document.addEventListener('click', (e) => {
    const helpBtn = e.target.closest('[data-help]');
    if (helpBtn) {
      e.stopPropagation();
      openHelp(helpBtn.dataset.help);
      return;
    }
    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      closeSheet(closeBtn.dataset.close);
      return;
    }
    if (e.target.classList.contains('sheet-backdrop')) {
      e.target.classList.remove('open');
    }
  });

  // Подстройка под настоящий Telegram Mini App (если открыто внутри Telegram)
  function initTelegram() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (!tg) return;
    const isInsideTg = Boolean(tg.initData || (tg.platform && tg.platform !== 'unknown'));
    if (!isInsideTg) return;
    document.body.classList.add('in-telegram');
    try {
      tg.ready();
      tg.expand();
      if (!state.hasSavedTheme && (tg.colorScheme === 'light' || tg.colorScheme === 'dark')) {
        state.theme = tg.colorScheme;
      }
      if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
        state.tgUser = tg.initDataUnsafe.user;
      }
      applyTelegramHeader();
      renderAll();
    } catch (_) {}
  }

  const sdkScript = document.getElementById('tgSdkScript');
  if (sdkScript) sdkScript.addEventListener('load', initTelegram);

  renderDesktopGuide();
  renderAll();
  initTelegram();
})();
