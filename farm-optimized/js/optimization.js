// ============================================================
// optimization.js — модуль оптимизации производительности
// Подключается на всех страницах после app.js
// ============================================================

// ── 1. DEBOUNCE ──────────────────────────────────────────────
// Предотвращает слишком частые вызовы функции.
// Например: поиск срабатывает не на каждую букву,
// а только когда пользователь перестал печатать (300мс)
function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ── 2. THROTTLE ──────────────────────────────────────────────
// Ограничивает частоту вызовов функции.
// Например: обработчик скролла срабатывает не чаще раза в 100мс
function throttle(fn, limit = 100) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

// ── 3. КЭШ API-ЗАПРОСОВ ──────────────────────────────────────
// Сохраняет результаты запросов в памяти.
// Повторный запрос тех же данных — без обращения к серверу.
const ApiCache = {
  _store: {},
  _ttl: 5 * 60 * 1000, // время жизни кэша — 5 минут

  // Получить данные из кэша
  get(key) {
    const entry = this._store[key];
    if (!entry) return null;
    // Проверяем не устарел ли кэш
    if (Date.now() - entry.time > this._ttl) {
      delete this._store[key];
      return null;
    }
    return entry.data;
  },

  // Сохранить данные в кэш
  set(key, data) {
    this._store[key] = { data, time: Date.now() };
  },

  // Очистить весь кэш
  clear() {
    this._store = {};
  },

  // Выполнить запрос с кэшированием
  async fetch(key, fetchFn) {
    const cached = this.get(key);
    if (cached) {
      console.log(`[Cache HIT] ${key}`);
      return cached;
    }
    console.log(`[Cache MISS] ${key} — загружаем с сервера`);
    const data = await fetchFn();
    this.set(key, data);
    return data;
  }
};

// ── 4. SKELETON-ЗАГРУЗКА ─────────────────────────────────────
// Показывает заглушки-карточки пока грузятся реальные данные.
// Пользователь видит структуру страницы сразу, без пустого экрана.
function showSkeletons(containerId, count = 4) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const skeleton = `
    <div class="skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-price"></div>
        <div class="skeleton skeleton-btn"></div>
      </div>
    </div>
  `;
  container.innerHTML = skeleton.repeat(count);
}

function hideSkeletons(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  // Удаляем skeleton-карточки перед вставкой реальных
  container.querySelectorAll('.skeleton-card').forEach(el => el.remove());
}

// ── 5. LAZY LOADING ИЗОБРАЖЕНИЙ ──────────────────────────────
// IntersectionObserver загружает картинки только когда они
// появляются в области видимости экрана пользователя.
// Экономит трафик и ускоряет первую загрузку страницы.
function initLazyImages() {
  // Проверяем поддержку браузером
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        // Загружаем реальное изображение из data-src
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img); // больше не следим за этой картинкой
      }
    });
  }, {
    rootMargin: '100px', // начинаем загрузку за 100px до появления
    threshold: 0.1
  });

  // Находим все картинки с атрибутом data-src
  document.querySelectorAll('img[data-src]').forEach(img => {
    observer.observe(img);
  });
}

// ── 6. ОПТИМИЗАЦИЯ ПОИСКА В КАТАЛОГЕ ────────────────────────
// Поиск с debounce — не запрашивает данные на каждую букву
const debouncedSearch = debounce(function(query, renderFn) {
  renderFn(query);
}, 300);

// ── 7. ОПТИМИЗАЦИЯ СКРОЛЛА ───────────────────────────────────
// Throttle на обработчик скролла — не перегружает браузер
const optimizedScroll = throttle(function(callback) {
  callback();
}, 100);

// ── 8. ПРЕДЗАГРУЗКА СЛЕДУЮЩЕЙ СТРАНИЦЫ ──────────────────────
// Когда пользователь наводит мышь на ссылку — браузер
// начинает загружать страницу заранее (prefetch)
function initLinkPrefetch() {
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('mouseenter', () => {
      const href = link.getAttribute('href');
      // Проверяем что prefetch ещё не добавлен
      if (!document.querySelector(`link[rel="prefetch"][href="${href}"]`)) {
        const prefetch = document.createElement('link');
        prefetch.rel = 'prefetch';
        prefetch.href = href;
        document.head.appendChild(prefetch);
      }
    }, { once: true }); // срабатывает только один раз на каждую ссылку
  });
}

// ── 9. ОПТИМИЗАЦИЯ РЕНДЕРИНГА СПИСКОВ ───────────────────────
// Вставляет большой список DOM-элементов за один раз
// через DocumentFragment — это быстрее чем вставлять по одному
function renderList(container, items, renderFn) {
  const fragment = document.createDocumentFragment();
  const temp = document.createElement('div');
  temp.innerHTML = items.map(renderFn).join('');
  Array.from(temp.children).forEach(child => fragment.appendChild(child));
  container.innerHTML = '';
  container.appendChild(fragment);
}

// ── 10. ИНИЦИАЛИЗАЦИЯ ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLazyImages();
  initLinkPrefetch();
  console.log('✅ Оптимизации подключены');
});
