
const products = [
  // --- WOMEN ---
  { id: 1,  name: 'Літня сукня Floral',       brand: 'La Femme',       category: 'women', price: 1290, oldPrice: 1890, img: 'product-01.jpg',size: 'S/M/L',           badge: 'sale' },
  { id: 2,  name: 'Шовкова блуза',             brand: 'La Femme',       category: 'women', price:  890, oldPrice: null, img: 'product-02.jpg',size: 'XS/S/M/L',        badge: 'new'  },
  { id: 3,  name: 'Вечірня сукня',             brand: 'Maison',         category: 'women', price: 3290, oldPrice: null, img: 'product-03.jpg',size: 'XS/S/M',          badge: 'new'  },
  { id: 4,  name: 'Класичне пальто',           brand: 'Maison',         category: 'women', price: 4890, oldPrice: 6500, img: 'product-04.jpg',size: 'S/M/L',           badge: 'sale' },
  { id: 5,  name: 'Спідниця міді',             brand: 'La Femme',       category: 'women', price: 1190, oldPrice: null, img: 'product-05.jpg',size: 'XS/S/M/L/XL',    badge: null   },
  { id: 6,  name: 'Трикотажний джемпер',       brand: 'Soft Knit',      category: 'women', price: 1490, oldPrice: 2100, img: 'product-06.jpg',size: 'S/M/L',           badge: 'sale' },
  { id: 7,  name: 'Жіночі джинси Slim',        brand: 'Urban Co.',      category: 'women', price: 1690, oldPrice: null, img: 'product-07.jpg',size: '25/26/27/28/29/30', badge: null },
  { id: 8,  name: 'Сорочка у клітинку',        brand: 'Casual Line',    category: 'women', price:  990, oldPrice: null, img: 'product-08.jpg',size: 'S/M/L/XL',        badge: 'new'  },
  // --- MEN ---
  { id: 9,  name: 'Джинси Slim Fit',           brand: 'Urban Co.',      category: 'men',   price: 1490, oldPrice: null, img: 'product-09.jpg',size: '30/32/34/36',     badge: null   },
  { id: 10, name: 'Льняна сорочка',            brand: 'Urban Co.',      category: 'men',   price:  990, oldPrice: 1490, img: 'product-10.jpg',size: 'S/M/L/XL',        badge: 'sale' },
  { id: 11, name: 'Футболка Oversize',         brand: 'Street Style',   category: 'men',   price:  590, oldPrice: null, img: 'product-11.jpg',size: 'M/L/XL/XXL',      badge: null   },
  { id: 12, name: 'Чоловіче пальто',           brand: 'Maison',         category: 'men',   price: 5490, oldPrice: 7200, img: 'product-12.jpg',size: 'M/L/XL',          badge: 'sale' },
  { id: 13, name: 'Спортивний костюм',         brand: 'ActiveWear',     category: 'men',   price: 2490, oldPrice: null, img: 'product-13.jpg',size: 'S/M/L/XL',        badge: 'new'  },
  { id: 14, name: 'Шкіряна куртка',            brand: 'Leather Co.',    category: 'men',   price: 6890, oldPrice: 8900, img: 'product-14.jpg',size: 'M/L/XL',          badge: 'sale' },
  { id: 15, name: 'Поло класичне',             brand: 'Urban Co.',      category: 'men',   price:  790, oldPrice: null, img: 'product-15.jpg',size: 'S/M/L/XL/XXL',   badge: null   },
  { id: 16, name: 'Худі з капюшоном',          brand: 'Street Style',   category: 'men',   price: 1390, oldPrice: 1800, img: 'product-16.jpg',size: 'S/M/L/XL',        badge: 'sale' },
  // --- KIDS ---
  { id: 17, name: 'Дитячий комплект',          brand: 'Kids World',     category: 'kids',  price:  890, oldPrice: null, img: 'product-17.jpg',size: '92/98/104/110',   badge: 'new'  },
  { id: 18, name: 'Плаття для дівчинки',       brand: 'Little Princess',category: 'kids',  price:  690, oldPrice:  990, img: 'product-18.jpg',size: '98/104/110/116',  badge: 'sale' },
  { id: 19, name: 'Джинси для хлопчика',       brand: 'Kids World',     category: 'kids',  price:  750, oldPrice: null, img: 'product-19.jpg',size: '104/110/116/122', badge: null   },
  { id: 20, name: 'Зимова куртка дитяча',      brand: 'Warm Kids',      category: 'kids',  price: 1990, oldPrice: 2500, img: 'product-20.jpg',size: '92/98/104/110/116', badge: 'sale'},
  // --- SPORT ---
  { id: 21, name: 'Спортивний костюм жін.',    brand: 'ActiveWear',     category: 'sport', price: 2190, oldPrice: null, img: 'product-21.jpg',size: 'S/M/L',           badge: 'new'  },
  { id: 22, name: 'Легінси для фітнесу',       brand: 'FitLine',        category: 'sport', price:  890, oldPrice: 1200, img: 'product-22.jpg',size: 'XS/S/M/L',        badge: 'sale' },
  { id: 23, name: 'Спортивна куртка',          brand: 'ActiveWear',     category: 'sport', price: 1990, oldPrice: null, img: 'product-23.jpg',size: 'S/M/L/XL',        badge: null   },
  { id: 24, name: 'Футболка для спорту',       brand: 'FitLine',        category: 'sport', price:  490, oldPrice:  690, img: 'product-24.jpg', size: 'S/M/L/XL/XXL',   badge: 'sale' },
];

