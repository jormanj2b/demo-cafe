'use strict';

const canonical = new URL(document.currentScript.dataset.route, location.href);
canonical.search = location.search;
canonical.searchParams.set('lang', 'en');
canonical.hash = location.hash;
location.replace(canonical);
