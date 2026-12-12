'use strict';

const Cafe = (() => {
  const key = 'jb_language';
  const es = 0;
  const en = 1;
  const strings = {
    language: ['Idioma', 'Language'],
    storeTitle: ['Carta y pedidos · Almond Tree Café', 'Menu & Orders · Almond Tree Café'],
    storeDescription: ['Café de especialidad, masa madre y desayunos en Austin. Consulta la carta y pide desde tu mesa.', 'Specialty coffee, sourdough, and breakfast in Austin. Browse the menu and order from your table.'],
    panelTitle: ['Panel de gestión · Almond Tree Café', 'Operations Panel · Almond Tree Café'],
    panelDescription: ['Gestiona los pedidos de mesa, la preparación y la carta de Almond Tree Café.', 'Manage table orders, kitchen prep, and the Almond Tree Café menu.'],
    brandSubtitle: ['CAFÉ DE ESPECIALIDAD & BRUNCH · AUSTIN, TX', 'SPECIALTY COFFEE & BRUNCH · AUSTIN, TX'],
    skipMenu: ['Saltar a la carta', 'Skip to the menu'],
    skipPanel: ['Saltar al panel', 'Skip to the dashboard'],
    nav: ['Navegación principal', 'Main navigation'],
    menu: ['Nuestra carta', 'Our Menu'],
    breakfast: ['Desayunos', 'Breakfast'],
    story: ['Historia', 'Our Story'],
    orders: ['Pedidos', 'Orders'],
    bag: ['Bolsa', 'Bag'],
    table: [n => `Mesa ${n}`, n => `Table ${n}`],
    takeout: ['Para llevar', 'Takeout'],
    ordering: [n => `MESA ${n} · ORDENANDO`, n => `TABLE ${n} · ORDERING`],
    heroTitle: ['Un respiro bajo el almendro.', 'A quiet pause under the almond tree.'],
    heroSubtitle: ['Masa madre, café de especialidad y desayunos para quedarse un rato más.', 'Sourdough, specialty coffee, and slow breakfasts worth lingering over.'],
    heroCta: ['Ver carta de hoy', 'View today’s menu'],
    heroAlt: ['Almendro en flor en un patio de piedra iluminado por el sol', 'A flowering almond tree in a sunlit stone courtyard'],
    menuTitle: ['La carta de hoy', 'Today’s Menu'],
    menuEyebrow: ['Menú del día', 'Daily selection'],
    menuSubtitle: ['Nuestra selección de café de especialidad y brunch', 'Our selection of specialty coffee and slow brunch favorites'],
    dietFilter: ['Filtrar por dieta', 'Filter by diet'],
    all: ['Todo', 'All'],
    veg: ['Vegetariano', 'Vegetarian'],
    vegan: ['Vegano', 'Vegan'],
    sg: ['Sin gluten', 'Gluten-Free'],
    plant: ['Vegano · Sin gluten', 'Vegan · Gluten-Free'],
    pastry: ['Repostería', 'Bakery'],
    sourdough: ['Masa madre', 'Sourdough'],
    coffee: ['Café de especialidad', 'Specialty Coffee'],
    filters: ['Filtros', 'Filters'],
    allergenFilter: ['Excluir alérgenos', 'Exclude allergens'],
    allergens: ['Alérgenos', 'Allergens'],
    contains: ['Contiene', 'Contains'],
    allergenNotice: ['Si tienes una alergia, avísanos antes de pedir. Compartimos superficies de preparación.', 'Please tell us about any allergies before ordering. We use shared prep surfaces.'],
    category: ['Categoría', 'Category'],
    categories: ['Todas las categorías', 'All categories'],
    search: ['Buscar en la carta', 'Search the menu'],
    searchPlaceholder: ['Café, tostada, repostería…', 'Coffee, toast, pastries…'],
    emptyMenu: ['No hay platos que coincidan con los filtros.', 'No dishes match your filters.'],
    resetFilters: ['Limpiar filtros', 'Clear filters'],
    add: ['+ Añadir', '+ Add'],
    addOne: [n => `Añadir una unidad de ${n}`, n => `Add one ${n}`],
    removeOne: [n => `Quitar una unidad de ${n}`, n => `Remove one ${n}`],
    fullMenu: ['Ver carta completa', 'View full menu'],
    featuredMenu: ['Ver selección del día', 'View daily selection'],
    storyEyebrow: ['Del huerto a la mesa · Ingredientes locales', 'Farm to table · Local ingredients'],
    storyTitle: ['El sabor de la paciencia y la tierra.', 'The flavor of patience and the land.'],
    storyBody: ['Horneamos pan de masa madre con fermentación lenta de 24 horas, tostamos granos de origen seleccionado y trabajamos con productores locales de Austin para ofrecerte un desayuno honesto y sin prisa.', 'We slow-ferment our sourdough for 24 hours, roast carefully sourced single-origin beans, and work with local Austin growers to serve breakfasts worth taking your time over.'],
    storyCta: ['Conoce nuestra historia', 'Discover our story'],
    storyMore: ['Almond Tree Café nació alrededor de una mesa larga y una cafetera. Queríamos darle a East Austin un lugar donde compartir una tostada, conversar y pedir otra taza. El menú cambia con las cosechas y el café con los productores que vamos conociendo.', 'Almond Tree Café started with a long table and a coffee machine. We wanted East Austin to have a place to share toast, catch up, and order another cup. Our menu changes with the harvest, and our coffee changes as we get to know new growers.'],
    pourAlt: ['Una mano vierte leche sobre un café en una taza de cerámica', 'A barista pours steamed milk into coffee in a ceramic cup'],
    espressoAlt: ['Espresso recién extraído en una taza de cerámica', 'Fresh espresso flowing into a ceramic cup'],
    hours: ['Horario', 'Hours'],
    weekdays: ['Lun–Vie', 'Mon–Fri'],
    weekends: ['Sáb–Dom', 'Sat–Sun'],
    visit: ['Visítanos', 'Visit Us'],
    footerExplore: ['Explora', 'Explore'],
    rights: ['© 2026 Almond Tree Café. Todos los derechos reservados.', '© 2026 Almond Tree Café. All rights reserved.'],
    tagline: ['Hecho con calma en Austin, TX', 'Crafted slowly in Austin, TX'],
    privacy: ['Privacidad', 'Privacy'],
    cookiePrefs: ['Preferencias de cookies', 'Cookie preferences'],
    cookiePolicy: ['Política de cookies', 'Cookie policy'],
    portDemo: ['Negocio ficticio · Demo de JB Studios', 'Fictional café · JB Studios demo'],
    openWA: ['Abrir pedido en WhatsApp', 'Open order in WhatsApp'],
    orderTitle: ['Tu pedido', 'Your Order'],
    emptyBag: ['Tu bolsa está vacía. Añade algo de la carta para empezar.', 'Your bag is empty. Add something from the menu to get started.'],
    close: ['Cerrar', 'Close'],
    where: ['¿Dónde lo tomas?', 'How are you ordering?'],
    dineIn: ['En mesa', 'Dine in'],
    tableNumber: ['Número de mesa', 'Table number'],
    pickupName: ['Nombre para recoger', 'Pickup name'],
    note: ['Nota para cocina (opcional)', 'Kitchen note (optional)'],
    notePlaceholder: ['Leche de avena, sin azúcar…', 'Oat milk, no sugar…'],
    total: ['Total', 'Total'],
    orderOnWhatsApp: ['Enviar por WhatsApp', 'Order on WhatsApp'],
    sendToKitchen: ['Enviar a cocina', 'Send to Kitchen'],
    checkOrder: ['Ver mis pedidos', 'View my orders'],
    historyTitle: ['Historial de pedidos', 'Order History'],
    historyEmpty: ['Todavía no hay pedidos de esta mesa en este navegador.', 'There are no orders for this table in this browser yet.'],
    orderPlaced: ['Pedido recibido en el panel de demostración.', 'Order received in the demo dashboard.'],
    orderDraft: ['Pedido registrado como borrador de WhatsApp.', 'Order recorded as a WhatsApp draft.'],
    orderingDemo: ['Los pedidos de demostración se guardan en este navegador. WhatsApp abre un borrador para que elijas el destinatario.', 'Demo orders are saved in this browser. WhatsApp opens a draft so you can choose a recipient.'],
    whatsappTitle: ['Pedido · Almond Tree Café', 'Order · Almond Tree Café'],
    notes: ['Notas para cocina', 'Kitchen notes'],
    archivedProduct: ['Producto retirado', 'Removed item'],
    noteOtherLanguage: ['La nota está disponible en inglés.', 'The note is available in Spanish.'],
    viewStore: ['Ver carta pública', 'View live menu'],
    panel: ['Panel de gestión', 'Operations Dashboard'],
    operations: ['Operaciones', 'Operations'],
    workspace: ['Espacio de trabajo', 'Workspace'],
    dashboardNav: ['Secciones del panel', 'Dashboard sections'],
    tableOrders: ['Pedidos por mesa', 'Table Orders'],
    catalog: ['Gestión de carta', 'Menu Manager'],
    tablesQr: ['Mesas y QR', 'Tables & QR'],
    settings: ['Configuración', 'Settings'],
    demoLocal: ['Demostración · Datos de este navegador', 'Demo · Data stored in this browser'],
    service: ['Servicio de hoy', 'Today’s Service'],
    activeTables: ['Mesas activas', 'Active Tables'],
    todayOrders: ['Pedidos de hoy', 'Today’s Orders'],
    inKitchen: ['En preparación', 'In Kitchen'],
    revenue: ['Ingresos del día', 'Daily Revenue'],
    tableIntro: ['Revisa los pedidos por mesa y cambia su estado a medida que avanza el servicio.', 'Review orders by table and update their status as service progresses.'],
    catalogIntro: ['Ajusta los precios y la disponibilidad de la carta en ambos idiomas.', 'Manage prices and availability for both languages.'],
    qrIntro: ['Abre o copia el enlace de cada mesa y descarga su código para imprimirlo.', 'Open or copy each table link and download its printable QR code.'],
    previewQr: ['Vista previa del QR', 'Preview QR'],
    generateQr: ['Generar QR de mesa', 'Generate Table QR'],
    qrCode: [n => `Código QR de la mesa ${n}`, n => `QR code for table ${n}`],
    qrCaption: ['Escanea para ver la carta y pedir.', 'Scan to browse the menu and order.'],
    downloadQr: ['Descargar QR', 'Download QR'],
    printQr: ['Imprimir tarjetas', 'Print QR Cards'],
    copyLink: ['Copiar enlace', 'Copy Link'],
    copied: ['Enlace copiado.', 'Link copied.'],
    copyError: ['Selecciona y copia el enlace que aparece aquí.', 'Select and copy the link shown here.'],
    previewLink: ['Abrir carta de la mesa', 'Open Table Menu'],
    link: ['Enlace de la mesa', 'Table link'],
    orderCount: [n => n === 1 ? '1 pedido' : `${n} pedidos`, n => n === 1 ? '1 order' : `${n} orders`],
    noOrders: ['Sin pedidos', 'No Orders'],
    noTableOrders: ['Esta mesa aún no tiene pedidos de hoy.', 'There are no orders for this table today.'],
    ticket: [n => `Pedido ${n}`, n => `Order ${n}`],
    qrChannel: ['Carta QR', 'QR Menu'],
    waChannel: ['Borrador de WhatsApp', 'WhatsApp Draft'],
    pending: ['Pendiente', 'Pending'],
    preparing: ['En cocina', 'In Kitchen'],
    served: ['Servido', 'Served'],
    startPrep: ['Enviar a cocina', 'Start Prep'],
    markServed: ['Marcar listo', 'Mark Ready'],
    readyFeedback: ['Estado del pedido actualizado.', 'Order status updated.'],
    price: ['Precio', 'Price'],
    product: ['Producto', 'Item'],
    productCount: [n => n === 1 ? '1 producto' : `${n} productos`, n => n === 1 ? '1 item' : `${n} items`],
    availability: ['Disponibilidad', 'Availability'],
    available: ['Disponible', 'Available'],
    soldOut: ['Agotado', 'Sold Out'],
    availabilityOf: [n => `Disponibilidad de ${n}`, n => `Availability of ${n}`],
    noAllergens: ['Sin alérgenos declarados', 'No declared allergens'],
    newProduct: ['+ Nuevo producto', '+ New Item'],
    edit: ['Editar', 'Edit'],
    editProduct: ['Editar producto', 'Edit Item'],
    save: ['Guardar cambios', 'Save Changes'],
    saved: ['Cambios guardados.', 'Changes saved.'],
    remove: ['Retirar de la carta', 'Remove from Menu'],
    confirmRemove: [n => `¿Retirar «${n}» de la carta?`, n => `Remove “${n}” from the menu?`],
    requireTranslations: ['Completa el nombre y la descripción en español e inglés.', 'Complete the name and description in Spanish and English.'],
    editContent: ['Editar textos en', 'Edit copy in'],
    name: ['Nombre', 'Name'],
    description: ['Descripción', 'Description'],
    dietary: ['Dietas', 'Dietary Labels'],
    photo: ['Foto del producto', 'Product Photo'],
    photoError: ['Elige una imagen JPG, PNG o WebP de hasta 8 MB.', 'Choose a JPG, PNG, or WebP image up to 8 MB.'],
    photoReady: ['Imagen lista para guardar.', 'Image ready to save.'],
    settingsIntro: ['Configura el horario y el aviso de la carta en cada idioma.', 'Set the opening hours and menu notice for each language.'],
    notice: ['Aviso en la carta', 'Menu Notice'],
    hoursRequired: ['Completa los días y sus horarios.', 'Enter the days and opening hours.'],
    original: ['Restaurar carta de demostración', 'Restore Demo Menu'],
    confirmReset: ['¿Restaurar la carta y el horario de demostración?', 'Restore the demo menu and hours?'],
    changeError: ['No se pudo guardar el cambio en este navegador.', 'This browser could not save the change.'],
    invalidPrice: ['Introduce un precio entre 0,01 y 999,99 USD.', 'Enter a price between $0.01 and $999.99.'],
    invalidTable: ['Indica un número de mesa entre 1 y 20.', 'Enter a table number between 1 and 20.'],
    invalidName: ['Escribe un nombre para recoger el pedido.', 'Enter a name for pickup.'],
    gl: ['Trigo / gluten', 'Wheat / Gluten'],
    cr: ['Crustáceos', 'Crustaceans'],
    hu: ['Huevo', 'Eggs'],
    pe: ['Pescado', 'Fish'],
    ca: ['Cacahuetes', 'Peanuts'],
    so: ['Soja', 'Soy'],
    la: ['Leche', 'Milk'],
    fc: ['Frutos de cáscara', 'Tree Nuts'],
    ap: ['Apio', 'Celery'],
    mo: ['Mostaza', 'Mustard'],
    se: ['Sésamo', 'Sesame'],
    su: ['Sulfitos', 'Sulfites'],
    al: ['Altramuces', 'Lupin'],
    ml: ['Moluscos', 'Mollusks'],
  };
  const icons = {
    branch: '<path d="M11 39c8-9 14-20 20-33M16 33C5 34 4 27 4 24c6-1 10 2 12 9Zm6-10C12 22 11 16 12 11c7 1 11 6 10 12Zm6-10C22 8 25 3 28 1c3 3 3 8 0 12Zm-9 17c5-8 12-9 18-7-3 6-8 8-18 7Zm6-10c4-6 10-8 15-6-3 5-8 8-15 6Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    bag: '<path d="M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    external: '<path d="M6 18 18 6M8 6h10v10"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    filter: '<path d="M3 6h18M3 12h18M3 18h18M8 4v4m8 2v4m-6 2v4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    order: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-3-2-4 2-4-2-3 2V4a1 1 0 0 1 1-1Zm3 5h6m-6 4h6"/>',
    menu: '<path d="M12 6C8 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-5-1-9 1Zm0 0v14"/>',
    qr: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m-7 4h7v-2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    revenue: '<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2"/><path d="M7 12H6m12 0h-1"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    wa: '<path fill="currentColor" stroke="none" d="M17.5 14.3c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.1-.2.3-.7.9-.9 1.1-.1.2-.3.2-.6.1-.3-.2-1.2-.5-2.4-1.5-.8-.8-1.4-1.8-1.6-2-.2-.3 0-.4.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.3-.7.3-1.3.2-1.4l-.3-.1ZM12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/>',
  };

  const readLanguage = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const params = new URLSearchParams(location.search);
  const requested = params.get('lang');
  let lang = (['es', 'en'].includes(requested) ? requested : readLanguage()) === 'en' ? 'en' : 'es';
  const t = (name, ...args) => {
    const value = strings[name][lang === 'en' ? en : es];
    return typeof value === 'function' ? value(...args) : value;
  };
  const icon = name => name === 'branch'
    ? `<svg class="branch" aria-hidden="true" viewBox="0 0 43 41">${icons[name]}</svg>`
    : `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const brand = (href, subtitle) => `<a class="brand" href="${href}">${icon('branch')}<span><strong>ALMOND TREE CAFÉ</strong><small ${subtitle ? `data-copy="${subtitle}"` : 'data-copy="brandSubtitle"'}></small></span></a>`;
  const language = () => '<div class="language" role="group" data-label="language"><button type="button" data-lang="es">ES</button><button type="button" data-lang="en">EN</button></div>';
  const money = cents => new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
  const tableNumber = (value, fallback = 7) => /^(?:0|[1-9]|1[0-9]|20)$/.test(value ?? '') ? Number(value) : fallback;
  const table = tableNumber(params.get('mesa') ?? params.get('table'));
  const tableLabel = number => number ? t('table', number) : t('takeout');
  const allergens = ['gl','cr','hu','pe','ca','so','la','fc','ap','mo','se','su','al','ml'];
  const diets = ['veg','vegan','sg'];
  const localName = item => item?.[lang]?.[0] || t('archivedProduct');
  const matches = (value, query) => {
    const clean = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
    return clean(value).includes(clean(query.trim()));
  };
  const policyUrl = (root, file, spanish = file) => root + (lang === 'en' ? 'en/' + file : spanish);
  function render(root = document) {
    document.documentElement.lang = lang;
    for (const [attr, target] of [['copy', 'textContent'], ['label', 'aria-label'], ['placeholder', 'placeholder'], ['alt', 'alt']]) {
      for (const element of root.querySelectorAll(`[data-${attr}]`)) {
        const value = t(element.dataset[attr]);
        if (attr === 'copy') element.textContent = value;
        else element.setAttribute(target, value);
      }
    }
    for (const button of root.querySelectorAll('[data-lang]')) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    const panel = document.body.hasAttribute('data-panel');
    document.title = t(panel ? 'panelTitle' : 'storeTitle');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(panel ? 'panelDescription' : 'storeDescription'));
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t('storeDescription'));
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'en' ? 'en_US' : 'es_US');
  }
  function setLanguage(next, persist = true) {
    if (!['es', 'en'].includes(next)) return;
    if (persist) {
      try { localStorage.setItem(key, next); } catch { /* The current page can still switch. */ }
    }
    if (next === lang && document.documentElement.lang === next) return;
    lang = next;
    if (persist && params.has('lang')) {
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
    }
    render();
    document.dispatchEvent(new Event('cafe:language'));
  }
  if (requested === 'es' || requested === 'en') {
    try { localStorage.setItem(key, lang); } catch { /* Optional persistence. */ }
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-lang]');
    if (button) setLanguage(button.dataset.lang);
  });
  window.addEventListener('storage', event => {
    if (event.key === key && event.newValue) setLanguage(event.newValue, false);
  });
  return { get lang() { return lang; }, t, icon, escape, brand, language, money, tableNumber, table, tableLabel, allergens, diets, localName, matches, policyUrl, render };
})();
