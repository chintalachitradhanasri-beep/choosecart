// ====== CHOOSECART APP DATA ======

const STORES = [
  {
    id: 'tesco',
    name: 'Tesco Express',
    banner: '🏪',
    bannerBg: '#005DA0',
    tags: ['Groceries', 'Fresh', 'Essentials'],
    rating: '4.5',
    deliveryTime: '45-60 min',
    minOrder: '£15.00',
    description: 'Your everyday grocery essentials from Tesco',
    categories: ['All', 'Fruits & Veg', 'Dairy', 'Bakery', 'Meat', 'Drinks', 'Snacks'],
    products: [
      { id: 't1', name: 'Organic Bananas', weight: '5 pack', price: 0.89, emoji: '🍌', category: 'Fruits & Veg' },
      { id: 't2', name: 'Strawberries', weight: '400g', price: 2.50, emoji: '🍓', category: 'Fruits & Veg' },
      { id: 't3', name: 'Broccoli', weight: '1 head', price: 0.65, emoji: '🥦', category: 'Fruits & Veg' },
      { id: 't4', name: 'Baby Spinach', weight: '200g', price: 1.25, emoji: '🥬', category: 'Fruits & Veg' },
      { id: 't5', name: 'Avocados', weight: '2 pack', price: 1.50, emoji: '🥑', category: 'Fruits & Veg' },
      { id: 't6', name: 'Full Fat Milk', weight: '2 litres', price: 1.45, emoji: '🥛', category: 'Dairy' },
      { id: 't7', name: 'Cheddar Cheese', weight: '400g', price: 2.75, emoji: '🧀', category: 'Dairy' },
      { id: 't8', name: 'Greek Yoghurt', weight: '500g', price: 1.85, emoji: '🍦', category: 'Dairy' },
      { id: 't9', name: 'Butter', weight: '250g', price: 1.95, emoji: '🧈', category: 'Dairy' },
      { id: 't10', name: 'Medium Eggs', weight: '12 pack', price: 2.69, emoji: '🥚', category: 'Dairy' },
      { id: 't11', name: 'Sourdough Bread', weight: '400g', price: 1.75, emoji: '🍞', category: 'Bakery' },
      { id: 't12', name: 'Croissants', weight: '4 pack', price: 1.50, emoji: '🥐', category: 'Bakery' },
      { id: 't13', name: 'Chicken Breast', weight: '500g', price: 3.99, emoji: '🍗', category: 'Meat' },
      { id: 't14', name: 'Minced Beef', weight: '500g', price: 3.75, emoji: '🥩', category: 'Meat' },
      { id: 't15', name: 'Salmon Fillet', weight: '2 pack', price: 4.50, emoji: '🐟', category: 'Meat' },
      { id: 't16', name: 'Orange Juice', weight: '1.5L', price: 1.89, emoji: '🍊', category: 'Drinks' },
      { id: 't17', name: 'Sparkling Water', weight: '2L', price: 0.45, emoji: '💧', category: 'Drinks' },
      { id: 't18', name: 'Crisps Multipak', weight: '6 pack', price: 2.00, emoji: '🥔', category: 'Snacks' },
      { id: 't19', name: 'Digestive Biscuits', weight: '400g', price: 0.89, emoji: '🍪', category: 'Snacks' },
      { id: 't20', name: 'Dark Chocolate', weight: '100g', price: 0.99, emoji: '🍫', category: 'Snacks' },
    ]
  },
  {
    id: 'sainsburys',
    name: "Sainsbury's Local",
    banner: '🛒',
    bannerBg: '#F07800',
    tags: ['Fresh', 'Quality', 'Local'],
    rating: '4.7',
    deliveryTime: '40-55 min',
    minOrder: '£15.00',
    description: 'Quality groceries with Sainsbury\'s freshness guarantee',
    categories: ['All', 'Fruits & Veg', 'Dairy & Eggs', 'Bakery', 'Meat & Fish', 'Pantry', 'Drinks'],
    products: [
      { id: 's1', name: 'Red Apples', weight: '6 pack', price: 1.25, emoji: '🍎', category: 'Fruits & Veg' },
      { id: 's2', name: 'Blueberries', weight: '150g', price: 2.00, emoji: '🫐', category: 'Fruits & Veg' },
      { id: 's3', name: 'Cherry Tomatoes', weight: '300g', price: 1.15, emoji: '🍅', category: 'Fruits & Veg' },
      { id: 's4', name: 'Cucumber', weight: '1 whole', price: 0.55, emoji: '🥒', category: 'Fruits & Veg' },
      { id: 's5', name: 'Lemon', weight: '4 pack', price: 0.79, emoji: '🍋', category: 'Fruits & Veg' },
      { id: 's6', name: 'Semi-Skimmed Milk', weight: '4 pints', price: 1.65, emoji: '🥛', category: 'Dairy & Eggs' },
      { id: 's7', name: 'Mozzarella', weight: '125g', price: 0.89, emoji: '🧀', category: 'Dairy & Eggs' },
      { id: 's8', name: 'Free Range Eggs', weight: '6 large', price: 1.95, emoji: '🥚', category: 'Dairy & Eggs' },
      { id: 's9', name: 'Sour Cream', weight: '300ml', price: 1.20, emoji: '🍶', category: 'Dairy & Eggs' },
      { id: 's10', name: 'Seeded Bloomer', weight: '800g', price: 1.50, emoji: '🍞', category: 'Bakery' },
      { id: 's11', name: 'Pain au Chocolat', weight: '4 pack', price: 2.00, emoji: '🥐', category: 'Bakery' },
      { id: 's12', name: 'Bagels', weight: '5 pack', price: 1.10, emoji: '🥯', category: 'Bakery' },
      { id: 's13', name: 'Diced Chicken Thighs', weight: '600g', price: 4.25, emoji: '🍗', category: 'Meat & Fish' },
      { id: 's14', name: 'Beef Steak', weight: '300g', price: 5.50, emoji: '🥩', category: 'Meat & Fish' },
      { id: 's15', name: 'King Prawns', weight: '300g', price: 5.00, emoji: '🍤', category: 'Meat & Fish' },
      { id: 's16', name: 'Tinned Tomatoes', weight: '400g', price: 0.55, emoji: '🥫', category: 'Pantry' },
      { id: 's17', name: 'Basmati Rice', weight: '1kg', price: 1.89, emoji: '🍚', category: 'Pantry' },
      { id: 's18', name: 'Olive Oil', weight: '500ml', price: 4.00, emoji: '🫙', category: 'Pantry' },
      { id: 's19', name: 'Pasta Penne', weight: '500g', price: 0.85, emoji: '🍝', category: 'Pantry' },
      { id: 's20', name: 'Apple Juice', weight: '1L', price: 1.29, emoji: '🧃', category: 'Drinks' },
    ]
  },
  {
    id: 'morrisons',
    name: "Morrisons Daily",
    banner: '🌿',
    bannerBg: '#00692A',
    tags: ['Fresh', 'Market Street', 'Value'],
    rating: '4.4',
    deliveryTime: '50-65 min',
    minOrder: '£15.00',
    description: 'Fresh food from Morrisons Market Street butchers & bakers',
    categories: ['All', 'Fruits & Veg', 'Dairy', 'Bakery', 'Meat', 'Frozen', 'Household'],
    products: [
      { id: 'm1', name: 'Watermelon', weight: 'whole', price: 3.50, emoji: '🍉', category: 'Fruits & Veg' },
      { id: 'm2', name: 'Grapes', weight: '500g', price: 1.85, emoji: '🍇', category: 'Fruits & Veg' },
      { id: 'm3', name: 'Mixed Peppers', weight: '3 pack', price: 1.20, emoji: '🫑', category: 'Fruits & Veg' },
      { id: 'm4', name: 'Sweet Potatoes', weight: '750g', price: 1.10, emoji: '🍠', category: 'Fruits & Veg' },
      { id: 'm5', name: 'Mushrooms', weight: '400g', price: 0.95, emoji: '🍄', category: 'Fruits & Veg' },
      { id: 'm6', name: 'Whole Milk', weight: '6 pints', price: 2.25, emoji: '🥛', category: 'Dairy' },
      { id: 'm7', name: 'Clotted Cream', weight: '170g', price: 1.75, emoji: '🍦', category: 'Dairy' },
      { id: 'm8', name: 'Stilton Cheese', weight: '200g', price: 2.50, emoji: '🧀', category: 'Dairy' },
      { id: 'm9', name: 'Farmhouse Loaf', weight: '800g', price: 1.20, emoji: '🍞', category: 'Bakery' },
      { id: 'm10', name: 'Iced Doughnuts', weight: '4 pack', price: 1.25, emoji: '🍩', category: 'Bakery' },
      { id: 'm11', name: 'Sausages', weight: '454g', price: 2.25, emoji: '🌭', category: 'Meat' },
      { id: 'm12', name: 'Pork Chops', weight: '2 pack', price: 3.75, emoji: '🥩', category: 'Meat' },
      { id: 'm13', name: 'Whole Chicken', weight: '1.5kg', price: 5.75, emoji: '🍗', category: 'Meat' },
      { id: 'm14', name: 'Fish Fingers', weight: '336g', price: 2.00, emoji: '🐟', category: 'Frozen' },
      { id: 'm15', name: 'Frozen Peas', weight: '900g', price: 1.30, emoji: '🟢', category: 'Frozen' },
      { id: 'm16', name: 'Potato Waffles', weight: '12 pack', price: 1.50, emoji: '🧇', category: 'Frozen' },
      { id: 'm17', name: 'Washing Up Liquid', weight: '500ml', price: 1.10, emoji: '🫧', category: 'Household' },
      { id: 'm18', name: 'Kitchen Roll', weight: '3 pack', price: 2.00, emoji: '🧻', category: 'Household' },
      { id: 'm19', name: 'Bin Bags', weight: '20 pack', price: 1.75, emoji: '🗑️', category: 'Household' },
      { id: 'm20', name: 'Green Tea', weight: '40 bags', price: 2.25, emoji: '🍵', category: 'Household' },
    ]
  }
];

