(function () {
  const DATA = window.GIFTCRAFT_DATA;
  const STORAGE_KEY = 'giftcraft_atelier_v2';

  const I18N = {
    ru: {
      navCraft: 'Крафт',
      navWish: 'Список',
      navRadar: 'Радар',
      lotCount: (n) => `0${n} / 04 · ЛОТ`,
      autoPick: 'Подобрать',
      clear: 'Сброс',
      probLabel: 'Вероятность успеха',
      target: 'Цель',
      inLabel: 'Вход',
      mktLabel: 'Рынок',
      evLabel: 'Баланс EV',
      verdictPos: (d, n) => `<strong>+${d} TON</strong> к стоимости входа. При неудаче сгорают ${n === 1 ? 'вложенный объект' : `все ${n} объекта`}.`,
      verdictEven: (n) => `<strong>Примерно в ноль.</strong> Имеет смысл ради нужного фона. При неудаче сгорают ${n === 1 ? 'объект' : `все ${n} объекта`}.`,
      verdictNeg: (d, n) => `<strong>${d} TON</strong> — дешевле купить готовый. При неудаче сгорают ${n === 1 ? 'вложенный объект' : `все ${n} объекта`}.`,
      inherit: 'Наследование',
      backdrop: 'Фон',
      symbol: 'Символ',
      simBtn: 'Пробный запуск',
      simWinTag: 'Успех',
      simLoseTag: 'Провал',
      simWin: (tier, bg, sym) => `${tier} · ${bg} · ${sym}`,
      simLose: (cost) => `Сгорело бы ${cost} TON`,
      empty: 'Выберите от 1 до 4 объектов одной серии, чтобы рассчитать вероятность и баланс.',
      colophon: 'Справочный расчёт · Только чтение · Без доступа к активам',
      wishDefaultTitle: 'Коллекция',
      wishOwner: 'Владелец',
      wishGuest: 'Гость',
      share: 'Ссылка',
      add: 'Добавить',
      remove: 'Убрать',
      reserve: 'Отметить тайно',
      reserved: 'Отмечено',
      reservedStamp: 'Бронь',
      secretNote: (n) => `Друг тайно отметил ${n} ${ruPlural(n, 'объект', 'объекта', 'объектов')} — имя скрыто`,
      wishEmpty: 'Список пуст. Нажмите «Добавить», чтобы собрать набор.',
      wishColophonOwner: 'Поставьте ссылку в профиль Telegram',
      wishColophonGuest: 'giftcraft · архив',
      radarTitle: 'Отслеживание',
      radarEmpty: 'Активных правил нет.',
      newRule: '+ Новое правило',
      anyBg: 'Любой фон',
      anySym: 'Любой символ',
      test: 'Тест',
      proTag: 'Pro Edition',
      proPrice: '350 ★ / мес',
      proTitle: 'Расширенный доступ',
      proActiveTitle: 'Pro активен',
      proRows: [
        ['Правила радара', 'до 20'],
        ['Автоподбор лота', 'без лимита'],
        ['Списки', 'без лимита'],
      ],
      proBtnOn: 'Активировать · тест',
      proBtnOff: 'Вернуть базовый',
      pickObj: 'Выбор объекта',
      pickWish: 'Добавить в список',
      close: 'Закрыть',
      cancel: 'Отмена',
      owned: 'Профиль',
      catalog: 'Каталог',
      ruleModal: 'Новое правило',
      lblCol: 'Серия',
      lblBg: 'Фон',
      lblSym: 'Символ',
      lblMax: 'Порог цены, TON',
      save: 'Сохранить',
      cooldown: (h) => `Пауза ${h} ч`,
      selected: 'В лоте',
      inProfile: 'Профиль',
      nPicked: ['Подобран лот', '4 минимальных объекта выбранной серии'],
      nCopied: ['Ссылка скопирована', ''],
      nReserved: ['Отмечено тайно', 'Владелец не увидит, кто выбрал объект'],
      nUnreserved: ['Отметка снята', 'Объект снова доступен другим'],
      nLimit: ['Лимит базового тарифа', 'Доступно 1 правило. Активируйте Pro ниже'],
      nSaved: ['Правило добавлено', 'Проверка запускается при изменении цен'],
      nCooldown: (h) => ['Ограничение Telegram', `Объект станет доступен для крафта через ${h} ч`],
      nProOn: ['Pro активирован', 'Тестовый режим без списания Stars'],
      nProOff: ['Базовый тариф', 'Лимит — 1 правило отслеживания'],
      nFound: 'Найден лот',
      on: 'на',
      itemsWord: (n) => ruPlural(n, 'объект', 'объекта', 'объектов'),
    },
    en: {
      navCraft: 'Craft',
      navWish: 'List',
      navRadar: 'Radar',
      lotCount: (n) => `0${n} / 04 · LOT`,
      autoPick: 'Auto-pick',
      clear: 'Clear',
      probLabel: 'Success probability',
      target: 'Target',
      inLabel: 'Input',
      mktLabel: 'Floor',
      evLabel: 'Expected EV',
      verdictPos: (d, n) => `<strong>+${d} TON</strong> above input. On failure, ${n === 1 ? 'the piece burns' : `all ${n} pieces burn`}.`,
      verdictEven: (n) => `<strong>Roughly break-even.</strong> Useful for chasing a backdrop. ${n === 1 ? 'Piece burns' : `All ${n} burn`} on failure.`,
      verdictNeg: (d, n) => `<strong>${d} TON</strong> — cheaper to buy directly. On failure, ${n === 1 ? 'the piece burns' : `all ${n} pieces burn`}.`,
      inherit: 'Inheritance',
      backdrop: 'Backdrop',
      symbol: 'Symbol',
      simBtn: 'Run simulation',
      simWinTag: 'Success',
      simLoseTag: 'Burned',
      simWin: (tier, bg, sym) => `${tier} · ${bg} · ${sym}`,
      simLose: (cost) => `Would have lost ${cost} TON`,
      empty: 'Select 1 to 4 pieces from the same series to estimate odds and expected value.',
      colophon: 'Reference math · Read-only · No asset access',
      wishDefaultTitle: 'Collection',
      wishOwner: 'Owner',
      wishGuest: 'Guest',
      share: 'Share',
      add: 'Add',
      remove: 'Remove',
      reserve: 'Reserve secretly',
      reserved: 'Reserved',
      reservedStamp: 'Held',
      secretNote: (n) => `A friend secretly reserved ${n} piece${n === 1 ? '' : 's'} — identity hidden`,
      wishEmpty: 'Empty list. Tap “Add” to curate pieces.',
      wishColophonOwner: 'Place link in your Telegram bio',
      wishColophonGuest: 'giftcraft · archive',
      radarTitle: 'Watchlist',
      radarEmpty: 'No active rules.',
      newRule: '+ New rule',
      anyBg: 'Any backdrop',
      anySym: 'Any symbol',
      test: 'Test',
      proTag: 'Pro Edition',
      proPrice: '350 ★ / mo',
      proTitle: 'Extended access',
      proActiveTitle: 'Pro active',
      proRows: [
        ['Radar rules', 'up to 20'],
        ['Lot auto-pick', 'unlimited'],
        ['Lists', 'unlimited'],
      ],
      proBtnOn: 'Activate · test',
      proBtnOff: 'Return to base',
      pickObj: 'Select piece',
      pickWish: 'Add to list',
      close: 'Close',
      cancel: 'Cancel',
      owned: 'Profile',
      catalog: 'Catalog',
      ruleModal: 'New rule',
      lblCol: 'Series',
      lblBg: 'Backdrop',
      lblSym: 'Symbol',
      lblMax: 'Price ceiling, TON',
      save: 'Save',
      cooldown: (h) => `Wait ${h}h`,
      selected: 'In lot',
      inProfile: 'Owned',
      nPicked: ['Lot populated', '4 lowest-floor pieces in this series'],
      nCopied: ['Link copied', ''],
      nReserved: ['Reserved secretly', 'The owner cannot see who selected it'],
      nUnreserved: ['Reservation cleared', 'Available to others again'],
      nLimit: ['Base plan limit', '1 rule allowed. Activate Pro below'],
      nSaved: ['Rule saved', 'Triggers when matching listings drop'],
      nCooldown: (h) => ['Telegram cooldown', `Available for crafting in ${h}h`],
      nProOn: ['Pro activated', 'Test mode — no Stars charged'],
      nProOff: ['Base plan', 'Limit set to 1 watchlist rule'],
      nFound: 'Listing matched',
      on: 'on',
      itemsWord: (n) => (n === 1 ? 'piece' : 'pieces'),
    },
  };

  function ruPlural(n, one, few, many) {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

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
    dark: Boolean(saved && saved.dark),
    hasSavedTheme: Boolean(saved && typeof saved.dark === 'boolean'),
    tgUser: null,
    tab: 'craft',
    collection: 'bear',
    slots: ['b1', 'b3', 'b4', null],
    simTries: 0,
    simWins: 0,
    simLast: null,
    wishlist: (saved && saved.wishlist) || DATA.defaultWishlist.map((x) => ({ ...x })),
    wishMode: 'owner',
    alerts: (saved && saved.alerts) || DATA.defaultAlerts.map((x) => ({ ...x })),
    isPro: Boolean(saved && saved.isPro),
    pickerMode: 'slot',
    pickerSlotIndex: 0,
    pickerSource: 'owned',
  };

  function save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          dark: state.dark,
          wishlist: state.wishlist,
          alerts: state.alerts,
          isPro: state.isPro,
        })
      );
    } catch (_) {}
  }

  const t = (k) => I18N[state.lang][k];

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

  function fmtNum(n) {
    return String(n).padStart(4, '0');
  }

  function fmtFiat(ton) {
    if (state.lang === 'en') {
      return `$${Math.round(ton * DATA.rates.tonToUsd).toLocaleString('en-US')}`;
    }
    return `${Math.round(ton * DATA.rates.tonToRub).toLocaleString('ru-RU')} ₽`;
  }

  function giftById(id) {
    return DATA.gifts.find((g) => g.id === id) || null;
  }

  function giftImage(g) {
    const isHigh = g.tier === 'rare' || g.tier === 'epic' || g.tier === 'legendary';
    if (g.collection === 'bear') return isHigh ? DATA.images.bearRare : DATA.images.bearBase;
    if (g.collection === 'cat') return isHigh ? DATA.images.catRare : DATA.images.catBase;
    return isHigh ? DATA.images.starRare : DATA.images.starBase;
  }

  function haptic(style) {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred(style || 'light');
    } catch (_) {}
  }

  let noticeTimer = null;
  function notify(title, body) {
    const el = document.getElementById('notice');
    el.innerHTML = `<b>${esc(title)}</b>${body ? esc(body) : ''}`;
    el.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function computeCraft() {
    const selected = state.slots.map(giftById).filter(Boolean);
    if (!selected.length) return null;

    const sumPermille = selected.reduce((a, g) => a + DATA.tiers[g.tier].permille, 0);
    const chancePct = Math.min(100, Math.floor((sumPermille + 5) / 10));
    const inputTon = selected.reduce((a, g) => a + g.floorTon, 0);

    let highestTier = 'uncommon';
    let maxOrder = 0;
    selected.forEach((g) => {
      const o = DATA.tiers[g.tier].order;
      if (o >= maxOrder) {
        maxOrder = o;
        highestTier = g.tier;
      }
    });

    const targetTier = DATA.tierNext[highestTier];
    const targetFloor = DATA.collections[selected[0].collection].targetFloor[targetTier];
    const evTon = (chancePct / 100) * targetFloor;
    const diffTon = evTon - inputTon;

    function dist(field) {
      const counts = {};
      selected.forEach((g) => {
        counts[g[field]] = (counts[g[field]] || 0) + 1;
      });
      const weights = {};
      let total = 0;
      Object.keys(counts).forEach((k) => {
        const c = counts[k];
        const w = c >= 3 ? c * 1.45 : c === 2 ? c * 1.2 : c;
        weights[k] = w;
        total += w;
      });
      return Object.keys(weights)
        .map((k) => ({ key: k, pct: Math.round((weights[k] / total) * 100) }))
        .sort((a, b) => b.pct - a.pct);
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

  function renderCollections() {
    const el = document.getElementById('collectionTabs');
    el.innerHTML = Object.keys(DATA.collections)
      .map((k) => `<button class="u-tab ${state.collection === k ? 'active' : ''}" data-col="${k}">${esc(DATA.collections[k][state.lang])}</button>`)
      .join('');
    el.querySelectorAll('.u-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.col;
        if (k === state.collection) return;
        haptic('light');
        state.collection = k;
        const defaults = DATA.gifts.filter((g) => g.collection === k && g.tier === 'uncommon' && g.cooldownHours === 0);
        state.slots = [defaults[0]?.id || null, defaults[1]?.id || null, null, null];
        state.simLast = null;
        renderCraft();
      });
    });
  }

  function renderSlots() {
    const row = document.getElementById('slotsRow');
    row.innerHTML = state.slots
      .map((id, i) => {
        const g = giftById(id);
        if (!g) {
          return `<div class="slot" role="button" tabindex="0" data-slot="${i}">
            <span class="slot-idx">0${i + 1}</span>
            <span class="slot-plus">+</span>
          </div>`;
        }
        const b = DATA.backdrops[g.backdrop];
        const tier = DATA.tiers[g.tier];
        return `<div class="slot filled" role="button" tabindex="0" data-slot="${i}" style="background:${b.wash}">
          <span class="slot-top-meta"><i class="swatch" style="background:${b.swatch}"></i>${fmtNum(g.number)}</span>
          <button class="slot-rm" data-rm="${i}" aria-label="Remove">×</button>
          <img class="plinth-img" src="${giftImage(g)}" alt="${esc(g.model[state.lang])}" />
          <div class="slot-foot">
            <span>${fmtTon(g.floorTon)}</span>
            <span class="slot-tier">${tier.code}</span>
          </div>
        </div>`;
      })
      .join('');

    row.querySelectorAll('.slot').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.slot-rm')) return;
        haptic('light');
        openPicker('slot', Number(el.dataset.slot));
      });
    });
    row.querySelectorAll('.slot-rm').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        haptic('light');
        state.slots[Number(btn.dataset.rm)] = null;
        state.simLast = null;
        renderCraft();
      });
    });

    const count = state.slots.filter(Boolean).length;
    document.getElementById('lotCount').textContent = t('lotCount')(count);
  }

  function renderLedger() {
    const wrap = document.getElementById('craftLedger');
    const res = computeCraft();
    if (!res) {
      wrap.innerHTML = `<div class="empty-ledger"><p>${esc(t('empty'))}</p></div>
        <div class="colophon">${esc(t('colophon'))}</div>`;
      return;
    }

    const diff = Number(res.diffTon.toFixed(1));
    const diffStr = diff > 0 ? `+${diff.toFixed(1)}` : diff < 0 ? `−${Math.abs(diff).toFixed(1)}` : '0.0';
    let tone = 'tone-mid';
    let verdictHtml = t('verdictEven')(res.selected.length);
    if (diff >= 0.8) {
      tone = 'tone-pos';
      verdictHtml = t('verdictPos')(diff.toFixed(1), res.selected.length);
    } else if (diff <= -0.8) {
      tone = 'tone-neg';
      verdictHtml = t('verdictNeg')(`−${Math.abs(diff).toFixed(1)}`, res.selected.length);
    }

    const bgHtml = res.backdrops
      .map((item) => {
        const b = DATA.backdrops[item.key];
        return `<div class="trait-item">
          <div class="trait-meta">
            <span class="trait-name"><i class="swatch" style="background:${b.swatch}"></i>${esc(b[state.lang])}</span>
            <span class="trait-pct">${item.pct}%</span>
          </div>
          <div class="trait-rule"><i style="width:${item.pct}%"></i></div>
        </div>`;
      })
      .join('');

    const symHtml = res.symbols
      .map((item) => {
        const s = DATA.symbols[item.key];
        return `<div class="trait-item">
          <div class="trait-meta">
            <span class="trait-name">${esc(s[state.lang])}</span>
            <span class="trait-pct">${item.pct}%</span>
          </div>
          <div class="trait-rule"><i style="width:${item.pct}%"></i></div>
        </div>`;
      })
      .join('');

    let simHtml = '';
    if (state.simLast) {
      const cls = state.simLast.win ? 'tone-pos' : 'tone-neg';
      const tag = state.simLast.win ? t('simWinTag') : t('simLoseTag');
      simHtml = `<div class="sim-log">
        <span class="sim-log-text"><b class="${cls}">${esc(tag)}</b>${esc(state.simLast.text)}</span>
        <span class="sim-log-count">${state.simWins}/${state.simTries}</span>
      </div>`;
    }

    wrap.innerHTML = `
      <div class="hero-row">
        <div>
          <div class="hero-num">${res.chancePct}<span class="hero-pct">%</span></div>
          <div class="mono-label hero-sub">${esc(t('probLabel'))}</div>
        </div>
        <div class="hero-target">
          <span class="mono-label">${esc(t('target'))}</span>
          <span class="hero-target-tier">${esc(DATA.tiers[res.targetTier][state.lang])}</span>
          <span class="hero-target-price">${fmtTon(res.targetFloor)} TON</span>
        </div>
      </div>

      <div class="scale-wrap">
        <div class="scale-rail">
          <div class="scale-fill" style="width:${res.chancePct}%"></div>
          <div class="scale-marker" style="left:${res.chancePct}%"></div>
        </div>
        <div class="scale-ticks">
          <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
        </div>
      </div>

      <div class="ledger">
        <div class="ledger-cell">
          <div class="mono-label">${esc(t('inLabel'))}</div>
          <div class="ledger-val">${fmtTon(res.inputTon)} TON</div>
          <div class="ledger-sub">${fmtFiat(res.inputTon)}</div>
        </div>
        <div class="ledger-cell">
          <div class="mono-label">${esc(t('mktLabel'))}</div>
          <div class="ledger-val">${fmtTon(res.targetFloor)} TON</div>
          <div class="ledger-sub">${fmtFiat(res.targetFloor)}</div>
        </div>
        <div class="ledger-cell">
          <div class="mono-label">${esc(t('evLabel'))}</div>
          <div class="ledger-val">${fmtTon(res.evTon)} TON</div>
          <div class="ledger-sub ${tone}">${diffStr} TON</div>
        </div>
      </div>

      <div class="verdict-line">${verdictHtml}</div>

      <div class="traits-section">
        <div class="mono-label">${esc(t('inherit'))}</div>
        <div class="traits-grid">
          <div>
            <div class="trait-head">${esc(t('backdrop'))}</div>
            ${bgHtml}
          </div>
          <div>
            <div class="trait-head">${esc(t('symbol'))}</div>
            ${symHtml}
          </div>
        </div>
      </div>

      <div class="cta-wrap">
        <button class="btn-solid" id="btnSim">${esc(t('simBtn'))}</button>
        ${simHtml}
      </div>

      <div class="colophon">${esc(t('colophon'))}</div>
    `;

    wrap.querySelector('#btnSim').addEventListener('click', () => {
      haptic('medium');
      state.simTries += 1;
      const win = Math.random() * 100 < res.chancePct;
      if (win) {
        state.simWins += 1;
        const pick = (arr) => {
          let r = Math.random() * 100;
          for (const x of arr) {
            r -= x.pct;
            if (r <= 0) return x.key;
          }
          return arr[0].key;
        };
        state.simLast = {
          win: true,
          text: t('simWin')(
            DATA.tiers[res.targetTier][state.lang],
            DATA.backdrops[pick(res.backdrops)][state.lang],
            DATA.symbols[pick(res.symbols)][state.lang]
          ),
        };
      } else {
        state.simLast = {
          win: false,
          text: t('simLose')(fmtTon(res.inputTon)),
        };
      }
      renderLedger();
    });
  }

  function renderCraft() {
    renderCollections();
    renderSlots();
    renderLedger();
  }

  function renderWishlist() {
    const isOwner = state.wishMode === 'owner';
    document.getElementById('wishOwner').classList.toggle('active', isOwner);
    document.getElementById('wishGuest').classList.toggle('active', !isOwner);
    document.getElementById('wishOwnerOps').style.display = isOwner ? 'flex' : 'none';

    const items = state.wishlist.map((w) => ({ ...w, gift: giftById(w.giftId) })).filter((x) => x.gift);
    const total = items.reduce((a, x) => a + x.gift.floorTon, 0);
    const reservedCount = items.filter((x) => x.reserved).length;

    const title = state.tgUser && state.tgUser.first_name ? state.tgUser.first_name : t('wishDefaultTitle');
    document.getElementById('wishTitle').textContent = title;
    document.getElementById('wishMeta').textContent = `${items.length} ${t('itemsWord')(items.length)} · ${fmtTon(total)} TON · ${fmtFiat(total)}`;

    const secretEl = document.getElementById('wishSecret');
    secretEl.innerHTML =
      isOwner && reservedCount > 0 ? `<div class="secret-note"><i></i><span>${esc(t('secretNote')(reservedCount))}</span></div>` : '';

    const grid = document.getElementById('wishGrid');
    if (!items.length) {
      grid.innerHTML = `<div class="empty-ledger" style="grid-column:1/-1"><p>${esc(t('wishEmpty'))}</p></div>`;
    } else {
      grid.innerHTML = items
        .map((item) => {
          const g = item.gift;
          const b = DATA.backdrops[g.backdrop];
          const s = DATA.symbols[g.symbol];
          const btn = isOwner
            ? `<button class="btn-line sm" data-wrm="${g.id}">${esc(t('remove'))}</button>`
            : `<button class="btn-line sm ${item.reserved ? 'filled' : ''}" data-wres="${g.id}">${esc(
                item.reserved ? t('reserved') : t('reserve')
              )}</button>`;
          return `<article class="item-tile">
            <div class="item-media" style="background:${b.wash}">
              <span class="slot-top-meta"><i class="swatch" style="background:${b.swatch}"></i>${DATA.tiers[g.tier].code}</span>
              ${!isOwner && item.reserved ? `<span class="item-stamp">${esc(t('reservedStamp'))}</span>` : ''}
              <img class="plinth-img" src="${giftImage(g)}" alt="${esc(g.model[state.lang])}" />
            </div>
            <div class="item-info">
              <div class="item-row-1">
                <span class="item-name">${esc(g.model[state.lang])}</span>
                <span class="item-num">#${fmtNum(g.number)}</span>
              </div>
              <div class="item-traits">${esc(b[state.lang])} · ${esc(s[state.lang])}</div>
              <div class="item-price-row">
                <span class="item-price">${fmtTon(g.floorTon)} TON</span>
                <span class="item-market">${esc(g.market)}</span>
              </div>
              <div class="item-btn-wrap">${btn}</div>
            </div>
          </article>`;
        })
        .join('');
    }

    grid.querySelectorAll('[data-wrm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        state.wishlist = state.wishlist.filter((w) => w.giftId !== btn.dataset.wrm);
        save();
        renderWishlist();
      });
    });

    grid.querySelectorAll('[data-wres]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const entry = state.wishlist.find((w) => w.giftId === btn.dataset.wres);
        if (!entry) return;
        entry.reserved = !entry.reserved;
        save();
        renderWishlist();
        const msg = entry.reserved ? t('nReserved') : t('nUnreserved');
        notify(msg[0], msg[1]);
      });
    });

    document.getElementById('wishColophon').textContent = isOwner ? t('wishColophonOwner') : t('wishColophonGuest');
  }

  function renderRadar() {
    const limit = state.isPro ? 20 : 1;
    document.getElementById('radarQuota').textContent = `${state.alerts.length} / ${limit}`;

    const list = document.getElementById('radarList');
    if (!state.alerts.length) {
      list.innerHTML = `<div class="empty-ledger" style="padding:28px 0"><p>${esc(t('radarEmpty'))}</p></div>`;
    } else {
      list.innerHTML = state.alerts
        .map((a) => {
          const col = DATA.collections[a.collection][state.lang];
          const bg = a.backdrop ? DATA.backdrops[a.backdrop][state.lang] : t('anyBg');
          const sym = a.symbol ? DATA.symbols[a.symbol][state.lang] : t('anySym');
          return `<div class="rule-row">
            <div>
              <div class="rule-name">${esc(col)}</div>
              <div class="rule-sub">${esc(bg)} · ${esc(sym)}</div>
            </div>
            <div class="rule-right">
              <div class="rule-price">≤ ${fmtTon(a.maxTon)} TON</div>
              <div class="rule-ops">
                <button class="rule-op" data-ping="${a.id}">${esc(t('test'))}</button>
                <button class="rule-op" data-del="${a.id}">×</button>
              </div>
            </div>
          </div>`;
        })
        .join('');
    }

    list.querySelectorAll('[data-ping]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('medium');
        const a = state.alerts.find((x) => x.id === btn.dataset.ping);
        if (!a) return;
        const price = Math.max(0.5, a.maxTon - 0.2).toFixed(1);
        const col = DATA.collections[a.collection][state.lang];
        const bg = a.backdrop ? DATA.backdrops[a.backdrop][state.lang] : DATA.backdrops.obsidian[state.lang];
        notify(t('nFound'), `${col} #0204 · ${bg} · ${price} TON ${t('on')} Portals`);
      });
    });

    list.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        state.alerts = state.alerts.filter((x) => x.id !== btn.dataset.del);
        save();
        renderRadar();
      });
    });

    const rowsHtml = t('proRows')
      .map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`)
      .join('');

    const pro = document.getElementById('proBlock');
    pro.innerHTML = `
      <div class="pro-top">
        <span>${esc(t('proTag'))} <span class="wordmark-dot" style="margin-left:3px"></span></span>
        <span>${esc(t('proPrice'))}</span>
      </div>
      <div class="pro-title">${esc(state.isPro ? t('proActiveTitle') : t('proTitle'))}</div>
      <ul class="pro-rows">${rowsHtml}</ul>
      <button class="btn-inv ${state.isPro ? 'outline' : ''}" id="btnPro">${esc(
      state.isPro ? t('proBtnOff') : t('proBtnOn')
    )}</button>
    `;

    pro.querySelector('#btnPro').addEventListener('click', () => {
      haptic('medium');
      state.isPro = !state.isPro;
      save();
      renderRadar();
      const msg = state.isPro ? t('nProOn') : t('nProOff');
      notify(msg[0], msg[1]);
    });
  }

  function openPicker(mode, slotIdx) {
    state.pickerMode = mode;
    state.pickerSlotIndex = slotIdx;
    document.getElementById('pickerTitle').textContent = mode === 'slot' ? t('pickObj') : t('pickWish');
    document.getElementById('pickerTabs').style.display = mode === 'slot' ? 'flex' : 'none';
    renderPicker();
    document.getElementById('pickerBackdrop').classList.add('open');
  }

  function renderPicker() {
    document.getElementById('pickOwned').classList.toggle('active', state.pickerSource === 'owned');
    document.getElementById('pickAll').classList.toggle('active', state.pickerSource === 'all');

    let items = DATA.gifts.slice();
    if (state.pickerMode === 'slot') {
      items = items.filter((g) => g.collection === state.collection && g.tier !== 'legendary');
      if (state.pickerSource === 'owned') {
        const owned = items.filter((g) => g.owned);
        if (owned.length) items = owned;
      }
    }

    const list = document.getElementById('pickerList');
    list.innerHTML = items
      .map((g) => {
        const b = DATA.backdrops[g.backdrop];
        const s = DATA.symbols[g.symbol];
        const tier = DATA.tiers[g.tier];
        const taken =
          (state.pickerMode === 'slot' && state.slots.includes(g.id)) ||
          (state.pickerMode === 'wishlist' && state.wishlist.some((w) => w.giftId === g.id));
        const cd = state.pickerMode === 'slot' && g.cooldownHours > 0;
        const muted = taken || cd;
        let sub = g.market;
        if (cd) sub = t('cooldown')(g.cooldownHours);
        else if (taken) sub = t('selected');
        else if (g.owned) sub = t('inProfile');

        return `<button class="pick-row ${muted ? 'muted' : ''}" data-pick="${g.id}">
          <div class="pick-thumb" style="background:${b.wash}">
            <img class="plinth-img" src="${giftImage(g)}" alt="" />
          </div>
          <div class="pick-mid">
            <b>${esc(g.model[state.lang])} · #${fmtNum(g.number)}</b>
            <span>${esc(tier[state.lang])} · ${esc(b[state.lang])} · ${esc(s[state.lang])}</span>
          </div>
          <div class="pick-right">
            <b>${fmtTon(g.floorTon)} TON</b>
            <span>${esc(sub)}</span>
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
            const msg = t('nCooldown')(g.cooldownHours);
            notify(msg[0], msg[1]);
            return;
          }
          if (state.slots.includes(g.id)) return;
          state.slots[state.pickerSlotIndex] = g.id;
          state.simLast = null;
          document.getElementById('pickerBackdrop').classList.remove('open');
          haptic('light');
          renderCraft();
        } else {
          if (state.wishlist.some((w) => w.giftId === g.id)) return;
          state.wishlist.push({ giftId: g.id, reserved: false });
          save();
          document.getElementById('pickerBackdrop').classList.remove('open');
          haptic('light');
          renderWishlist();
        }
      });
    });
  }

  function populateRuleForm() {
    document.getElementById('fCol').innerHTML = Object.keys(DATA.collections)
      .map((k) => `<option value="${k}">${esc(DATA.collections[k][state.lang])}</option>`)
      .join('');
    document.getElementById('fBg').innerHTML =
      `<option value="">${esc(t('anyBg'))}</option>` +
      Object.keys(DATA.backdrops)
        .map((k) => `<option value="${k}">${esc(DATA.backdrops[k][state.lang])}</option>`)
        .join('');
    document.getElementById('fSym').innerHTML =
      `<option value="">${esc(t('anySym'))}</option>` +
      Object.keys(DATA.symbols)
        .map((k) => `<option value="${k}">${esc(DATA.symbols[k][state.lang])}</option>`)
        .join('');
  }

  function applyTelegramChrome() {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (!tg || !document.body.classList.contains('in-telegram')) return;
      const bg = state.dark ? '#090909' : '#ffffff';
      if (tg.setHeaderColor) tg.setHeaderColor(bg);
      if (tg.setBackgroundColor) tg.setBackgroundColor(bg);
    } catch (_) {}
  }

  function applyLabels() {
    document.documentElement.lang = state.lang;
    document.getElementById('btnLang').textContent = state.lang === 'ru' ? 'EN' : 'RU';
    document.getElementById('btnAutoPick').textContent = t('autoPick');
    document.getElementById('btnClear').textContent = t('clear');
    document.getElementById('wishOwner').textContent = t('wishOwner');
    document.getElementById('wishGuest').textContent = t('wishGuest');
    document.getElementById('btnShare').textContent = t('share');
    document.getElementById('btnAddWish').textContent = t('add');
    document.getElementById('radarTitle').textContent = t('radarTitle');
    document.getElementById('btnNewRule').textContent = t('newRule');
    document.getElementById('pickerClose').textContent = t('close');
    document.getElementById('pickOwned').textContent = t('owned');
    document.getElementById('pickAll').textContent = t('catalog');
    document.getElementById('ruleModalTitle').textContent = t('ruleModal');
    document.getElementById('ruleClose').textContent = t('cancel');
    document.getElementById('lblCol').textContent = t('lblCol');
    document.getElementById('lblBg').textContent = t('lblBg');
    document.getElementById('lblSym').textContent = t('lblSym');
    document.getElementById('lblMax').textContent = t('lblMax');
    document.getElementById('btnSaveRule').textContent = t('save');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
  }

  function renderAll() {
    document.body.classList.toggle('dark', state.dark);
    applyLabels();
    renderCraft();
    renderWishlist();
    renderRadar();
    applyTelegramChrome();
  }

  // Навигация
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.tab === btn.dataset.tab) return;
      haptic('light');
      state.tab = btn.dataset.tab;
      document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${state.tab}`));
      document.getElementById('viewport').scrollTop = 0;
    });
  });

  document.getElementById('btnAutoPick').addEventListener('click', () => {
    haptic('light');
    const list = DATA.gifts
      .filter((g) => g.collection === state.collection && g.tier === 'uncommon' && g.cooldownHours === 0)
      .sort((a, b) => a.floorTon - b.floorTon);
    state.slots = [0, 1, 2, 3].map((i) => (list[i] ? list[i].id : null));
    state.simLast = null;
    renderCraft();
    const msg = t('nPicked');
    notify(msg[0], msg[1]);
  });

  document.getElementById('btnClear').addEventListener('click', () => {
    haptic('light');
    state.slots = [null, null, null, null];
    state.simLast = null;
    renderCraft();
  });

  document.getElementById('pickOwned').addEventListener('click', () => {
    state.pickerSource = 'owned';
    renderPicker();
  });
  document.getElementById('pickAll').addEventListener('click', () => {
    state.pickerSource = 'all';
    renderPicker();
  });

  document.getElementById('wishOwner').addEventListener('click', () => {
    state.wishMode = 'owner';
    renderWishlist();
  });
  document.getElementById('wishGuest').addEventListener('click', () => {
    state.wishMode = 'guest';
    renderWishlist();
  });
  document.getElementById('btnAddWish').addEventListener('click', () => openPicker('wishlist', 0));
  document.getElementById('btnShare').addEventListener('click', () => {
    const url = 'https://t.me/giftcrafttg_bot?startapp=list';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    notify(t('nCopied')[0], url);
  });

  document.getElementById('btnNewRule').addEventListener('click', () => {
    const limit = state.isPro ? 20 : 1;
    if (state.alerts.length >= limit) {
      const msg = t('nLimit');
      notify(msg[0], msg[1]);
      return;
    }
    populateRuleForm();
    document.getElementById('ruleBackdrop').classList.add('open');
  });

  document.getElementById('btnSaveRule').addEventListener('click', () => {
    const maxTon = Math.max(0.5, parseFloat(document.getElementById('fMax').value) || 3);
    state.alerts.push({
      id: 'a' + Date.now(),
      collection: document.getElementById('fCol').value,
      backdrop: document.getElementById('fBg').value,
      symbol: document.getElementById('fSym').value,
      maxTon,
    });
    save();
    document.getElementById('ruleBackdrop').classList.remove('open');
    renderRadar();
    const msg = t('nSaved');
    notify(msg[0], msg[1]);
  });

  document.getElementById('btnLang').addEventListener('click', () => {
    haptic('light');
    state.lang = state.lang === 'ru' ? 'en' : 'ru';
    save();
    renderAll();
  });

  document.getElementById('btnTheme').addEventListener('click', () => {
    haptic('light');
    state.dark = !state.dark;
    state.hasSavedTheme = true;
    save();
    renderAll();
  });

  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      document.getElementById(closeBtn.dataset.close).classList.remove('open');
      return;
    }
    if (e.target.classList.contains('backdrop')) {
      e.target.classList.remove('open');
    }
  });

  function initTelegram() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (!tg) return;
    const inside = Boolean(tg.initData || (tg.platform && tg.platform !== 'unknown'));
    if (!inside) return;
    document.body.classList.add('in-telegram');
    try {
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
        state.tgUser = tg.initDataUnsafe.user;
      }
      renderAll();
    } catch (_) {}
  }

  const sdk = document.getElementById('tgSdkScript');
  if (sdk) sdk.addEventListener('load', initTelegram);

  renderAll();
  initTelegram();
})();
