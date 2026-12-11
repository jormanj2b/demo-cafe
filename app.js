'use strict';

(() => {
  const { t, icon, escape: html } = Cafe;
  const $ = id => document.getElementById(id);
  const bag = $('bag');
  const history = $('history');
  const table = Cafe.table;
  const cartKey = `almond-tree-bag:${table}`;
  const hiddenAllergens = new Set();
  let diet = 'all';
  let fullMenu = false;
  let breakfast = false;
  let catalog = CafeStore.catalog();
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(cartKey)) || {}; } catch { /* Start with an empty bag. */ }

  const link = (href, label, extra = '') => `<a href="${href}" ${extra} data-copy="${label}"></a>`;
  const close = () => `<button type="button" class="icon-button" data-dismiss data-label="close">${icon('close')}</button>`;
  $('site-header').innerHTML = `
    ${Cafe.brand('./?mesa=' + table)}
    <nav class="header-nav" data-label="nav">
      ${link('#carta', 'menu', 'id="nav-menu"')}
      ${link('#carta', 'breakfast', 'id="nav-breakfast"')}
      ${link('#historia', 'story')}
      <button type="button" data-history data-copy="orders"></button>
      <button type="button" id="nav-table" data-bag></button>
    </nav>
    <div class="header-actions">
      <span class="table-status pill"><span class="status-dot pulse" aria-hidden="true"></span><span id="table-status"></span></span>
      ${Cafe.language()}
      <button type="button" class="button button-outline bag-trigger" data-bag>${icon('bag')}<span id="bag-count"></span></button>
    </div>`;
  $('site-footer').innerHTML = `
    <div class="footer-grid wrap">
      <div>${Cafe.brand('./?mesa=' + table, 'tagline')}<p class="eyebrow" data-copy="tagline"></p><p data-copy="portDemo"></p></div>
      <div><p class="eyebrow" data-copy="visit"></p><address>1202 East 6th St<br>Austin, TX</address></div>
      <div><p class="eyebrow" data-copy="hours"></p><div id="footer-hours"></div></div>
      <div><p class="eyebrow" data-copy="footerExplore"></p><nav data-label="footerExplore">
        ${link('#carta', 'menu')}${link('#historia', 'story')}<button type="button" class="footer-order" data-history data-copy="orders"></button>
        ${link('panel/', 'panel')}
      </nav></div>
    </div>
    <div class="footer-bottom wrap"><p data-copy="rights"></p><div>
      <a id="privacy" data-copy="privacy"></a><a id="cookies" data-copy="cookiePolicy"></a>
      <button type="button" data-cookie-prefs data-copy="cookiePrefs"></button>
    </div></div>`;
  $('filter-icon').innerHTML = icon('filter');
  $('diet-filters').innerHTML = ['all', ...Cafe.diets].map(code =>
    `<button class="filter-chip" type="button" data-diet="${code}" data-copy="${code}"></button>`).join('');
  $('menu-allergens').innerHTML = Cafe.allergens.map(code =>
    `<label><input type="checkbox" value="${code}"> <span data-copy="${code}"></span></label>`).join('');
  bag.innerHTML = `
    <div class="dialog-head"><h2 id="bag-title" data-copy="orderTitle"></h2>${close()}</div>
    <p id="empty-bag" data-copy="emptyBag"></p>
    <form id="bag-form" class="bag-form" novalidate>
      <ul class="bag-lines" id="bag-lines"></ul>
      <fieldset class="field"><legend data-copy="where"></legend><div>
        <label><input type="radio" name="mode" value="table"${table ? ' checked' : ''}> <span data-copy="dineIn"></span></label>
        <label><input type="radio" name="mode" value="takeout"${table ? '' : ' checked'}> <span data-copy="takeout"></span></label>
      </div></fieldset>
      <label class="field" id="table-field"><span data-copy="tableNumber"></span><input id="order-table" inputmode="numeric" maxlength="2" value="${table || ''}" aria-describedby="bag-error"></label>
      <label class="field" id="pickup-field"><span data-copy="pickupName"></span><input id="pickup" maxlength="40" autocomplete="given-name" aria-describedby="bag-error"></label>
      <label class="field"><span data-copy="note"></span><input id="order-note" maxlength="120" data-placeholder="notePlaceholder"></label>
      <p class="bag-total"><span data-copy="total"></span><strong id="bag-total"></strong></p>
      <p id="bag-error" role="alert" hidden></p>
      <div class="bag-actions">
        <button type="submit" class="button button-sage" value="qr" data-copy="sendToKitchen"></button>
        <button type="submit" class="button" value="whatsapp">${icon('wa')}<span data-copy="orderOnWhatsApp"></span></button>
      </div>
      <p class="bag-demo" data-copy="orderingDemo"></p>
    </form>
    <button type="button" class="bag-history" data-history data-copy="checkOrder"></button>`;
  history.innerHTML = `<div class="dialog-head"><h2 id="history-title" data-copy="historyTitle"></h2>${close()}</div><div id="history-list"></div>`;

  const available = () => catalog.menu.filter(item => !item.off && item[Cafe.lang]?.[0]);
  function itemCards() {
    const category = $('menu-category').value;
    const query = $('menu-search').value;
    const active = fullMenu || breakfast || query.trim() || category !== 'all' || diet !== 'all' || hiddenAllergens.size;
    const visible = available().filter(item =>
      (active || item.featured) &&
      (!breakfast || item.category === 'breakfast' || item.category === 'brunch') &&
      (!category || category === 'all' || item.category === category) &&
      (diet === 'all' || item.diets.includes(diet)) &&
      !item.allergens.some(code => hiddenAllergens.has(code)) &&
      Cafe.matches(item[Cafe.lang].join(' '), query)
    ).sort((a, b) => (a.featured ?? 100) - (b.featured ?? 100));
    $('menu-list').innerHTML = visible.map((item, index) => {
      const [name, description] = item[Cafe.lang];
      const src = CafeStore.photo(item);
      const small = CafeStore.photo(item, './', 400);
      const badge = item.badge ? t(item.badge) : cafeCategories[item.category][Cafe.lang];
      const sourceSet = src && src !== small ? `srcset="${html(small)} 400w, ${html(src)} 800w" sizes="(max-width: 680px) 96vw, 33vw"` : '';
      const photo = src ? `<div class="menu-image"><img width="800" height="500" src="${html(src)}" ${sourceSet} alt="" ${index > 2 ? 'loading="lazy"' : ''}></div>` : '';
      const allergens = item.allergens.map(code => t(code)).join(', ');
      return `<article class="menu-card" data-item="${html(item.id)}">
        ${photo}<div class="menu-card-body"><span class="pill">${html(badge)}</span><h3>${html(name)}</h3>
          <p>${html(description)}</p>
          ${allergens ? `<p class="card-allergens">${t('contains')} · ${html(allergens)}</p>` : ''}
          <div class="menu-card-footer"><strong>${Cafe.money(item.cents)}</strong><button type="button" class="button" data-add="${html(item.id)}">${t('add')}</button></div>
        </div></article>`;
    }).join('');
    $('menu-empty').hidden = visible.length > 0;
    $('full-menu').hidden = Boolean(breakfast || category !== 'all' || diet !== 'all' || query.trim() || hiddenAllergens.size);
    $('full-menu').textContent = t(fullMenu ? 'featuredMenu' : 'fullMenu');
    for (const button of $('diet-filters').children) button.setAttribute('aria-pressed', String(button.dataset.diet === diet));
  }

  function lines() {
    return available().filter(item => Number.isInteger(cart[item.id]) && cart[item.id] > 0).map(item => ({
      id: item.id, quantity: cart[item.id], cents: item.cents, diets: item.diets, allergens: item.allergens, es: item.es[0], en: item.en[0],
    }));
  }
  function changeCart(id, by) {
    const next = Math.min(99, Math.max(0, (cart[id] || 0) + by));
    if (next) cart[id] = next;
    else delete cart[id];
    saveCart();
    renderBag();
  }
  function saveCart() {
    try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* Available for the current page. */ }
  }
  function renderBag() {
    const items = lines();
    const qty = items.reduce((sum, item) => sum + item.quantity, 0);
    $('bag-count').textContent = `${t('bag')} (${qty})`;
    $('bag-form').hidden = !qty;
    $('empty-bag').hidden = !!qty;
    $('bag-total').textContent = Cafe.money(CafeStore.total(items));
    const focused = bag.contains(document.activeElement) ? document.activeElement : null;
    const focusedItem = focused?.dataset.id;
    const focusedDelta = focused?.dataset.delta;
    $('bag-lines').innerHTML = items.map(line => {
      const name = CafeStore.productName(line);
      const dietary = line.diets.map(code => t(code)).join(' · ');
      return `<li class="bag-line">
        <div><strong>${html(name)}</strong><p class="dim">${Cafe.money(line.cents)}${dietary ? ' · ' + html(dietary) : ''}</p></div>
        <div class="quantity"><button type="button" class="icon-button" data-delta="-1" data-id="${html(line.id)}" aria-label="${html(t('removeOne', name))}">−</button><span>${line.quantity}</span>
        <button type="button" class="icon-button" data-delta="1" data-id="${html(line.id)}" aria-label="${html(t('addOne', name))}">+</button></div>
      </li>`;
    }).join('');
    if (focusedItem) {
      const replacement = [...$('bag-lines').querySelectorAll('[data-delta]')].find(button =>
        button.dataset.id === focusedItem && button.dataset.delta === focusedDelta);
      (replacement ?? bag.querySelector('[data-dismiss]')).focus();
    }
  }

  const pickup = () => $('bag-form').elements.mode.value === 'takeout';
  function syncMode() {
    $('table-field').hidden = pickup();
    $('pickup-field').hidden = !pickup();
    showBagError('');
  }
  function showBagError(key) {
    $('bag-error').dataset.error = key;
    $('bag-error').hidden = !key;
    $('bag-error').textContent = key ? t(key) : '';
  }
  function openBag() {
    if (!bag.open) { renderBag(); bag.showModal(); }
  }
  function message(order) {
    const items = order.lines.map(line => {
      const dietary = line.diets.map(code => t(code));
      if (line.allergens.length) dietary.push(`${t('contains')} ${line.allergens.map(code => t(code)).join(', ')}`);
      return `• ${line.quantity} × ${CafeStore.productName(line)} — ${Cafe.money(line.cents * line.quantity)}${dietary.length ? ` (${dietary.join(' · ')})` : ''}`;
    });
    const destination = order.table ? Cafe.tableLabel(order.table) : `${t('takeout')} · ${order.pickupName}`;
    return [t('whatsappTitle'), destination, '', ...items, '', ...(order.note ? [`${t('notes')} — ${order.note}`] : []),
      `${t('total')} — ${Cafe.money(CafeStore.total(order.lines))}`].join('\n');
  }
  let toastTimer;
  function toast(key) {
    $('toast').dataset.message = key;
    $('toast').textContent = t(key);
    $('toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3500);
  }
  function placeOrder(channel) {
    const items = lines();
    if (!items.length) { openBag(); return; }
    const number = pickup() ? 0 : Cafe.tableNumber($('order-table').value, -1);
    const name = CafeStore.clean($('pickup').value);
    const note = CafeStore.clean($('order-note').value);
    if (pickup() ? !name : number < 1) {
      openBag();
      showBagError(pickup() ? 'invalidName' : 'invalidTable');
      $(pickup() ? 'pickup' : 'order-table').focus();
      return;
    }
    const order = { table: number, channel, pickupName: name, note, lang: Cafe.lang, lines: items };
    try { CafeStore.addOrder(order); } catch { showBagError('changeError'); openBag(); return; }
    if (channel === 'whatsapp') window.open('https://wa.me/?text=' + encodeURIComponent(message(order)), '_blank', 'noopener,noreferrer');
    cart = {};
    saveCart();
    $('order-note').value = '';
    renderBag();
    if (bag.open) bag.close();
    toast(channel === 'qr' ? 'orderPlaced' : 'orderDraft');
  }
  function renderHistory() {
    const orders = CafeStore.orders().filter(order => order.table === table);
    $('history-list').innerHTML = orders.length ? orders.map(order => `
      <article class="history-entry"><header><strong>${Cafe.tableLabel(order.table)}</strong><span class="pill">${t(order.status)}</span></header>
        <p>${order.lines.map(line => `${line.quantity} × ${html(CafeStore.productName(line))}`).join(' · ')}</p>
        <p class="dim">${t(order.channel === 'whatsapp' ? 'waChannel' : 'qrChannel')} · ${Cafe.money(CafeStore.total(order.lines))}</p>
      </article>`).join('') : `<p>${t('historyEmpty')}</p>`;
  }
  function localize() {
    Cafe.render();
    $('table-status').textContent = table ? t('ordering', table) : t('takeout');
    $('nav-table').textContent = Cafe.tableLabel(table);
    $('wa-float').innerHTML = `${icon('wa')}<span>WA · ${html(Cafe.tableLabel(table).toLocaleUpperCase(Cafe.lang))}</span><span class="status-dot" aria-hidden="true"></span>`;
    $('privacy').href = Cafe.policyUrl('./', 'privacy.html', 'privacidad.html');
    $('cookies').href = Cafe.policyUrl('./', 'cookies.html');
    const category = $('menu-category').value || 'all';
    $('menu-category').replaceChildren(new Option(t('categories'), 'all'), ...Object.entries(cafeCategories).map(([key, value]) => new Option(value[Cafe.lang], key)));
    $('menu-category').value = category;
    $('footer-hours').innerHTML = catalog.hours[Cafe.lang].map(([days, hours]) => `<p>${html(days)}: ${html(hours)}</p>`).join('');
    $('menu-notice').textContent = catalog.note[Cafe.lang];
    $('menu-notice').hidden = !catalog.note[Cafe.lang];
    const bagError = $('bag-error').dataset.error;
    if (bagError) showBagError(bagError);
    if (!$('toast').hidden) $('toast').textContent = t($('toast').dataset.message);
    itemCards();
    renderBag();
    renderHistory();
  }
  function resetFilters() {
    diet = 'all';
    breakfast = false;
    $('menu-search').value = '';
    $('menu-category').value = 'all';
    hiddenAllergens.clear();
    for (const input of $('menu-allergens').querySelectorAll('input')) input.checked = false;
  }
  $('nav-menu').addEventListener('click', () => { resetFilters(); fullMenu = false; itemCards(); });
  $('nav-breakfast').addEventListener('click', () => { resetFilters(); breakfast = true; itemCards(); });
  $('diet-filters').addEventListener('click', event => {
    const button = event.target.closest('[data-diet]');
    if (button) { diet = button.dataset.diet; breakfast = false; itemCards(); }
  });
  $('menu-search').addEventListener('input', itemCards);
  $('menu-category').addEventListener('change', () => { breakfast = false; itemCards(); });
  $('menu-allergens').addEventListener('change', ({ target }) => {
    if (target.checked) hiddenAllergens.add(target.value);
    else hiddenAllergens.delete(target.value);
    itemCards();
  });
  $('clear-filters').addEventListener('click', () => { resetFilters(); fullMenu = false; itemCards(); });
  $('full-menu').addEventListener('click', () => { fullMenu = !fullMenu; itemCards(); });
  $('story-toggle').addEventListener('click', ({ currentTarget }) => {
    const paragraph = $('story-more');
    paragraph.hidden = !paragraph.hidden;
    currentTarget.setAttribute('aria-expanded', String(!paragraph.hidden));
  });
  document.addEventListener('click', ({ target }) => {
    if (target.closest('[data-bag]')) openBag();
    if (target.closest('[data-history]')) {
      if (bag.open) bag.close();
      renderHistory();
      if (!history.open) history.showModal();
    }
    const dismiss = target.closest('[data-dismiss]');
    if (dismiss) dismiss.closest('dialog').close();
    const add = target.closest('[data-add]');
    if (add) changeCart(add.dataset.add, 1);
    const adjust = target.closest('[data-delta]');
    if (adjust) changeCart(adjust.dataset.id, Number(adjust.dataset.delta));
  });
  for (const dialog of [bag, history]) dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    }
  });
  $('bag-form').addEventListener('change', ({ target }) => { if (target.name === 'mode') syncMode(); });
  $('bag-form').addEventListener('submit', event => {
    event.preventDefault();
    placeOrder(event.submitter?.value ?? 'whatsapp');
  });
  $('wa-float').addEventListener('click', () => placeOrder('whatsapp'));
  document.addEventListener('cafe:language', localize);
  CafeStore.watch('catalog', () => { catalog = CafeStore.catalog(); localize(); });
  CafeStore.watch('orders', renderHistory);
  syncMode();
  localize();
  document.documentElement.classList.add('cafe-ready');
})();
