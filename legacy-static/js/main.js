/* Manavgat Butik — main.js V2 */

// SHOPIER: Magaza acilinca '#' yerine gercek URL yazilacak, ornek:
// const SHOPIER_URL = 'https://www.shopier.com/manavgatbutik';
const SHOPIER_URL = '#';

document.addEventListener('DOMContentLoaded', function() {
  initShopierLinks();
  initIcons();
  initHeader();
  initMobileNav();
  initLangDropdown();
  initTiles();
  initFilter();
  initReveal();
  initImageFallbacks();
});

function initShopierLinks() {
  document.querySelectorAll('[data-shopier]').forEach(function(a) {
    a.href = SHOPIER_URL;
    if (SHOPIER_URL !== '#') {
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.addEventListener('click', function(e) { e.preventDefault(); });
    }
  });
}

function initIcons() {
  if (window.lucide) {
    lucide.createIcons({ attrs: { 'stroke-width': 1.5 } });
  }
}

function initHeader() {
  var header = document.getElementById('site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.remove('border-transparent');
      header.classList.add('border-sand/60');
    } else {
      header.classList.remove('border-sand/60');
      header.classList.add('border-transparent');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  var toggle  = document.getElementById('mobile-toggle');
  var panel   = document.getElementById('mobile-panel');
  var iconMenu = document.getElementById('icon-menu');
  var iconX    = document.getElementById('icon-x');
  if (!toggle || !panel) return;

  function openPanel() {
    panel.classList.remove('hidden');
    toggle.setAttribute('aria-expanded', 'true');
    if (iconMenu) iconMenu.classList.add('hidden');
    if (iconX)    iconX.classList.remove('hidden');
  }

  function closePanel() {
    panel.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    if (iconMenu) iconMenu.classList.remove('hidden');
    if (iconX)    iconX.classList.add('hidden');
  }

  toggle.addEventListener('click', function() {
    toggle.getAttribute('aria-expanded') === 'true' ? closePanel() : openPanel();
  });

  panel.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', closePanel);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closePanel();
  });
}

function initLangDropdown() {
  var btn   = document.getElementById('lang-btn');
  var panel = document.getElementById('lang-panel');
  if (!btn || !panel) return;

  var chevron = btn.querySelector('[data-lucide="chevron-down"]');

  function openDropdown() {
    panel.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
    if (chevron) chevron.style.transform = 'rotate(180deg)';
  }

  function closeDropdown() {
    panel.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.style.transform = '';
  }

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    btn.getAttribute('aria-expanded') === 'true' ? closeDropdown() : openDropdown();
  });

  panel.querySelectorAll('[data-lang]').forEach(function(langBtn) {
    langBtn.addEventListener('click', function() {
      setLanguage(langBtn.dataset.lang);
      closeDropdown();
    });
  });

  document.addEventListener('click', closeDropdown);
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeDropdown();
  });
}

function initTiles() {
  var tiles = document.querySelectorAll('[data-tile]');
  if (!tiles.length) return;

  tiles.forEach(function(tile) {
    tile.addEventListener('click', function(e) {
      e.preventDefault();
      var filter = tile.dataset.tile;

      // Activate matching filter button
      var filterBtn = document.querySelector('[data-filter="' + filter + '"]');
      if (filterBtn) filterBtn.click();

      // Scroll to collection section
      var section = document.getElementById('koleksiyon');
      if (section) {
        var behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        section.scrollIntoView({ behavior: behavior });
      }
    });
  });
}

function initFilter() {
  var grid = document.getElementById('product-grid');
  var bar  = document.getElementById('filter-bar');
  if (!grid || !bar) return;

  var cards = Array.from(grid.querySelectorAll('.product-card'));

  function setActiveBtn(filter) {
    bar.querySelectorAll('.filter-btn').forEach(function(btn) {
      var isActive = btn.dataset.filter === filter;
      btn.classList.toggle('border-ink', isActive);
      btn.classList.toggle('text-ink', isActive);
      btn.classList.toggle('border-transparent', !isActive);
      btn.classList.toggle('text-charcoal/45', !isActive);
    });
  }

  function applyFilter(filter) {
    setActiveBtn(filter);
    var visible = 0;
    cards.forEach(function(card) {
      var matches = filter === 'all' || card.dataset.category === filter;
      if (matches) {
        card.classList.remove('is-hidden');
        card.classList.remove('card-enter');
        void card.offsetWidth;
        card.style.animationDelay = (visible * 50) + 'ms';
        card.classList.add('card-enter');
        visible++;
      } else {
        card.classList.add('is-hidden');
        card.classList.remove('card-enter');
      }
    });
  }

  bar.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      applyFilter(btn.dataset.filter);
    });
  });

  setActiveBtn('all');
}

function initReveal() {
  var elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  var gridCards = Array.from(document.querySelectorAll('#product-grid .product-card'));
  gridCards.forEach(function(card, i) {
    card.style.transitionDelay = (i % 3 * 60) + 'ms';
  });

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(function(el) { observer.observe(el); });
}

// Fallback: if local images are missing, fall back to placehold.co
function initImageFallbacks() {
  var fallbacks = {
    'hero.jpg':           'https://placehold.co/2000x1330/26231F/9C8E78?text=Hero&font=playfair-display',
    'tile-dress.jpg':     'https://placehold.co/1000x1250/ECE8DF/9C8E78?text=Elbise&font=playfair-display',
    'tile-accessory.jpg': 'https://placehold.co/1000x1250/26231F/ECE8DF?text=Aksesuar&font=playfair-display',
    'tile-summer.jpg':    'https://placehold.co/1000x1250/ECE8DF/9C8E78?text=Yazlik&font=playfair-display',
    'p1.jpg':             'https://placehold.co/1000x1333/ECE8DF/9C8E78?text=No.+01&font=playfair-display',
    'p2.jpg':             'https://placehold.co/1000x1333/D8D2C4/A67C52?text=No.+02&font=playfair-display',
    'p3.jpg':             'https://placehold.co/1000x1333/ECE8DF/9C8E78?text=No.+03&font=playfair-display',
    'p4.jpg':             'https://placehold.co/1000x1333/D8D2C4/A67C52?text=No.+04&font=playfair-display',
    'p5.jpg':             'https://placehold.co/1000x1333/ECE8DF/9C8E78?text=No.+05&font=playfair-display',
    'p6.jpg':             'https://placehold.co/1000x1333/D8D2C4/A67C52?text=No.+06&font=playfair-display',
    'p7.jpg':             'https://placehold.co/1000x1333/ECE8DF/9C8E78?text=No.+07&font=playfair-display',
    'editorial.jpg':      'https://placehold.co/1200x1500/26231F/ECE8DF?text=Editorial&font=playfair-display',
    'about.jpg':          'https://placehold.co/2000x1000/26231F/ECE8DF?text=About&font=playfair-display',
  };

  document.querySelectorAll('img[src*="assets/img/"]').forEach(function(img) {
    var filename = img.src.split('/').pop();
    if (fallbacks[filename]) {
      img.addEventListener('error', function() {
        if (img.src !== fallbacks[filename]) {
          img.src = fallbacks[filename];
        }
      }, { once: true });
    }
  });
}