let cart            = [];
let currentFilter   = 'all';
let currentSearch   = '';
let liked           = new Set();
let selectedDelivery = 'nova';
let selectedPayment  = 'cod';

function imgTag(p, w, h) {
  return `<img src="${p.img}" alt="${p.name}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
               style="width:${w};height:${h};object-fit:cover;display:block">
          <span style="display:none;width:${w};height:${h};align-items:center;
                       justify-content:center;font-size:${parseInt(h) * 0.35}px;
                       color:var(--muted)">IMG</span>`;
}


function getFiltered() {
  let items = products.filter(p => {
    const matchCat    = currentFilter === 'all'
      || (currentFilter === 'sale' ? p.badge === 'sale' : p.category === currentFilter);
    const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase())
      || p.brand.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const sort = document.getElementById('sortSelect').value;
  if (sort === 'price-asc')  items.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
  if (sort === 'name')       items.sort((a, b) => a.name.localeCompare(b.name));

  return items;
}

function render() {
  const items  = getFiltered();
  const grid   = document.getElementById('productGrid');
  const plural = items.length === 1 ? 'товар' : items.length < 5 ? 'товари' : 'товарів';

  document.getElementById('resultCount').textContent = `Знайдено ${items.length} ${plural}`;

  if (items.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted)">
                        <p style="font-size:16px">Нічого не знайдено</p>
                      </div>`;
    return;
  }

  grid.innerHTML = items.map(p => `
    <div class="card">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
             style="width:100%;height:100%;object-fit:cover;display:block">
        <span class="placeholder" style="display:none;width:100%;height:100%;
              align-items:center;justify-content:center;font-size:14px;color:var(--muted)">
          Фото незабаром
        </span>
        ${p.badge
          ? `<div class="card-badge ${p.badge === 'new' ? 'new' : ''}">
               ${p.badge === 'new' ? 'NEW' : 'SALE'}
             </div>`
          : ''}
        <div class="card-fav ${liked.has(p.id) ? 'liked' : ''}"
             onclick="toggleLike(${p.id}, this)"
             title="В улюблені">&#9829;</div>
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-meta">${p.color} &bull; ${p.size}</div>
        <div class="card-footer">
          <div>
            <span class="price">${p.price.toLocaleString()} грн</span>
            ${p.oldPrice
              ? `<span class="price-old">${p.oldPrice.toLocaleString()}</span>`
              : ''}
          </div>
          <button class="add-btn" onclick="addToCart(${p.id})" id="btn-${p.id}">
            + Додати
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function setFilter(el, val) {
  currentFilter = val;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  render();
}

function filterCategory(cat, navEl) {
  currentFilter = cat;
  const catValues = ['all', 'women', 'men', 'kids', 'sport', 'sale'];
  document.querySelectorAll('.filter-btn').forEach((b, i) => {
    b.classList.toggle('active', catValues[i] === cat);
  });
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  if (navEl) navEl.classList.add('active');
  render();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

function toggleLike(id, el) {
  if (liked.has(id)) {
    liked.delete(id);
    el.classList.remove('liked');
  } else {
    liked.add(id);
    el.classList.add('liked');
    showToast('Додано до улюблених');
  }
}

function addToCart(id) {
  const p  = products.find(x => x.id === id);
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });

  updateCartUI();
  showToast(`«${p.name}» додано до кошика`);

  const btn = document.getElementById('btn-' + id);
  if (btn) {
    btn.textContent = 'Додано';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = '+ Додати';
      btn.classList.remove('added');
    }, 1600);
  }
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const count = cart.reduce((s, x) => s + x.qty, 0);

  document.getElementById('cartCount').textContent       = count;
  document.getElementById('cartTotalDisplay').textContent = total.toLocaleString() + ' грн';

  const wrapper = document.getElementById('cartItemsWrapper');

  if (cart.length === 0) {
    wrapper.innerHTML = `<div class="empty-cart">
                           <div class="icon">[ ]</div>
                           <p>Кошик порожній</p>
                           <p style="font-size:13px;margin-top:6px">Додайте щось гарне!</p>
                         </div>`;
  } else {
    wrapper.innerHTML = cart.map(x => `
      <div class="cart-item">
        <div class="cart-item-img">${imgTag(x, '64px', '64px')}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${x.name}</div>
          <div class="cart-item-meta">${x.brand} &bull; ${x.color}</div>
          <div class="cart-item-row">
            <div class="qty-ctrl">
              <button class="qty-btn" onclick="changeQty(${x.id}, -1)">&#8722;</button>
              <span class="qty-num">${x.qty}</span>
              <button class="qty-btn" onclick="changeQty(${x.id}, 1)">&#43;</button>
            </div>
            <span class="cart-item-price">${(x.price * x.qty).toLocaleString()} грн</span>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${x.id})" title="Видалити">
          &times;
        </button>
      </div>
    `).join('');
  }

  updateOrderSummary();
}

