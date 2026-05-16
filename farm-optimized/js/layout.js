// ============================================================
// ШАБЛОН ХЕДЕРА И ФУТЕРА
// ============================================================

function getPageName() {
  const path = window.location.pathname;
  if (path.endsWith('catalog.html'))  return 'catalog';
  if (path.endsWith('about.html'))    return 'about';
  if (path.endsWith('contacts.html')) return 'contacts';
  if (path.endsWith('cart.html'))     return 'cart';
  if (path.endsWith('account.html'))  return 'account';
  if (path.endsWith('checkout.html')) return 'checkout';
  return 'index';
}

function renderHeader() {
  const page = getPageName();
  const navItems = [
    { id: 'index',    href: 'index.html',    label: 'Главная' },
    { id: 'catalog',  href: 'catalog.html',  label: 'Каталог' },
    { id: 'about',    href: 'about.html',    label: 'О нас' },
    { id: 'contacts', href: 'contacts.html', label: 'Контакты' },
  ];
  const navHtml = navItems.map(n => `
    <a href="${n.href}" class="nav-link${page === n.id ? ' active' : ''}"
       ${page === n.id ? 'aria-current="page"' : ''}>${n.label}</a>
  `).join('');

  return `
    <header class="header">
      <div class="header-left">
        <a href="index.html" class="logo">
          <img src="img/значек.png" alt="Фермерский магазин" class="logo-img"
               onerror="this.style.display='none'">
          <span class="logo-text">Ферма</span>
        </a>
      </div>
      <nav class="nav-main" aria-label="Основная навигация">
        ${navHtml}
      </nav>
      <div class="header-right">
        <button class="auth-btn" id="loginBtn">Войти</button>
        <button class="user-btn" id="userBtn" style="display:none">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
          <span class="user-name">Кабинет</span>
        </button>
        <button class="cart-btn" id="cartBtn" title="Корзина">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
          </svg>
          <span class="cart-count" id="cartCount">0</span>
        </button>
      </div>
    </header>

    <!-- ========== AUTH MODAL ========== -->
    <div class="modal" id="authModal" role="dialog" aria-modal="true" aria-label="Авторизация">
      <div class="modal-content">

        <!-- Вкладки -->
        <div class="auth-tabs">
          <button class="auth-tab auth-tab-active" id="authLoginTab">Войти</button>
          <button class="auth-tab" id="authRegisterTab">Регистрация</button>
          <button class="close-btn" onclick="closeAuthModal()" aria-label="Закрыть">&times;</button>
        </div>

        <!-- ФОРМА ВХОДА -->
        <form class="auth-form" id="authLoginForm" novalidate>
          <div class="form-group">
            <label for="authEmail">Email</label>
            <input id="authEmail" type="email" name="email" required placeholder="ваш@email.ru" autocomplete="email">
          </div>
          <div class="form-group">
            <label for="authPass">Пароль</label>
            <div class="input-password-wrap">
              <input id="authPass" type="password" name="password" required placeholder="минимум 6 символов" autocomplete="current-password">
              <button type="button" class="toggle-pass" onclick="togglePassword('authPass', this)">👁</button>
            </div>
          </div>
          <button type="submit" class="submit-btn">Войти</button>
          <p class="form-footer">
            Нет аккаунта?
            <a href="#" onclick="showAuthTab('register'); return false;">Зарегистрироваться</a>
          </p>
        </form>

        <!-- ФОРМА РЕГИСТРАЦИИ -->
        <form class="auth-form" id="authRegisterForm" novalidate style="display:none">
          <div class="form-group">
            <label for="regName">Ваше имя</label>
            <input id="regName" type="text" required placeholder="Иван Иванов" autocomplete="name">
          </div>
          <div class="form-group">
            <label for="regEmail">Email</label>
            <input id="regEmail" type="email" required placeholder="ваш@email.ru" autocomplete="email">
          </div>
          <div class="form-group">
            <label for="regPass">Пароль</label>
            <div class="input-password-wrap">
              <input id="regPass" type="password" required placeholder="минимум 6 символов" autocomplete="new-password">
              <button type="button" class="toggle-pass" onclick="togglePassword('regPass', this)">👁</button>
            </div>
          </div>
          <div class="form-group">
            <label for="regConfirm">Повторите пароль</label>
            <div class="input-password-wrap">
              <input id="regConfirm" type="password" required placeholder="повторите пароль" autocomplete="new-password">
              <button type="button" class="toggle-pass" onclick="togglePassword('regConfirm', this)">👁</button>
            </div>
          </div>
          <button type="submit" class="submit-btn">Зарегистрироваться</button>
          <p class="form-footer">
            Уже есть аккаунт?
            <a href="#" onclick="showAuthTab('login'); return false;">Войти</a>
          </p>
        </form>

      </div>
    </div>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem;">
            <img src="img/значек.png" alt="Логотип" style="width:36px;height:36px;object-fit:contain;"
                 onerror="this.style.display='none'">
            <span class="logo-text" style="color:var(--bg);font-size:1.2rem;">Фермерский магазин</span>
          </div>
          <p>Натуральные продукты прямо с фермы до вашего стола. Без химии, с любовью.</p>
        </div>
        <div class="footer-col">
          <h4>Каталог</h4>
          <a href="catalog.html?cat=dairy">Молочная продукция</a>
          <a href="catalog.html?cat=meat">Мясная продукция</a>
          <a href="catalog.html?cat=grains">Крупы</a>
          <a href="catalog.html?cat=fertilizer">Удобрения</a>
        </div>
        <div class="footer-col">
          <h4>Компания</h4>
          <a href="about.html">О нас</a>
          <a href="contacts.html">Контакты</a>
        </div>
        <div class="footer-col">
          <h4>Контакты</h4>
          <a href="tel:+74951234567">+7 (495) 123-45-67</a>
          <a href="mailto:hello@ferma.ru">hello@ferma.ru</a>
          <span style="opacity:0.6;font-size:0.9rem;">Пн–Вс, 8:00–20:00</span>
        </div>
      </div>
      <div class="footer-bottom">© 2025 Фермерский магазин. Все права защищены.</div>
    </footer>
  `;
}

// Показать/скрыть пароль
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

function initPage() {
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  if (headerEl) headerEl.innerHTML = renderHeader();
  if (footerEl) footerEl.innerHTML = renderFooter();
  initHeader();
}

document.addEventListener('DOMContentLoaded', initPage);