// ====== APP STATE ======
let appState = {
  currentPage: 'home', // home | store | checkout | confirmation | login | register
  currentStore: null,
  currentCategory: 'All',
  cart: {}, // { productId: { product, storeId, storeName, qty } }
  user: null, // loaded from localStorage
  searchQuery: '',
};

// ====== STORAGE HELPERS ======
const Storage = {
  saveUser(user) { localStorage.setItem('cc_user', JSON.stringify(user)); },
  getUser() {
    try { return JSON.parse(localStorage.getItem('cc_user')); } catch { return null; }
  },
  saveCart(cart) { localStorage.setItem('cc_cart', JSON.stringify(cart)); },
  getCart() {
    try { return JSON.parse(localStorage.getItem('cc_cart')) || {}; } catch { return {}; }
  },
  saveOrders(orders) { localStorage.setItem('cc_orders', JSON.stringify(orders)); },
  getOrders() {
    try { return JSON.parse(localStorage.getItem('cc_orders')) || []; } catch { return []; }
  },
  clearCart() { localStorage.removeItem('cc_cart'); }
};

// ====== CART HELPERS ======
function addToCart(product, store) {
  const key = product.id;
  if (appState.cart[key]) {
    appState.cart[key].qty++;
  } else {
    appState.cart[key] = { product, storeId: store.id, storeName: store.name, qty: 1 };
  }
  Storage.saveCart(appState.cart);
  updateCartUI();
  showToast(`${product.emoji} ${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
  if (appState.cart[productId]) {
    appState.cart[productId].qty--;
    if (appState.cart[productId].qty <= 0) delete appState.cart[productId];
    Storage.saveCart(appState.cart);
    updateCartUI();
  }
}

function getCartCount() {
  return Object.values(appState.cart).reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return Object.values(appState.cart).reduce((sum, item) => sum + (item.product.price * item.qty), 0);
}

function getCartByStore() {
  const byStore = {};
  Object.values(appState.cart).forEach(item => {
    if (!byStore[item.storeId]) byStore[item.storeId] = { storeName: item.storeName, items: [] };
    byStore[item.storeId].items.push(item);
  });
  return byStore;
}

function updateCartUI() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
  if (document.getElementById('cart-sidebar')) renderCartSidebar();
}

// ====== TOAST ======
function showToast(message, type = '') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; toast.style.transition = 'all 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ====== NAVBAR ======
function renderNavbar() {
  const user = appState.user;
  return `
  <nav class="navbar">
    <div class="navbar-logo" onclick="navigate('home')" style="cursor:pointer">
      <div style="width:44px;height:44px;background:var(--orange);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.5rem">🛒</div>
      <span>ChooseCart</span>
    </div>
    <div class="navbar-actions">
      ${user ? `
        <span class="nav-link" onclick="navigate('home')">🏠 Stores</span>
        <span class="nav-link" onclick="showOrders()">📦 Orders</span>
        <div class="user-avatar" onclick="showUserMenu()" title="${user.name}">${user.name.charAt(0).toUpperCase()}</div>
      ` : `
        <span class="nav-link" onclick="navigate('login')">Sign In</span>
        <button class="btn btn-primary" style="padding:0.5rem 1.25rem;font-size:0.875rem" onclick="navigate('register')">Register</button>
      `}
      <button class="cart-btn" onclick="toggleCart()">
        🛒 Cart <span class="cart-count">${getCartCount()}</span>
      </button>
    </div>
  </nav>`;
}

// ====== PAGES ======

function renderHomePage() {
  return `
  ${renderNavbar()}
  ${renderDeliveryBanner()}
  
  <div class="hero">
    <h1 class="hero-title">Many Stores, One Cart. 🛒</h1>
    <p class="hero-subtitle">Order fresh groceries from Tesco, Sainsbury's & Morrisons — all delivered to your door.</p>
    <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-lg" style="background:white;color:var(--orange)" onclick="document.getElementById('stores-section').scrollIntoView({behavior:'smooth'})">Browse Stores</button>
      <button class="btn btn-lg btn-secondary" style="border-color:white;color:white" onclick="navigate(appState.user ? 'home' : 'register')">Get Started</button>
    </div>
  </div>

  <div class="page-container" id="stores-section">
    <h2 class="section-title">🏪 Browse Stores</h2>
    <p class="section-subtitle">Select a store to view their groceries. Add items from multiple stores!</p>
    <div class="stores-grid">
      ${STORES.map(store => `
        <div class="store-card" onclick="navigate('store', '${store.id}')">
          <div class="store-banner" style="background:${store.bannerBg}">
            <div style="font-size:5rem;z-index:1;position:relative">${store.banner}</div>
            <div class="store-banner-overlay"></div>
          </div>
          <div class="store-info">
            <div class="store-name">${store.name}</div>
            <div class="store-meta">
              <span>⭐ ${store.rating}</span>
              <span>⏱ ${store.deliveryTime}</span>
              <span>💰 Min. ${store.minOrder}</span>
            </div>
            <div>${store.tags.map(t => `<span class="store-tag">${t}</span>`).join('')}</div>
            <p style="font-size:0.8rem;color:var(--gray);margin-top:0.75rem">${store.description}</p>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="background:linear-gradient(135deg,var(--orange),var(--orange-light));border-radius:var(--radius-lg);padding:2rem;color:white;display:flex;align-items:center;gap:2rem;flex-wrap:wrap">
      <div style="font-size:3rem">🚚</div>
      <div style="flex:1">
        <h3 style="font-size:1.25rem;font-weight:800;margin-bottom:0.5rem">How Delivery Works</h3>
        <p style="opacity:0.9;font-size:0.9rem">We offer two daily delivery slots. Order before 11:00 AM for the 12–1 PM slot, or order anytime for the 4–5 PM slot. Our delivery team will bring your groceries fresh to your door!</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem">
        <div style="background:rgba(255,255,255,0.2);padding:0.75rem 1.25rem;border-radius:12px;text-align:center">
          <div style="font-weight:800;font-size:1.1rem">12:00 – 1:00 PM</div>
          <div style="opacity:0.8;font-size:0.8rem">Order before 11 AM</div>
        </div>
        <div style="background:rgba(255,255,255,0.2);padding:0.75rem 1.25rem;border-radius:12px;text-align:center">
          <div style="font-weight:800;font-size:1.1rem">4:00 – 5:00 PM</div>
          <div style="opacity:0.8;font-size:0.8rem">Always available</div>
        </div>
      </div>
    </div>
  </div>

  ${renderFooter()}
  ${renderCartSidebarHTML()}`;
}

function renderStorePage(storeId) {
  const store = STORES.find(s => s.id === storeId);
  if (!store) return renderHomePage();
  appState.currentCategory = 'All';

  const filteredProducts = store.products.filter(p =>
    appState.currentCategory === 'All' || p.category === appState.currentCategory
  );

  return `
  ${renderNavbar()}
  ${renderDeliveryBanner()}

  <div class="page-container">
    <button class="back-btn" onclick="navigate('home')">← Back to Stores</button>

    <div style="display:flex;align-items:center;gap:1.5rem;margin-bottom:2rem;background:white;border-radius:var(--radius-lg);padding:1.5rem;box-shadow:var(--shadow-sm)">
      <div style="width:80px;height:80px;background:${store.bannerBg};border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:2.5rem;flex-shrink:0">${store.banner}</div>
      <div>
        <h2 style="font-size:1.5rem;font-weight:900;margin-bottom:0.25rem">${store.name}</h2>
        <div class="store-meta">
          <span>⭐ ${store.rating}</span>
          <span>⏱ ${store.deliveryTime}</span>
          <span>💰 Min. ${store.minOrder}</span>
        </div>
        <div>${store.tags.map(t => `<span class="store-tag">${t}</span>`).join('')}</div>
      </div>
    </div>

    <div class="category-tabs" id="cat-tabs">
      ${store.categories.map(cat => `
        <button class="cat-tab ${cat === appState.currentCategory ? 'active' : ''}" onclick="filterCategory('${cat}', '${storeId}')">${cat}</button>
      `).join('')}
    </div>

    <div class="products-grid" id="products-grid">
      ${filteredProducts.map(product => renderProductCard(product, store)).join('')}
    </div>
  </div>

  ${renderFooter()}
  ${renderCartSidebarHTML()}`;
}

function renderProductCard(product, store) {
  const cartItem = appState.cart[product.id];
  const qty = cartItem ? cartItem.qty : 0;
  return `
  <div class="product-card">
    <div class="product-img-placeholder">${product.emoji}</div>
    <div class="product-info">
      <div class="product-name">${product.name}</div>
      <div class="product-weight">${product.weight}</div>
      <div class="product-footer">
        <div class="product-price">£${product.price.toFixed(2)}</div>
        ${qty === 0 ? `
          <button class="add-btn" onclick="addToCart(${JSON.stringify(product).replace(/"/g,'&quot;')}, ${JSON.stringify(store).replace(/"/g,'&quot;')})">+</button>
        ` : `
          <div class="qty-control">
            <button class="qty-btn" onclick="removeFromCart('${product.id}'); reRenderProduct('${product.id}', '${store.id}')">−</button>
            <span class="qty-num">${qty}</span>
            <button class="qty-btn" onclick="addToCart(${JSON.stringify(product).replace(/"/g,'&quot;')}, ${JSON.stringify(store).replace(/"/g,'&quot;')})">+</button>
          </div>
        `}
      </div>
    </div>
  </div>`;
}

function filterCategory(cat, storeId) {
  appState.currentCategory = cat;
  const store = STORES.find(s => s.id === storeId);
  const filtered = store.products.filter(p => cat === 'All' || p.category === cat);
  document.getElementById('products-grid').innerHTML = filtered.map(p => renderProductCard(p, store)).join('');
  document.querySelectorAll('.cat-tab').forEach(t => {
    t.classList.toggle('active', t.textContent === cat);
  });
}

function reRenderProduct(productId, storeId) {
  const store = STORES.find(s => s.id === storeId);
  const product = store.products.find(p => p.id === productId);
  // Find and re-render all product cards - simple approach: re-render grid
  const filtered = store.products.filter(p => appState.currentCategory === 'All' || p.category === appState.currentCategory);
  const grid = document.getElementById('products-grid');
  if (grid) grid.innerHTML = filtered.map(p => renderProductCard(p, store)).join('');
}

// ====== DELIVERY BANNER ======
function renderDeliveryBanner() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const beforeCutoff = hour < 11 || (hour === 11 && minute === 0);
  return `
  <div class="delivery-banner">
    <span>🚚 <strong>Free Delivery</strong> on orders over £25</span>
    <div class="delivery-slot">
      <span class="slot-badge">${beforeCutoff ? '✅ AVAILABLE' : '❌ MISSED'}</span>
      📦 12:00 – 1:00 PM (Order before 11 AM)
    </div>
    <div class="delivery-slot">
      <span class="slot-badge" style="background:var(--success)">✅ AVAILABLE</span>
      📦 4:00 – 5:00 PM
    </div>
  </div>`;
}

// ====== CART SIDEBAR ======
function renderCartSidebarHTML() {
  return `
  <div class="cart-overlay" id="cart-overlay" onclick="toggleCart()"></div>
  <div class="cart-sidebar" id="cart-sidebar">
    ${renderCartSidebarContent()}
  </div>`;
}

function renderCartSidebar() {
  const sidebar = document.getElementById('cart-sidebar');
  if (sidebar) sidebar.innerHTML = renderCartSidebarContent();
}

function renderCartSidebarContent() {
  const byStore = getCartByStore();
  const total = getCartTotal();
  const now = new Date();
  const canBook1230 = now.getHours() < 11;

  const isEmpty = Object.keys(appState.cart).length === 0;

  return `
  <div class="cart-header">
    <h3>🛒 Your Cart (${getCartCount()})</h3>
    <button class="cart-close" onclick="toggleCart()">✕</button>
  </div>
  <div class="cart-items">
    ${isEmpty ? `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add items from your favourite stores!</p>
      </div>
    ` : `
      ${Object.entries(byStore).map(([storeId, storeData]) => `
        <div class="cart-store-group">
          <div class="cart-store-label">
            🏪 ${storeData.storeName}
          </div>
          ${storeData.items.map(item => `
            <div class="cart-item">
              <span class="cart-item-emoji">${item.product.emoji}</span>
              <div class="cart-item-info">
                <div class="cart-item-name">${item.product.name}</div>
                <div class="cart-item-store">${item.product.weight}</div>
              </div>
              <div class="qty-control" style="gap:0.3rem">
                <button class="qty-btn" style="width:24px;height:24px;font-size:0.9rem" onclick="removeFromCart('${item.product.id}')">−</button>
                <span class="qty-num" style="font-size:0.8rem">${item.qty}</span>
                <button class="qty-btn" style="width:24px;height:24px;font-size:0.9rem" onclick="addToCartById('${item.product.id}','${storeId}')">+</button>
              </div>
              <div class="cart-item-price">£${(item.product.price * item.qty).toFixed(2)}</div>
            </div>
          `).join('')}
        </div>
      `).join('')}
    `}
  </div>
  <div class="cart-footer">
    ${!isEmpty ? `
      <div class="delivery-slot-select">
        <label>📅 Choose Delivery Slot</label>
        <select class="form-input form-select" id="cart-slot-select">
          ${canBook1230 ? '<option value="12-1">12:00 PM – 1:00 PM (Today)</option>' : ''}
          <option value="4-5">4:00 PM – 5:00 PM (Today)</option>
        </select>
      </div>
      <div class="cart-total">
        <span>Subtotal</span>
        <span>£${total.toFixed(2)}</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;color:var(--gray);margin-bottom:0.5rem">
        <span>Delivery Fee</span>
        <span>${total >= 25 ? '<span style="color:var(--success);font-weight:700">FREE</span>' : '£2.99'}</span>
      </div>
      <div class="cart-total" style="font-size:1.25rem">
        <span>Total</span>
        <span>£${(total + (total >= 25 ? 0 : 2.99)).toFixed(2)}</span>
      </div>
      <button class="btn btn-primary btn-full btn-lg" onclick="proceedToCheckout()">Checkout →</button>
    ` : ''}
  </div>`;
}

function addToCartById(productId, storeId) {
  const store = STORES.find(s => s.id === storeId);
  const product = store.products.find(p => p.id === productId);
  if (store && product) addToCart(product, store);
}

function toggleCart() {
  const overlay = document.getElementById('cart-overlay');
  const sidebar = document.getElementById('cart-sidebar');
  const isOpen = sidebar.classList.contains('open');
  overlay.classList.toggle('open', !isOpen);
  sidebar.classList.toggle('open', !isOpen);
}

function proceedToCheckout() {
  if (!appState.user) {
    toggleCart();
    showToast('Please sign in to checkout', 'error');
    setTimeout(() => navigate('login'), 500);
    return;
  }
  if (Object.keys(appState.cart).length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }
  const slot = document.getElementById('cart-slot-select')?.value || '4-5';
  appState.selectedSlot = slot;
  toggleCart();
  navigate('checkout');
}

// ====== LOGIN PAGE ======
function renderLoginPage() {
  return `
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-logo">
        <div style="font-size:3rem">🛒</div>
        <h2>Welcome Back!</h2>
        <p>Sign in to your ChooseCart account</p>
      </div>
      
      <div id="auth-error" style="display:none;background:#FEF2F2;border:1px solid #FECACA;border-radius:8px;padding:0.75rem;color:#B91C1C;font-size:0.875rem;margin-bottom:1rem"></div>

      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input type="email" class="form-input" id="login-email" placeholder="you@example.com">
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input type="password" class="form-input" id="login-password" placeholder="Your password">
      </div>
      
      <button class="btn btn-primary btn-full btn-lg" onclick="handleLogin()">Sign In →</button>
      
      <div class="auth-switch">
        New to ChooseCart? <a onclick="navigate('register')" style="cursor:pointer">Create account</a>
      </div>
    </div>
  </div>`;
}

function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  
  if (!email || !password) {
    showAuthError('Please fill in all fields');
    return;
  }

  // Check stored users
  const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
  const user = users.find(u => u.email === email && u.password === btoa(password));
  
  if (!user) {
    showAuthError('Invalid email or password');
    return;
  }

  appState.user = { name: user.name, email: user.email, id: user.id };
  Storage.saveUser(appState.user);
  showToast(`Welcome back, ${user.name}! 👋`, 'success');
  navigate('home');
}

// ====== REGISTER PAGE ======
function renderRegisterPage() {
  return `
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-logo">
        <div style="font-size:3rem">🛒</div>
        <h2>Create Account</h2>
        <p>Join ChooseCart today — it's free!</p>
      </div>

      <div id="auth-error" style="display:none;background:#FEF2F2;border:1px solid #FECACA;border-radius:8px;padding:0.75rem;color:#B91C1C;font-size:0.875rem;margin-bottom:1rem"></div>

      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" class="form-input" id="reg-name" placeholder="John Smith">
      </div>
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input type="email" class="form-input" id="reg-email" placeholder="you@example.com">
      </div>
      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input type="tel" class="form-input" id="reg-phone" placeholder="+44 7XXX XXXXXX">
      </div>
      <div class="form-group">
        <label class="form-label">Delivery Address</label>
        <input type="text" class="form-input" id="reg-address" placeholder="123 High Street, London, EC1A 1BB">
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input type="password" class="form-input" id="reg-password" placeholder="Min. 8 characters">
      </div>
      <div class="form-group">
        <label class="form-label">Confirm Password</label>
        <input type="password" class="form-input" id="reg-confirm" placeholder="Repeat password">
      </div>
      
      <div style="font-size:0.78rem;color:var(--gray);margin-bottom:1rem">
        By creating an account you agree to our <a href="#" style="color:var(--orange)">Terms of Service</a> and <a href="#" style="color:var(--orange)">Privacy Policy</a>.
      </div>

      <button class="btn btn-primary btn-full btn-lg" onclick="handleRegister()">Create Account →</button>
      
      <div class="auth-switch">
        Already have an account? <a onclick="navigate('login')" style="cursor:pointer">Sign in</a>
      </div>
    </div>
  </div>`;
}

function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const address = document.getElementById('reg-address').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;

  if (!name || !email || !phone || !address || !password) {
    showAuthError('Please fill in all fields');
    return;
  }
  if (password.length < 8) { showAuthError('Password must be at least 8 characters'); return; }
  if (password !== confirm) { showAuthError('Passwords do not match'); return; }

  const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
  if (users.find(u => u.email === email)) { showAuthError('Email already registered'); return; }

  const newUser = {
    id: 'user_' + Date.now(),
    name, email, phone, address,
    password: btoa(password), // base64 encode (not real encryption - backend should hash)
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  localStorage.setItem('cc_users', JSON.stringify(users));

  appState.user = { name, email, id: newUser.id };
  Storage.saveUser(appState.user);
  showToast(`Welcome to ChooseCart, ${name}! 🎉`, 'success');
  navigate('home');
}

function showAuthError(msg) {
  const el = document.getElementById('auth-error');
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

// ====== CHECKOUT PAGE ======
function renderCheckoutPage() {
  if (!appState.user) { navigate('login'); return ''; }
  const total = getCartTotal();
  const delivery = total >= 25 ? 0 : 2.99;
  const grandTotal = total + delivery;
  const slotLabel = appState.selectedSlot === '12-1' ? '12:00 PM – 1:00 PM' : '4:00 PM – 5:00 PM';
  const byStore = getCartByStore();

  return `
  ${renderNavbar()}
  <div class="page-container">
    <button class="back-btn" onclick="navigate('home')">← Continue Shopping</button>
    <h2 class="section-title">Checkout</h2>
    
    <div class="checkout-grid">
      <div>
        <!-- Delivery Details -->
        <div class="checkout-section">
          <h3>📍 Delivery Address</h3>
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-input" id="del-name" value="${appState.user.name}">
          </div>
          <div class="form-group">
            <label class="form-label">Delivery Address</label>
            <input type="text" class="form-input" id="del-address" placeholder="Enter full address" value="${JSON.parse(localStorage.getItem('cc_users')||'[]').find(u=>u.email===appState.user.email)?.address||''}">
          </div>
          <div class="card-field-row">
            <div class="form-group">
              <label class="form-label">City</label>
              <input type="text" class="form-input" id="del-city" placeholder="London">
            </div>
            <div class="form-group">
              <label class="form-label">Postcode</label>
              <input type="text" class="form-input" id="del-postcode" placeholder="EC1A 1BB">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-input" id="del-phone" placeholder="+44 7XXX XXXXXX">
          </div>
          <div class="form-group">
            <label class="form-label">🕐 Delivery Slot</label>
            <div style="background:var(--orange-pale);border:2px solid var(--orange);border-radius:8px;padding:0.75rem;font-weight:700;color:var(--orange)">
              📦 ${slotLabel} Today
            </div>
          </div>
        </div>

        <!-- Order Notes -->
        <div class="checkout-section">
          <h3>📝 Order Notes (Optional)</h3>
          <textarea class="form-input" id="order-notes" rows="3" placeholder="Any special instructions? (e.g. leave at door, ring bell, etc.)" style="resize:vertical"></textarea>
        </div>

        <!-- Payment -->
        <div class="checkout-section">
          <h3>💳 Payment Method</h3>
          <div class="payment-methods">
            <div class="payment-method selected" onclick="selectPayment('paypal', this)">
              <input type="radio" name="payment" value="paypal" checked>
              <div class="payment-method-icon">🅿️</div>
              <div class="payment-method-info">
                <div class="payment-method-name">PayPal</div>
                <div class="payment-method-desc">Pay securely with your PayPal account</div>
              </div>
            </div>
            <div class="payment-method" onclick="selectPayment('card', this)">
              <input type="radio" name="payment" value="card">
              <div class="payment-method-icon">💳</div>
              <div class="payment-method-info">
                <div class="payment-method-name">Credit / Debit Card</div>
                <div class="payment-method-desc">Visa, Mastercard, Amex</div>
              </div>
            </div>
            <div class="payment-method" onclick="selectPayment('applepay', this)">
              <input type="radio" name="payment" value="applepay">
              <div class="payment-method-icon">🍎</div>
              <div class="payment-method-info">
                <div class="payment-method-name">Apple Pay</div>
                <div class="payment-method-desc">Fast & secure on Apple devices</div>
              </div>
            </div>
            <div class="payment-method" onclick="selectPayment('googlepay', this)">
              <input type="radio" name="payment" value="googlepay">
              <div class="payment-method-icon">🟦</div>
              <div class="payment-method-info">
                <div class="payment-method-name">Google Pay</div>
                <div class="payment-method-desc">Quick checkout with Google Pay</div>
              </div>
            </div>
          </div>

          <!-- Card Fields (shown when card selected) -->
          <div id="card-fields" style="display:none;margin-top:1.25rem">
            <div class="form-group">
              <label class="form-label">Card Number</label>
              <input type="text" class="form-input" id="card-number" placeholder="1234 5678 9012 3456" maxlength="19" oninput="formatCardNumber(this)">
            </div>
            <div class="card-field-row">
              <div class="form-group">
                <label class="form-label">Expiry Date</label>
                <input type="text" class="form-input" id="card-expiry" placeholder="MM/YY" maxlength="5">
              </div>
              <div class="form-group">
                <label class="form-label">CVV</label>
                <input type="password" class="form-input" id="card-cvv" placeholder="•••" maxlength="4">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Cardholder Name</label>
              <input type="text" class="form-input" id="card-name" placeholder="Name on card">
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.78rem;color:var(--gray);margin-top:0.5rem">
              🔒 Your card details are encrypted and never stored on our servers. Processed by Stripe.
            </div>
          </div>

          <div id="paypal-section" style="margin-top:1.25rem">
            <div style="background:#003087;color:white;border-radius:8px;padding:1rem;text-align:center;font-weight:700;font-size:1.1rem;cursor:pointer" onclick="handlePlaceOrder()">
              Pay with 🅿️ PayPal
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="order-summary-card">
        <h3>📦 Order Summary</h3>
        ${Object.entries(byStore).map(([sid, sd]) => `
          <div style="margin-bottom:0.75rem">
            <div style="font-size:0.75rem;font-weight:700;color:var(--orange);margin-bottom:0.4rem;text-transform:uppercase">🏪 ${sd.storeName}</div>
            ${sd.items.map(item => `
              <div class="summary-item">
                <span>${item.product.emoji} ${item.product.name} × ${item.qty}</span>
                <span>£${(item.product.price * item.qty).toFixed(2)}</span>
              </div>
            `).join('')}
          </div>
        `).join('')}
        <hr style="border:1px solid var(--border);margin:0.75rem 0">
        <div class="summary-item"><span>Subtotal</span><span>£${total.toFixed(2)}</span></div>
        <div class="summary-item">
          <span>Delivery</span>
          <span>${delivery === 0 ? '<span style="color:var(--success);font-weight:700">FREE</span>' : '£' + delivery.toFixed(2)}</span>
        </div>
        <div class="summary-item"><span>📅 Slot</span><span>${slotLabel}</span></div>
        <div class="summary-total">
          <span>Total</span>
          <span>£${grandTotal.toFixed(2)}</span>
        </div>
        <button class="btn btn-primary btn-full btn-lg" style="margin-top:1.25rem" onclick="handlePlaceOrder()">
          🔒 Place Order — £${grandTotal.toFixed(2)}
        </button>
        <div style="text-align:center;font-size:0.78rem;color:var(--gray);margin-top:0.75rem">
          🔐 Secured by 256-bit SSL encryption
        </div>
      </div>
    </div>
  </div>
  ${renderFooter()}`;
}

function selectPayment(method, el) {
  document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  el.querySelector('input').checked = true;
  document.getElementById('card-fields').style.display = method === 'card' ? 'block' : 'none';
  document.getElementById('paypal-section').style.display = method === 'paypal' ? 'block' : 'none';
}

function formatCardNumber(input) {
  let value = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = value.replace(/(.{4})/g, '$1 ').trim();
}

function handlePlaceOrder() {
  const name = document.getElementById('del-name')?.value.trim();
  const address = document.getElementById('del-address')?.value.trim();
  const postcode = document.getElementById('del-postcode')?.value.trim();

  if (!name || !address || !postcode) {
    showToast('Please fill in delivery details', 'error');
    return;
  }

  // Save order
  const orders = Storage.getOrders();
  const order = {
    id: 'CC' + Date.now(),
    userId: appState.user.id,
    items: { ...appState.cart },
    total: getCartTotal() + (getCartTotal() >= 25 ? 0 : 2.99),
    slot: appState.selectedSlot,
    address: `${address}, ${postcode}`,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  Storage.saveOrders(orders);

  appState.lastOrder = order;
  appState.cart = {};
  Storage.clearCart();
  navigate('confirmation');
}

// ====== CONFIRMATION PAGE ======
function renderConfirmationPage() {
  const order = appState.lastOrder;
  if (!order) { navigate('home'); return ''; }
  const slotLabel = order.slot === '12-1' ? '12:00 PM – 1:00 PM' : '4:00 PM – 5:00 PM';

  return `
  ${renderNavbar()}
  <div class="page-container">
    <div class="confirmation-page">
      <div class="confirmation-icon">✅</div>
      <h2 style="font-size:2rem;font-weight:900;margin-bottom:0.5rem">Order Confirmed!</h2>
      <p style="color:var(--gray);margin-bottom:0.5rem">Thank you, ${appState.user.name}! Your groceries are on their way.</p>
      <div style="background:var(--orange-pale);border-radius:12px;padding:1rem 1.5rem;display:inline-block;margin-bottom:2rem">
        <div style="font-weight:800;color:var(--orange);font-size:1.1rem">Order #${order.id}</div>
        <div style="color:var(--gray);font-size:0.875rem">Expected: ${slotLabel} Today 📦</div>
      </div>

      <div class="order-track">
        <div class="track-step active">
          <div class="track-dot">✅</div>
          <div class="track-label">Order<br>Confirmed</div>
        </div>
        <div class="track-step">
          <div class="track-dot">🏪</div>
          <div class="track-label">Picking<br>Items</div>
        </div>
        <div class="track-step">
          <div class="track-dot">🚗</div>
          <div class="track-label">Out for<br>Delivery</div>
        </div>
        <div class="track-step">
          <div class="track-dot">🏠</div>
          <div class="track-label">Delivered!</div>
        </div>
      </div>

      <div style="background:white;border-radius:var(--radius-lg);padding:1.5rem;max-width:480px;margin:0 auto 2rem;box-shadow:var(--shadow-sm);text-align:left">
        <h4 style="font-weight:800;margin-bottom:1rem">📦 Order Details</h4>
        ${Object.values(order.items).map(item => `
          <div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);font-size:0.875rem">
            <span>${item.product.emoji} ${item.product.name} × ${item.qty}</span>
            <span style="font-weight:700">£${(item.product.price*item.qty).toFixed(2)}</span>
          </div>
        `).join('')}
        <div style="display:flex;justify-content:space-between;padding:0.75rem 0 0;font-weight:800;font-size:1rem">
          <span>Total Paid</span>
          <span style="color:var(--orange)">£${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary btn-lg" onclick="navigate('home')">🛒 Shop Again</button>
        <button class="btn btn-secondary btn-lg" onclick="showOrders()">📦 My Orders</button>
      </div>
    </div>
  </div>
  ${renderFooter()}`;
}

// ====== ORDERS MODAL ======
function showOrders() {
  const orders = Storage.getOrders().filter(o => o.userId === appState.user?.id).reverse();
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
  <div class="modal" style="max-height:80vh;overflow-y:auto">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem">
      <h3>📦 My Orders</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:var(--gray-light);border:none;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:1rem">✕</button>
    </div>
    ${orders.length === 0 ? '<div class="empty-state"><div class="empty-icon">📦</div><h3>No orders yet</h3><p>Start shopping!</p></div>' :
      orders.map(o => `
        <div style="border:2px solid var(--border);border-radius:12px;padding:1rem;margin-bottom:0.75rem">
          <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
            <span style="font-weight:800;color:var(--orange)">#${o.id}</span>
            <span class="badge badge-green">✅ ${o.status}</span>
          </div>
          <div style="font-size:0.8rem;color:var(--gray)">
            ${new Date(o.createdAt).toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric'})}
            · Slot: ${o.slot === '12-1' ? '12–1 PM' : '4–5 PM'}
          </div>
          <div style="font-weight:800;margin-top:0.5rem">£${o.total.toFixed(2)}</div>
        </div>
      `).join('')}
  </div>`;
  document.body.appendChild(modal);
}

function showUserMenu() {
  const menu = document.createElement('div');
  menu.style.cssText = 'position:fixed;top:70px;right:1rem;background:white;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,0.15);z-index:150;min-width:180px;overflow:hidden';
  menu.innerHTML = `
    <div style="padding:1rem;border-bottom:1px solid var(--border)">
      <div style="font-weight:700">${appState.user.name}</div>
      <div style="font-size:0.78rem;color:var(--gray)">${appState.user.email}</div>
    </div>
    <div style="padding:0.5rem">
      <div onclick="showOrders();this.closest('div[style]').remove()" style="padding:0.75rem;cursor:pointer;border-radius:8px;font-size:0.9rem;transition:background 0.2s" onmouseover="this.style.background='var(--orange-pale)'" onmouseout="this.style.background=''">📦 My Orders</div>
      <div onclick="logout();this.closest('div[style]').remove()" style="padding:0.75rem;cursor:pointer;border-radius:8px;font-size:0.9rem;color:var(--error)" onmouseover="this.style.background='#FEF2F2'" onmouseout="this.style.background=''">🚪 Sign Out</div>
    </div>`;
  document.body.appendChild(menu);
  setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 0);
}

function logout() {
  appState.user = null;
  localStorage.removeItem('cc_user');
  navigate('home');
  showToast('Signed out successfully', 'success');
}

// ====== FOOTER ======
function renderFooter() {
  return `
  <footer class="footer">
    <div class="footer-logo">🛒 ChooseCart</div>
    <p>Many Stores, One Cart.</p>
    <p style="margin-top:0.5rem">
      <a href="#">Terms</a> · <a href="#">Privacy</a> · <a href="#">Contact</a> · <a href="#">Help</a>
    </p>
    <p style="margin-top:0.75rem;opacity:0.5">© 2025 ChooseCart Ltd. All rights reserved. UK Company.</p>
  </footer>`;
}

// ====== NAVIGATION ======
function navigate(page, param = null) {
  appState.currentPage = page;
  appState.currentStore = param;

  let html = '';
  switch(page) {
    case 'home': html = renderHomePage(); break;
    case 'store': html = renderStorePage(param); break;
    case 'login': html = renderLoginPage(); break;
    case 'register': html = renderRegisterPage(); break;
    case 'checkout': html = renderCheckoutPage(); break;
    case 'confirmation': html = renderConfirmationPage(); break;
    default: html = renderHomePage();
  }

  document.getElementById('app').innerHTML = html;
  window.scrollTo(0, 0);
  updateCartUI();
}

// ====== INIT ======
document.addEventListener('DOMContentLoaded', () => {
  appState.user = Storage.getUser();
  appState.cart = Storage.getCart();
  navigate('home');
});
