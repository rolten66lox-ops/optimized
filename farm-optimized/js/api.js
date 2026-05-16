// ============================================================
// api.js — HTTP-клиент для связи с бэкендом
// Все запросы к серверу идут через этот файл
// ============================================================

const API_BASE = 'http://localhost:3001/api';

// --- БАЗОВАЯ ФУНКЦИЯ ЗАПРОСА ---
// Используется для всех HTTP-запросов к серверу
async function request(method, path, body = null) {
  const headers = { 'Content-Type': 'application/json' };

  // Добавляем токен авторизации если пользователь вошёл
  const token = localStorage.getItem('farm_token');
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw { status: res.status, message: data.error || 'Ошибка запроса' };
  return data;
}

// Короткие методы для удобства
const api = {
  get:    (path)       => request('GET',    path),
  post:   (path, body) => request('POST',   path, body),
  put:    (path, body) => request('PUT',    path, body),
  patch:  (path, body) => request('PATCH',  path, body),
  delete: (path)       => request('DELETE', path),
};

// ============================================================
// ТОВАРЫ
// ============================================================
const ProductsAPI = {

  // Получить список товаров
  // Параметры: category, sort, min, max, page, limit
  // Пример: ProductsAPI.list({ category: 'dairy', sort: 'price_asc' })
  list(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return api.get(`/products${qs ? '?' + qs : ''}`);
  },

  // Получить один товар по ID
  // Пример: ProductsAPI.get(1)
  get(id) {
    return api.get(`/products/${id}`);
  },

  // Получить список категорий
  // Пример: ProductsAPI.categories()
  categories() {
    return api.get('/products/categories/list');
  },
};

// ============================================================
// ЗАКАЗЫ
// ============================================================
const OrdersAPI = {

  // Создать новый заказ
  // Пример: OrdersAPI.create({ items: [...], customer_name: 'Иван' })
  create(orderData) {
    return api.post('/orders', orderData);
  },

  // Получить мои заказы (личный кабинет)
  // Пример: OrdersAPI.myOrders()
  myOrders() {
    return api.get('/orders/my');
  },

  // Получить один заказ по ID
  // Пример: OrdersAPI.get(5)
  get(id) {
    return api.get(`/orders/${id}`);
  },
};

// ============================================================
// АВТОРИЗАЦИЯ через сервер
// (дополняет Auth из app.js — сохраняет в базу данных)
// ============================================================
const AuthAPI = {

  // Регистрация нового пользователя
  // Пример: AuthAPI.register('user@mail.ru', '123456', 'Иван')
  async register(email, password, name) {
    const data = await api.post('/auth/register', { email, password, name });
    localStorage.setItem('farm_token', data.token);
    localStorage.setItem('farm_user', JSON.stringify(data.user));
    localStorage.setItem('farm_auth', 'true');
    window.dispatchEvent(new CustomEvent('auth:changed'));
    return data.user;
  },

  // Вход в систему
  // Пример: AuthAPI.login('user@mail.ru', '123456')
  async login(email, password) {
    const data = await api.post('/auth/login', { email, password });
    localStorage.setItem('farm_token', data.token);
    localStorage.setItem('farm_user', JSON.stringify(data.user));
    localStorage.setItem('farm_auth', 'true');
    window.dispatchEvent(new CustomEvent('auth:changed'));
    return data.user;
  },

  // Получить профиль текущего пользователя
  // Пример: AuthAPI.me()
  me() {
    return api.get('/auth/me');
  },

  // Обновить профиль
  // Пример: AuthAPI.update({ name: 'Новое имя', phone: '+7999...' })
  update(data) {
    return api.put('/auth/me', data);
  },
};
