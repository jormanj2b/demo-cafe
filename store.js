'use strict';

const CafeStore = (() => {
  const key = 'almond-tree-catalog-v1';
  const orderPrefix = 'almond-tree-order:';
  const demoPrefix = 'demo-';
  const resetMarker = 'almond-tree-catalog-reset';
  const defaultHours = {
    es: [['Lun–Vie', '8:00 AM – 4:00 PM'], ['Sáb–Dom', '9:00 AM – 3:00 PM']],
    en: [['Mon–Fri', '8:00 AM – 4:00 PM'], ['Sat–Sun', '9:00 AM – 3:00 PM']],
  };
  const defaults = () => ({
    menu: cafeMenu.map(({ price, ...item }) => ({ ...structuredClone(item), cents: Math.round(price * 100) })),
    hours: structuredClone(defaultHours),
    note: { es: '', en: '' },
  });
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  };
  const write = (name, value) => localStorage.setItem(name, JSON.stringify(value));
  const legacyKeys = { es: 'almendro-demo-v2', en: 'almendro-demo-en-v1' };
  const legacyHours = {
    es: [['Lun–Vie', '8:00–16:00'], ['Sáb–Dom', '9:00–15:00']],
    en: [['Mon–Fri', '8 AM–4 PM'], ['Sat–Sun', '9 AM–3 PM']],
  };
  const legacyCategoryNames = {
    es: ['Cafés', 'Desayunos', 'Brunch', 'Bocadillos', 'Dulces', 'Zumos'],
    en: ['Coffee', 'Breakfast', 'Brunch', 'Sandwiches', 'Sweets', 'Juices'],
  };
  function migrate() {
    const data = defaults();
    if (read(resetMarker)) return data;
    const saved = Object.entries(legacyKeys).map(([lang, name]) => [lang, read(name)])
      .filter(([, source]) => Array.isArray(source?.menu))
      .sort(([, a], [, b]) => (a.t || 0) - (b.t || 0));
    for (const [lang, source] of saved) {
      const oldDefaults = new Map(cafeLegacyDefaults[lang].map(row => [row[0], row]));
      const included = new Set();
      for (const group of source.menu) {
        const category = Object.keys(cafeCategories)[legacyCategoryNames[lang].indexOf(group.cat)];
        for (const old of group.items ?? []) {
          included.add(old.id);
          const baseline = oldDefaults.get(old.id);
          let item = data.menu.find(item => item.id === old.id);
          if (!item) {
            item = { id: old.id, category: category || 'brunch', cents: 0, es: ['', ''], en: ['', ''], allergens: [], diets: [] };
            data.menu.push(item);
          }
          if (!baseline || old.n !== baseline[2]) item[lang][0] = old.n ?? '';
          if (!baseline || old.t !== baseline[3]) item[lang][1] = old.t ?? '';
          if ((!baseline || old.p !== baseline[1]) && Number.isFinite(old.p)) item.cents = Math.round(old.p * 100);
          if (old.off) item.off = true;
          if (old.photo) item.photo = old.photo;
          if ((!baseline || old.img !== baseline[4]) && old.img) item.image = old.img;
          if (!baseline) {
            item.allergens = (old.a || []).filter(code => Cafe.allergens.includes(code));
            item.diets = (old.d || []).filter(code => Cafe.diets.includes(code));
          }
        }
      }
      data.menu = data.menu.filter(item => !oldDefaults.has(item.id) || included.has(item.id));
      data.note[lang] = source.note || '';
      if (Array.isArray(source.hours)) {
        data.hours[lang] = source.hours.map(({ d, h }, index) => [
          d === legacyHours[lang][index]?.[0] ? defaultHours[lang][index][0] : d,
          h === legacyHours[lang][index]?.[1] ? defaultHours[lang][index][1] : h,
        ]);
      }
    }
    return data;
  }
  const catalog = () => read(key) ?? migrate();
  function updateCatalog(change) {
    const data = catalog();
    change(data);
    write(key, data);
  }
  function resetCatalog() {
    write(resetMarker, true);
    write(key, defaults());
  }
  function photo(item, root = './', size = 800) {
    if (/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(item.photo ?? '')) return item.photo;
    return /^[a-z0-9-]+$/.test(item.image ?? '') ? `${root}img/${item.image}-${size}.webp` : '';
  }
  const serviceDate = time => new Intl.DateTimeFormat('en-CA', { dateStyle: 'short', timeZone: 'America/Chicago' }).format(time);
  function seedOrders() {
    const now = Date.now();
    const day = serviceDate(now);
    return [
      [2, 'preparing', [['fw', 2], ['avo', 1]], 'qr'],
      [4, 'served', [['esp', 2], ['tq', 1]], 'qr'],
      [7, 'pending', [['bowl', 1], ['cro', 2]], 'qr'],
      [7, 'preparing', [['tos', 1], ['fw', 1]], 'whatsapp'],
    ].map(([table, status, items, channel], index) => {
      const id = `${demoPrefix}${day}-${index + 1}`;
      const lines = items.map(([id, quantity]) => {
        const item = cafeMenu.find(item => item.id === id);
        return { id, quantity, cents: Math.round(item.price * 100), es: item.es[0], en: item.en[0], diets: item.diets, allergens: item.allergens };
      });
      const earlier = now - (22 - index * 6) * 60_000;
      const time = serviceDate(earlier) === day ? earlier : now;
      return read(orderPrefix + id) ?? { id, table, status, channel, lines, time, sample: true };
    });
  }
  function orders({ sample = false, today = false } = {}) {
    const records = Object.keys(localStorage)
      .filter(key => key.startsWith(orderPrefix) && !key.startsWith(orderPrefix + demoPrefix))
      .map(key => read(key)).filter(Boolean);
    if (sample) records.push(...seedOrders());
    const day = serviceDate(Date.now());
    return records.filter(order => !today || serviceDate(order.time) === day).sort((a, b) => b.time - a.time);
  }
  function addOrder(order) {
    const id = crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
    write(orderPrefix + id, { ...order, id, status: 'pending', time: Date.now() });
  }
  function advanceOrder(order) {
    const current = read(orderPrefix + order.id) ?? order;
    if (current.status !== order.status || current.status === 'served') return;
    write(orderPrefix + current.id, { ...current, status: current.status === 'pending' ? 'preparing' : 'served' });
  }
  const total = lines => lines.reduce((sum, line) => sum + line.quantity * line.cents, 0);
  const productName = line => line[Cafe.lang] || Cafe.t('archivedProduct');
  const watch = (type, callback) => window.addEventListener('storage', event => {
    if (!event.key || (type === 'orders' ? event.key.startsWith(orderPrefix) : event.key === key || Object.values(legacyKeys).includes(event.key))) callback();
  });
  const clean = value => value.normalize('NFC').replace(/[<>\p{Cc}\p{Cf}]/gu, ' ').replace(/\s+/g, ' ').trim();

  return { catalog, updateCatalog, resetCatalog, photo, orders, addOrder, advanceOrder, total, productName, watch, clean, defaultHours };
})();
