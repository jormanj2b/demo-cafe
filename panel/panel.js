'use strict';

(() => {
  const { t, icon, escape: html } = Cafe;
  const $ = id => document.getElementById(id);
  const sections = { orders: ['tableOrders', 'order'], catalog: ['catalog', 'menu'], qr: ['tablesQr', 'qr'], settings: ['settings', 'settings'] };
  const baseTables = Array.from({ length: 8 }, (_, index) => index + 1);
  const qrDialog = $('qr-dialog');
  const editDialog = $('edit-dialog');
  const focusedSection = () => Object.hasOwn(sections, location.hash.slice(1)) ? location.hash.slice(1) : 'orders';
  let section = focusedSection();
  let selectedTable = 7;
  let qrTable = 7;
  let orderIdFocus = '';
  let draft;
  let editingLocale;
  let toastTimer;
  const settingsDraft = {};

  const close = () => `<button type="button" class="icon-button" data-dismiss data-label="close">${icon('close')}</button>`;
  const tableLink = number => `../?mesa=${number}`;
  const canonical = number => `https://jormanbravo.com/demo-cafe/?mesa=${number}`;
  const qrSource = number => `../img/qr-mesa-${number}.svg?v=2`;
  const tableStatus = order => `<span class="pill status-${order.status}">${t(order.status)}</span>`;
  const dateOptions = { timeZone: 'America/Chicago' };
  const localizedDate = (time, options) => new Intl.DateTimeFormat(Cafe.lang === 'es' ? 'es-US' : 'en-US', { ...dateOptions, ...options }).format(time);
  const message = (key) => {
    $('toast').textContent = t(key);
    $('toast').dataset.copyKey = key;
    $('toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3000);
  };
  function save(change) {
    try { CafeStore.updateCatalog(change); return true; }
    catch { message('changeError'); return false; }
  }
  $('sidebar').innerHTML = `
    ${Cafe.brand('../?mesa=7', 'brandSubtitle')}
    <nav data-label="dashboardNav">
      <p class="eyebrow" data-copy="workspace"></p>
      ${Object.entries(sections).map(([id, [label, glyph]]) =>
        `<a class="side-link" data-section="${id}" href="#${id}">${icon(glyph)}<span data-copy="${label}"></span></a>`).join('')}
    </nav>
    <p class="sidebar-foot" data-copy="tagline"></p>`;
  $('panel-header').innerHTML = `
    <div class="panel-breadcrumb">${icon('grid')}<span data-copy="operations"></span><span aria-hidden="true">/</span><span id="current-section"></span></div>
    <div class="panel-header-controls">
      <a href="../?mesa=7" class="button button-outline"><span data-copy="viewStore"></span>${icon('external')}</a>
      ${Cafe.language()}
    </div>`;
  $('orders-qr').insertAdjacentHTML('afterbegin', icon('qr'));

  function renderOrders() {
    const orders = CafeStore.orders({ sample: true, today: true });
    const active = orders.filter(order => order.status !== 'served');
    const stats = [
      ['activeTables', 'grid', new Set(active.map(order => order.table).filter(Boolean)).size],
      ['todayOrders', 'order', orders.length],
      ['inKitchen', 'clock', active.filter(order => order.status === 'preparing').length],
      ['revenue', 'revenue', Cafe.money(orders.reduce((sum, order) => sum + CafeStore.total(order.lines), 0))],
    ];
    $('stats').innerHTML = stats.map(([label, glyph, value]) => `<article class="stat">
      <p class="stat-label">${t(label)}</p>${icon(glyph)}<strong class="stat-value">${value}</strong></article>`).join('');
    const tables = [...new Set([...baseTables, ...orders.map(order => order.table)])];
    const previousTable = document.activeElement?.dataset.table;
    $('table-grid').innerHTML = tables.map(number => {
      const tickets = orders.filter(order => order.table === number);
      const isActive = tickets.some(order => order.status !== 'served');
      return `<article class="table-card" ${number === 7 ? 'data-featured' : ''} ${number === selectedTable ? 'data-selected' : ''}>
        <button type="button" class="table-select" data-table="${number}" aria-controls="order-details" aria-pressed="${selectedTable === number}">
          <strong>${Cafe.tableLabel(number)}</strong>${isActive ? '<span class="status-dot" aria-hidden="true"></span>' : ''}
        </button>
        <div class="table-card-actions"><span class="pill">${tickets.length ? t('orderCount', tickets.length) : t('noOrders')}</span>
        ${baseTables.includes(number) ? `<button type="button" class="icon-button" data-qr="${number}" aria-label="${html(t('qrCode', number))}" title="${html(t('previewQr'))}">${icon('qr')}</button>` : ''}</div>
      </article>`;
    }).join('');
    const current = orders.filter(order => order.table === selectedTable);
    $('order-details').innerHTML = `
      <div class="order-details-head">
        <h3>${Cafe.tableLabel(selectedTable)}</h3>
        <div class="order-detail-actions">
          ${baseTables.includes(selectedTable) ? `<button type="button" class="button button-outline" data-qr="${selectedTable}">${icon('qr')}${t('previewQr')}</button>` : ''}
          <button type="button" class="button button-outline" data-copy-table="${selectedTable}">${icon('copy')}${t('copyLink')}</button>
        </div>
      </div>
      ${current.length ? `<div class="order-items">${current.map(orderCard).join('')}</div>` : `<p class="dim">${t('noTableOrders')}</p>`}`;
    if (previousTable !== undefined) $('table-grid').querySelector(`[data-table="${previousTable}"]`)?.focus();
    if (orderIdFocus) {
      const card = [...$('order-details').querySelectorAll('[data-ticket]')].find(card => card.dataset.ticket === orderIdFocus);
      (card?.querySelector('[data-order]') ?? card)?.focus();
      orderIdFocus = '';
    }
  }
  function orderCard(order) {
    const lines = order.lines.map(line => {
      const labels = line.diets.filter(code => code !== 'veg').map(code => t(code));
      if (line.allergens.length) labels.push(`${t('contains')} ${line.allergens.map(code => t(code)).join(', ')}`);
      return `<li>${line.quantity} × ${html(CafeStore.productName(line))}
        ${labels.length ? `<small class="order-alert">${html(labels.join(' · '))}</small>` : ''}</li>`;
    });
    const note = order.note ? `<p class="order-alert">${t('notes')} · ${html(order.lang === Cafe.lang ? order.note : t('noteOtherLanguage'))}</p>` : '';
    const displayId = order.sample ? '0' + order.id.split('-').at(-1) : order.id.slice(0, 6).toUpperCase();
    return `<article class="order-card" tabindex="-1" data-ticket="${html(order.id)}">
      <header><div><strong>${t('ticket', '#' + displayId)}</strong><p class="dim">${t(order.channel === 'qr' ? 'qrChannel' : 'waChannel')} · ${localizedDate(order.time, { hour: 'numeric', minute: '2-digit' })}</p></div>${tableStatus(order)}</header>
      <ul>${lines.join('')}</ul>${note}
      <footer><strong>${Cafe.money(CafeStore.total(order.lines))}</strong>
        ${order.status === 'served' ? '' : `<button class="button" type="button" data-order="${html(order.id)}">${t(order.status === 'pending' ? 'startPrep' : 'markServed')}</button>`}
      </footer></article>`;
  }

  const categoryOptions = () => Object.entries(cafeCategories).map(([id, copy]) => new Option(copy[Cafe.lang], id));
  function options(select, items, first) {
    const value = select.value;
    select.replaceChildren(new Option(t(first), 'all'), ...items);
    select.value = value || 'all';
  }
  function renderCatalog(data = CafeStore.catalog()) {
    const chosenCategory = $('catalog-category').value;
    const allergen = $('catalog-allergen').value;
    const search = $('catalog-search').value;
    const items = data.menu.filter(item =>
      (chosenCategory === 'all' || item.category === chosenCategory) &&
      (allergen === 'all' || !item.allergens.includes(allergen)) &&
      Cafe.matches(item[Cafe.lang].join(' '), search)
    );
    $('catalog-list').innerHTML = `<p class="catalog-summary dim">${t('productCount', items.length)}</p>${items.map(item => {
      const name = Cafe.localName(item);
      const src = CafeStore.photo(item, '../', 400);
      const allergens = item.allergens.map(code => t(code)).join(', ');
      return `<article class="catalog-row" data-item="${html(item.id)}">
        <div class="catalog-product"><span class="catalog-photo">${src ? `<img src="${html(src)}" width="50" height="49" loading="lazy" alt="">` : icon('menu')}</span>
          <div><strong>${html(name)}</strong><small>${html(cafeCategories[item.category][Cafe.lang])} · ${html(allergens || t('noAllergens'))}</small></div>
        </div>
        <label class="field"><span>${t('price')}</span><input inputmode="decimal" maxlength="7" data-price="${html(item.id)}" value="${(item.cents / 100).toFixed(2)}" aria-label="${html(t('price') + ' · ' + name)}"></label>
        <label class="pill avail ${item.off ? 'off' : ''}"><input type="checkbox" role="switch" data-toggle="${html(item.id)}" aria-label="${html(t('availabilityOf', name))}" ${item.off ? '' : 'checked'}> <span>${t(item.off ? 'soldOut' : 'available')}</span></label>
        <button class="button button-outline" type="button" data-edit="${html(item.id)}">${t('edit')}</button></article>`;
    }).join('')}`;
  }
  function renderQr() {
    $('print-qr').href = Cafe.policyUrl('../', 'qr.html');
    $('qr-grid').innerHTML = baseTables.map(number => `<article class="qr-card">
      <h3>${Cafe.tableLabel(number)}</h3><button class="button button-outline" type="button" data-qr="${number}">${icon('qr')}${t('previewQr')}</button>
      <button class="button button-sage" type="button" data-copy-table="${number}">${icon('copy')}${t('copyLink')}</button></article>`).join('');
  }
  function renderQrDialog() {
    qrDialog.innerHTML = `<div class="dialog-head"><h2 id="qr-dialog-title">${t('qrCode', qrTable)}</h2>${close()}</div>
      <div class="qr-dialog-body"><img src="${qrSource(qrTable)}" width="175" height="175" alt="${html(t('qrCode', qrTable))}">
      <p class="dim">${t('qrCaption')}</p>
      <label class="field"><span>${t('link')}</span><input id="qr-link" readonly value="${canonical(qrTable)}"></label>
      <div class="qr-dialog-actions">
        <button type="button" class="button" data-copy-table="${qrTable}">${icon('copy')}${t('copyLink')}</button>
        <a class="button button-outline" href="${tableLink(qrTable)}" target="_blank" rel="noopener">${t('previewLink')}${icon('external')}</a>
        <a class="button button-outline" href="${qrSource(qrTable)}" download>${t('downloadQr')}</a>
      </div></div>`;
    Cafe.render(qrDialog);
  }
  function showQr(number) {
    qrTable = number;
    renderQrDialog();
    if (!qrDialog.open) qrDialog.showModal();
  }
  async function copyLink(number) {
    try { await navigator.clipboard.writeText(canonical(number)); message('copied'); }
    catch {
      if (baseTables.includes(number)) { showQr(number); $('qr-link').select(); }
      else window.prompt(t('link'), canonical(number));
      message('copyError');
    }
  }

  const checks = (name, codes, values) => codes.map(code =>
    `<label><input type="checkbox" name="${name}" value="${code}" ${values.includes(code) ? 'checked' : ''}> ${t(code)}</label>`).join('');
  function collectDraft() {
    const form = $('edit-form');
    if (!form) return;
    const data = new FormData(form);
    draft[editingLocale] = [CafeStore.clean(data.get('name')), CafeStore.clean(data.get('description'))];
    draft.category = data.get('category');
    draft.priceInput = data.get('price');
    draft.diets = data.getAll('diet');
    if (draft.diets.includes('vegan') && !draft.diets.includes('veg')) draft.diets.unshift('veg');
    draft.allergens = data.getAll('allergen');
  }
  function renderEditor() {
    editingLocale = Cafe.lang;
    const [name, description] = draft[editingLocale];
    editDialog.innerHTML = `<div class="dialog-head"><h2 id="edit-title">${draft.id ? t('editProduct') : t('newProduct').replace(/^\+ /, '')}</h2>${close()}</div>
      <form class="edit-form" id="edit-form" novalidate>
        <fieldset class="editor-translation"><legend>${t('editContent')}</legend>${Cafe.language()}
          <label class="field"><span>${t('name')}</span><input name="name" maxlength="65" required value="${html(name)}"></label>
          <label class="field"><span>${t('description')}</span><textarea name="description" maxlength="160" rows="2" required>${html(description)}</textarea></label>
        </fieldset>
        <div class="editor-columns"><label class="field"><span>${t('category')}</span><select name="category" id="edit-category"></select></label>
          <label class="field"><span>${t('price')} · USD</span><input name="price" maxlength="7" inputmode="decimal" required value="${html(draft.priceInput)}"></label></div>
        <fieldset class="editor-sets"><legend>${t('dietary')}</legend>${checks('diet', Cafe.diets, draft.diets)}</fieldset>
        <fieldset class="editor-sets"><legend>${t('allergens')}</legend>${checks('allergen', Cafe.allergens, draft.allergens)}</fieldset>
        <label class="field"><span>${t('photo')}</span><input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>
        <p id="editor-feedback" role="status" hidden></p>
        <div class="editor-actions"><button type="submit" class="button">${t('save')}</button>
          ${draft.id ? `<button type="button" class="button button-outline" data-remove>${t('remove')}</button>` : ''}</div>
      </form>`;
    const select = $('edit-category');
    select.replaceChildren(...categoryOptions());
    select.value = draft.category;
    Cafe.render(editDialog);
  }
  function openEditor(id) {
    const item = CafeStore.catalog().menu.find(item => item.id === id);
    draft = item ? { ...structuredClone(item), priceInput: (item.cents / 100).toFixed(2) }
      : { category: 'breakfast', priceInput: '', allergens: [], diets: [], es: ['', ''], en: ['', ''] };
    renderEditor();
    editDialog.showModal();
  }
  const cents = value => /^\d{1,3}(?:[.,]\d{1,2})?$/.test(value.trim()) ? Math.round(Number(value.replace(',', '.')) * 100) : NaN;
  function editorFeedback(key) {
    $('editor-feedback').hidden = false;
    $('editor-feedback').textContent = t(key);
  }
  async function readPhoto(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 8e6) throw new Error('Invalid image');
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const shorter = Math.min(bitmap.width, bitmap.height);
    canvas.width = canvas.height = 640;
    canvas.getContext('2d').drawImage(bitmap, (bitmap.width - shorter) / 2, (bitmap.height - shorter) / 2, shorter, shorter, 0, 0, 640, 640);
    bitmap.close();
    return canvas.toDataURL('image/jpeg', .82);
  }

  function renderSettings() {
    const data = CafeStore.catalog();
    const lang = Cafe.lang;
    const current = settingsDraft[lang] ?? { hours: data.hours[lang], note: data.note[lang] };
    $('settings-form').innerHTML = `
      <p class="eyebrow">${t('hours')}</p>
      ${current.hours.map(([day, time], index) => `<div class="editor-columns">
        <label class="field"><span>${t(index === 0 ? 'weekdays' : 'weekends')}</span><input name="day" maxlength="30" required value="${html(day)}"></label>
        <label class="field"><span>${t('hours')}</span><input name="time" maxlength="35" required value="${html(time)}"></label>
      </div>`).join('')}
      <label class="field"><span>${t('notice')}</span><input name="notice" maxlength="160" value="${html(current.note)}"></label>
      <div class="editor-actions"><button class="button" type="submit">${t('save')}</button><button class="button button-outline" type="button" id="reset-catalog">${t('original')}</button></div>`;
  }
  function renderSection() {
    for (const [id] of Object.entries(sections)) {
      $(id).hidden = id !== section;
      const link = $('sidebar').querySelector(`[data-section="${id}"]`);
      if (id === section) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    $('current-section').textContent = t(sections[section][0]);
  }
  function localize() {
    Cafe.render();
    $('panel-privacy').href = Cafe.policyUrl('../', 'privacy.html', 'privacidad.html');
    $('service-date').textContent = localizedDate(Date.now(), { dateStyle: 'full' });
    options($('catalog-category'), categoryOptions(), 'categories');
    options($('catalog-allergen'), Cafe.allergens.map(code => new Option(t(code), code)), 'all');
    renderSection();
    renderOrders();
    renderCatalog();
    renderQr();
    renderSettings();
    if (qrDialog.open) renderQrDialog();
    if (editDialog.open) {
      collectDraft();
      renderEditor();
      editDialog.querySelector(`[data-lang="${Cafe.lang}"]`).focus();
    }
    if (!$('toast').hidden) $('toast').textContent = t($('toast').dataset.copyKey);
  }

  window.addEventListener('hashchange', () => { section = focusedSection(); renderSection(); });
  document.addEventListener('cafe:language', localize);
  for (const id of ['catalog-search', 'catalog-category', 'catalog-allergen']) $(id).addEventListener('input', () => renderCatalog());
  $('orders-qr').addEventListener('click', () => showQr(baseTables.includes(selectedTable) ? selectedTable : 7));
  $('new-product').addEventListener('click', () => openEditor());
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-dismiss')) button.closest('dialog').close();
    if (button.dataset.table !== undefined) { selectedTable = Number(button.dataset.table); renderOrders(); }
    if (button.dataset.qr !== undefined) showQr(Number(button.dataset.qr));
    if (button.dataset.copyTable !== undefined) copyLink(Number(button.dataset.copyTable));
    if (button.dataset.edit) openEditor(button.dataset.edit);
    if (button.dataset.order) {
      const order = CafeStore.orders({ sample: true, today: true }).find(order => order.id === button.dataset.order);
      if (!order) return;
      try {
        CafeStore.advanceOrder(order);
        orderIdFocus = order.id;
        renderOrders();
        message('readyFeedback');
      } catch { message('changeError'); }
    }
    if (button.hasAttribute('data-remove') && window.confirm(t('confirmRemove', Cafe.localName(draft)))) {
      if (save(data => { data.menu = data.menu.filter(item => item.id !== draft.id); })) { editDialog.close(); renderCatalog(); }
    }
    if (button.id === 'reset-catalog' && window.confirm(t('confirmReset'))) {
      try {
        CafeStore.resetCatalog();
        delete settingsDraft.es;
        delete settingsDraft.en;
        renderSettings();
        renderCatalog();
        message('saved');
      } catch { message('changeError'); }
    }
  });
  $('catalog-list').addEventListener('change', ({ target }) => {
    const data = CafeStore.catalog();
    const item = data.menu.find(item => item.id === (target.dataset.price ?? target.dataset.toggle));
    if (!item) return;
    if (target.dataset.price) {
      const value = cents(target.value);
      if (!(value > 0 && value < 100000)) {
        target.value = (item.cents / 100).toFixed(2);
        message('invalidPrice');
        return;
      }
      if (save(data => { data.menu.find(entry => entry.id === item.id).cents = value; })) {
        target.value = (value / 100).toFixed(2);
        message('saved');
      }
    } else {
      const off = !target.checked;
      if (save(data => { data.menu.find(entry => entry.id === item.id).off = off; })) {
        target.parentElement.classList.toggle('off', off);
        target.nextElementSibling.textContent = t(off ? 'soldOut' : 'available');
        message('saved');
      } else target.checked = !off;
    }
  });
  editDialog.addEventListener('change', async ({ target }) => {
    if (target.name !== 'photo' || !target.files.length) return;
    const originalDraft = draft;
    try {
      const photo = await readPhoto(target.files[0]);
      if (editDialog.open && draft === originalDraft) { draft.photo = photo; editorFeedback('photoReady'); }
    } catch { if (editDialog.open && draft === originalDraft) editorFeedback('photoError'); }
  });
  editDialog.addEventListener('submit', event => {
    event.preventDefault();
    collectDraft();
    const value = cents(draft.priceInput);
    if (!(value > 0 && value < 100000)) { editorFeedback('invalidPrice'); return; }
    if ([draft.es, draft.en].some(values => values.some(value => !value))) { editorFeedback('requireTranslations'); return; }
    const { priceInput, ...completed } = draft;
    completed.cents = value;
    if (save(data => {
      if (draft.id) {
        const index = data.menu.findIndex(item => item.id === draft.id);
        if (index < 0) throw new Error('Item removed');
        data.menu[index] = { ...data.menu[index], ...completed };
      } else {
        completed.id = crypto.randomUUID?.() ?? Date.now().toString(36);
        data.menu.push(completed);
      }
    })) { editDialog.close(); renderCatalog(); message('saved'); }
    else editorFeedback('changeError');
  });
  function collectSettings(form) {
    const values = new FormData(form);
    const times = values.getAll('time');
    return { hours: values.getAll('day').map((day, index) => [CafeStore.clean(day), CafeStore.clean(times[index])]), note: CafeStore.clean(values.get('notice')) };
  }
  $('settings-form').addEventListener('input', ({ currentTarget }) => { settingsDraft[Cafe.lang] = collectSettings(currentTarget); });
  $('settings-form').addEventListener('submit', event => {
    event.preventDefault();
    const changes = collectSettings(event.currentTarget);
    if (changes.hours.some(row => row.some(value => !value))) { message('hoursRequired'); return; }
    if (save(data => { data.hours[Cafe.lang] = changes.hours; data.note[Cafe.lang] = changes.note; })) {
      delete settingsDraft[Cafe.lang];
      message('saved');
    }
  });
  CafeStore.watch('orders', renderOrders);
  CafeStore.watch('catalog', () => { renderCatalog(); renderSettings(); });
  localize();
})();