function updateOrderSummary() {
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const count    = cart.reduce((s, x) => s + x.qty, 0);

  document.getElementById('summaryQty').textContent      = count + ' шт.';
  document.getElementById('summarySubtotal').textContent = subtotal.toLocaleString() + ' грн';
  document.getElementById('summaryTotal').textContent    = subtotal.toLocaleString() + ' грн';

  const mini = document.getElementById('orderItemsMini');
  mini.innerHTML = cart.length
    ? cart.map(x => `
        <div class="order-item-mini">
          <div class="order-item-mini-img">${imgTag(x, '40px', '40px')}</div>
          <div class="order-item-mini-name">
            ${x.name}
            <span style="color:var(--muted);font-size:12px;margin-left:4px">x${x.qty}</span>
          </div>
          <div class="order-item-mini-price">${(x.price * x.qty).toLocaleString()} грн</div>
        </div>
      `).join('')
    : '<p style="color:var(--muted);font-size:13px;text-align:center;padding:12px">Кошик порожній</p>';
}

function selectDelivery(type) {
  selectedDelivery = type;
  ['nova', 'ukr', 'self'].forEach(t =>
    document.getElementById('opt-' + t).classList.toggle('selected', t === type)
  );
  document.getElementById('cityBranchRow').style.display =
    type === 'self' ? 'none' : 'grid';
  document.getElementById('summaryDelivery').textContent =
    type === 'self' ? 'Безкоштовно' : 'за тарифом пошти';
}

function selectPayment(type) {
  selectedPayment = type;
  ['cod', 'card', 'mono'].forEach(t =>
    document.getElementById('pay-' + t).classList.toggle('selected', t === type)
  );
}

function goToCheckout() {
  if (cart.length === 0) { showToast('Кошик порожній!'); return; }
  updateOrderSummary();
  switchTab('checkout');
}

function switchTab(tab) {
  document.getElementById('itemsPanel')    .classList.toggle('active', tab === 'items');
  document.getElementById('checkoutPanel') .classList.toggle('active', tab === 'checkout');
  document.getElementById('tab-items')     .classList.toggle('active', tab === 'items');
  document.getElementById('tab-checkout')  .classList.toggle('active', tab === 'checkout');
  document.getElementById('itemsFooter')   .style.display = tab === 'items'    ? 'block' : 'none';
  document.getElementById('checkoutFooter').style.display = tab === 'checkout' ? 'block' : 'none';
  document.getElementById('successScreen') .style.display = 'none';
  document.getElementById('checkoutForm')  .style.display = tab === 'checkout' ? 'block' : 'none';
}

function validate() {
  let ok = true;
  const fields = [
    { id: 'fio',    check: v => v.trim().split(' ').length >= 2 },
    { id: 'phone',  check: v => /^\+?[\d\s\-]{9,}$/.test(v) },
    { id: 'city',   check: v => selectedDelivery === 'self' || v.trim().length > 1 },
    { id: 'branch', check: v => selectedDelivery === 'self' || v.trim().length > 0 },
  ];
  fields.forEach(f => {
    const el    = document.getElementById(f.id);
    const valid = f.check(el.value);
    el.classList.toggle('error', !valid);
    if (!valid) ok = false;
  });
  return ok;
}

function placeOrder() {
  if (cart.length === 0)  { showToast('Кошик порожній!'); return; }
  if (!validate())         { showToast('Заповніть всі обов\'язкові поля'); return; }

  const orderNum = '#' + Math.floor(Math.random() * 90000 + 10000);
  document.getElementById('successOrderNum').textContent = 'Номер замовлення: ' + orderNum;
  document.getElementById('checkoutForm')  .style.display = 'none';
  document.getElementById('successScreen') .style.display = 'block';
  document.getElementById('checkoutFooter').style.display = 'none';
  document.getElementById('cartTabs')      .style.display = 'none';

  cart = [];
  updateCartUI();
}

function resetOrder() {
  document.getElementById('successScreen').style.display = 'none';
  document.getElementById('cartTabs')     .style.display = 'flex';
  switchTab('items');
  closeCart();
  showToast('Дякуємо! Продовжуйте покупки');
}

function openCart() {
  switchTab('items');
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('overlayBg')  .classList.add('show');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('overlayBg')  .classList.remove('show');
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
let toastTimer;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

document.getElementById('searchInput').addEventListener('input', e => {
  currentSearch = e.target.value;
  render();
});

updateCartUI();
render();