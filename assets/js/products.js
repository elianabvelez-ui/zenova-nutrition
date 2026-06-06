/* ============================================
   ZENOVA NUTRITION - Product Catalog
   Product data array + rendering functions
   ============================================ */

/* ----- BASE PATH (for images in root vs views/) ----- */
const assetsBase = window.location.pathname.includes('/views/') ? '../assets' : 'assets';

/* ----- CATEGORY DATA ----- */
const categories = [
  { id: 'proteinas', name: 'Proteínas', icon: 'fa-solid fa-flask', description: 'Whey, caseína, veganas y más', color: '#287233' },
  { id: 'creatinas', name: 'Creatinas', icon: 'fa-solid fa-bolt', description: 'Monohidratada, HCL, micronizada', color: '#1A535C' },
  { id: 'vitaminas', name: 'Vitaminas', icon: 'fa-solid fa-tablets', description: 'Complejos multivitamínicos', color: '#FFD700' },
  { id: 'aminoacidos', name: 'Aminoácidos', icon: 'fa-solid fa-dna', description: 'BCAA, EAA, glutamina', color: '#FF3131' },
  { id: 'quemadores', name: 'Quemadores', icon: 'fa-solid fa-fire', description: 'Termogénicos y lipotrópicos', color: '#287233' },
  { id: 'ganadores', name: 'Ganadores', icon: 'fa-solid fa-weight', description: 'Mass gainers y carbohidratos', color: '#1A535C' },
  { id: 'preentrenos', name: 'Pre entrenos', icon: 'fa-solid fa-charging-station', description: 'Energía y enfoque máximo', color: '#FF3131' },
  { id: 'asesorias', name: 'Asesorías', icon: 'fa-solid fa-user-md', description: 'Planes nutricionales', color: '#287233' }
];

/* ----- PRODUCT DATA ----- */
const products = [
  {
    id: 1,
    name: 'Whey Protein Isolate 2lbs',
    brand: 'Zenova Labs',
    price: 89900,
    oldPrice: 129900,
    rating: 4.9,
    reviews: 234,
    category: 'proteinas',
    tags: ['offer', 'bestseller'],
    description: 'Proteína aislada de suero de leche de alta pureza. 27g de proteína por porción, 0g de grasa, ideal para recuperación muscular y aumento de masa magra.',
    icon: 'fa-solid fa-flask',
    color: '#287233',
    image: 'ISOLATE GOURMET 2 LIBRAS.jpg'
  },
  {
    id: 2,
    name: 'Creatina Monohidratada 500g',
    brand: 'Zenova Labs',
    price: 74900,
    oldPrice: 99900,
    rating: 4.8,
    reviews: 189,
    category: 'creatinas',
    tags: ['bestseller'],
    description: 'Creatina monohidratada micronizada 100% pura. Aumenta la fuerza, potencia y rendimiento en entrenamientos de alta intensidad.',
    icon: 'fa-solid fa-bolt',
    color: '#1A535C',
    image: 'microniz.png'
  },
  {
    id: 3,
    name: 'Multi-Vitamínico Deportivo 90 caps',
    brand: 'Zenova Nutrition',
    price: 45900,
    oldPrice: 59900,
    rating: 4.7,
    reviews: 156,
    category: 'vitaminas',
    tags: ['offer'],
    description: 'Complejo multivitamínico formulado específicamente para deportistas. 25 vitaminas y minerales esenciales para un rendimiento óptimo.',
    icon: 'fa-solid fa-tablets',
    color: '#FFD700'
  },
  {
    id: 4,
    name: 'BCAA 4:1:1 300 caps',
    brand: 'Zenova Labs',
    price: 59900,
    oldPrice: 79900,
    rating: 4.6,
    reviews: 143,
    category: 'aminoacidos',
    tags: ['offer'],
    description: 'Aminoácidos de cadena ramificada en proporción óptima 4:1:1. Reduce la fatiga muscular y acelera la recuperación post-entrenamiento.',
    icon: 'fa-solid fa-dna',
    color: '#FF3131',
    image: 'AMINO ELITE  30 SERVICIOS.jpg'
  },
  {
    id: 5,
    name: 'Termogénico Extreme 60 caps',
    brand: 'Zenova Labs',
    price: 69900,
    oldPrice: 94900,
    rating: 4.5,
    reviews: 198,
    category: 'quemadores',
    tags: ['offer', 'new'],
    description: 'Quemador de grasa avanzado con termogénicos naturales. Acelera el metabolismo y aumenta la oxidación de grasas durante el ejercicio.',
    icon: 'fa-solid fa-fire',
    color: '#FF3131'
  },
  {
    id: 6,
    name: 'Mass Gainer Chocolate 6lbs',
    brand: 'Zenova Nutrition',
    price: 109900,
    oldPrice: 149900,
    rating: 4.7,
    reviews: 112,
    category: 'ganadores',
    tags: ['bestseller'],
    description: 'Ganador de peso premium con 1250 calorías por porción. Mezcla optimizada de proteínas, carbohidratos complejos y grasas saludables.',
    icon: 'fa-solid fa-weight',
    color: '#1A535C',
    image: 'TITAN ARMY  12 LIBRAS.jpg'
  },
  {
    id: 7,
    name: 'Pre-Entreno NitroX 300g',
    brand: 'Zenova Labs',
    price: 84900,
    oldPrice: 119900,
    rating: 4.9,
    reviews: 267,
    category: 'preentrenos',
    tags: ['bestseller', 'new'],
    description: 'Pre-entreno de última generación con 300mg de cafeína, beta-alanina, citrulina y nitratos. Energía explosiva y bombas musculares máximas.',
    icon: 'fa-solid fa-charging-station',
    color: '#287233',
    image: 'INTENZE PRE-WORKOUT 30 SERVICES.jpg'
  },
  {
    id: 8,
    name: 'Whey Protein Concentrado 5lbs',
    brand: 'Zenova Nutrition',
    price: 139900,
    oldPrice: 189900,
    rating: 4.8,
    reviews: 312,
    category: 'proteinas',
    tags: ['offer', 'bestseller'],
    description: 'Proteína concentrada de suero de leche de la más alta calidad. 24g de proteína, 5g de BCAA por porción. Sabor delicioso y fácil digestión.',
    icon: 'fa-solid fa-flask',
    color: '#287233',
    image: 'BEST PROTEIN  1 LIBRA.jpg'
  },
  {
    id: 9,
    name: 'Glutamina Micronizada 300g',
    brand: 'Zenova Labs',
    price: 39900,
    oldPrice: 54900,
    rating: 4.4,
    reviews: 89,
    category: 'aminoacidos',
    tags: ['offer'],
    description: 'L-Glutamina micronizada 100% pura. Favorece la recuperación muscular, fortalece el sistema inmune y mejora la salud intestinal.',
    icon: 'fa-solid fa-dna',
    color: '#1A535C',
    image: 'why jjcd.png'
  },
  {
    id: 10,
    name: 'Omega-3 EPA/DHA 120 caps',
    brand: 'Zenova Nutrition',
    price: 52900,
    oldPrice: 69900,
    rating: 4.6,
    reviews: 134,
    category: 'vitaminas',
    tags: [],
    description: 'Ácidos grasos esenciales Omega-3 de alta concentración. 1000mg de EPA y DHA por porción. Antiinflamatorio natural y salud cardiovascular.',
    icon: 'fa-solid fa-tablets',
    color: '#FFD700'
  },
  {
    id: 11,
    name: 'Creatina HCL 120 caps',
    brand: 'Zenova Labs',
    price: 64900,
    oldPrice: 89900,
    rating: 4.7,
    reviews: 167,
    category: 'creatinas',
    tags: ['new'],
    description: 'Creatina HCL de máxima absorción. Menos dosis requerida, sin hinchazón ni malestar estomacal. Resultados más rápidos.',
    icon: 'fa-solid fa-bolt',
    color: '#1A535C'
  },
  {
    id: 12,
    name: 'L-Carnitina Líquida 1000ml',
    brand: 'Zenova Labs',
    price: 49900,
    oldPrice: 67900,
    rating: 4.5,
    reviews: 201,
    category: 'quemadores',
    tags: ['bestseller'],
    description: 'L-Carnitina líquida concentrada. Transporta ácidos grasos a las mitocondrias para su oxidación. Ideal para definir y perder peso.',
    icon: 'fa-solid fa-fire',
    color: '#FF3131'
  }
];

/* ----- CART (localStorage) ----- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('zenova_cart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('zenova_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((acc, item) => acc + item.quantity, 0);
  document.querySelectorAll('#cartBadge, #cartFloatBadge').forEach(el => {
    if (el) el.textContent = total;
  });
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart(cart);
  updateCartBadge();

  const product = products.find(p => p.id === productId);
  if (product) {
    showNotification(`${product.name} agregado al carrito`);
  }
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartBadge();
}

function clearCart() {
  localStorage.removeItem('zenova_cart');
  updateCartBadge();
}

/* ----- NOTIFICATION ----- */
function showNotification(msg) {
  const toast = document.getElementById('notificationToast');
  const msgEl = document.getElementById('notificationMsg');
  if (toast && msgEl) {
    msgEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
}

/* ----- FORMAT PRICE ----- */
function formatPrice(price) {
  return '$' + price.toLocaleString('es-CO');
}

/* ----- RENDER CATEGORIES ----- */
function renderCategories() {
  const container = document.getElementById('categoriesContainer');
  if (!container) return;

  container.innerHTML = categories.map((cat, index) => `
    <div class="col-6 col-md-4 col-lg-3" data-aos="fade-up" data-aos-delay="${index * 50}">
      <a href="views/products.html?category=${cat.id}" style="display: block; text-decoration: none; height: 100%;">
        <div class="category-card">
          <div class="category-icon">
            <i class="${cat.icon}"></i>
          </div>
          <h5>${cat.name}</h5>
          <p>${cat.description}</p>
        </div>
      </a>
    </div>
  `).join('');
}

/* ----- RENDER PRODUCT CARDS ----- */
function renderProductCard(product) {
  const badgeType = product.tags.includes('bestseller') ? 'bestseller' : product.tags.includes('new') ? 'new' : 'offer';
  const badgeText = product.tags.includes('bestseller') ? 'Más vendido' : product.tags.includes('new') ? 'Nuevo' : `-${Math.round((1 - product.price / product.oldPrice) * 100)}%`;

  const stars = Array(5).fill('').map((_, i) =>
    `<i class="fa${i < Math.floor(product.rating) ? 's' : 'r'} fa-star"></i>`
  ).join('');

  return `
    <div class="col-md-6 col-lg-4 col-xl-3" data-aos="fade-up" data-aos-delay="0">
      <div class="product-card">
        ${badgeText ? `<span class="product-badge ${badgeType}">${badgeText}</span>` : ''}
        <button class="product-wishlist" aria-label="Añadir a favoritos">
          <i class="far fa-heart"></i>
        </button>
        <div class="product-image-wrapper" style="background: linear-gradient(135deg, ${product.color}15, ${product.color}08);">
          ${product.image ? `<img src="${assetsBase}/images/products/${product.image}" alt="${product.name}" style="max-height: 100%; max-width: 100%; object-fit: contain;">` : `<i class="${product.icon}"></i>`}
          <span class="product-img-label">${product.brand}</span>
        </div>
        <div class="product-info">
          <div class="product-brand">${product.brand}</div>
          <h6 class="product-name">${product.name}</h6>
          <div class="product-rating">
            ${stars}
            <span class="rating-count">(${product.reviews})</span>
          </div>
          <div class="product-price-wrapper">
            <span class="product-price">${formatPrice(product.price)}</span>
            ${product.oldPrice > product.price ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          </div>
          <div class="product-actions">
            <button class="btn-add-cart" onclick="addToCart(${product.id})">
              <i class="fas fa-shopping-cart"></i> Agregar
            </button>
            <a href="views/product-detail.html?id=${product.id}" class="btn-detail">
              <i class="fas fa-eye"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ----- RENDER FEATURED PRODUCTS (up to 8) ----- */
function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;

  const featured = products.slice(0, 8);
  container.innerHTML = featured.map(p => renderProductCard(p)).join('');
}

/* ----- RENDER ALL PRODUCTS (for products page) ----- */
function renderAllProducts(filterCategory = null, searchTerm = '') {
  const container = document.getElementById('allProductsContainer');
  if (!container) return;

  let filtered = [...products];

  if (filterCategory) {
    filtered = filtered.filter(p => p.category === filterCategory);
  }

  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5" data-aos="fade-up">
        <i class="fas fa-search" style="font-size: 3rem; color: var(--color-gray-lighter); margin-bottom: 15px;"></i>
        <h4 style="color: var(--color-dark);">No encontramos productos</h4>
        <p style="color: var(--color-gray-light);">Intenta con otros términos de búsqueda o categoría.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => renderProductCard(p)).join('');
}

/* ----- RENDER PRODUCT DETAIL (for detail page) ----- */
function renderProductDetail(productId) {
  const container = document.getElementById('productDetailContainer');
  if (!container) return;

  const product = products.find(p => p.id === parseInt(productId));
  if (!product) {
    container.innerHTML = '<div class="text-center py-5"><h3>Producto no encontrado</h3></div>';
    return;
  }

  const badgeType = product.tags.includes('bestseller') ? 'bestseller' : product.tags.includes('new') ? 'new' : 'offer';
  const badgeText = product.tags.includes('bestseller') ? 'Más vendido' : product.tags.includes('new') ? 'Nuevo' : `-${Math.round((1 - product.price / product.oldPrice) * 100)}%`;

  const stars = Array(5).fill('').map((_, i) =>
    `<i class="fa${i < Math.floor(product.rating) ? 's' : 'r'} fa-star" style="color: var(--color-highlight);"></i>`
  ).join('');

  container.innerHTML = `
    <div class="row g-5">
      <div class="col-lg-6" data-aos="fade-right">
        <div style="background: linear-gradient(135deg, ${product.color}20, ${product.color}10); border-radius: var(--radius-lg); padding: 40px; text-align: center; position: relative; min-height: 400px; display: flex; align-items: center; justify-content: center;">
          ${badgeText ? `<span class="product-badge ${badgeType}" style="position: absolute; top: 20px; left: 20px;">${badgeText}</span>` : ''}
          ${product.image ? `<img src="${assetsBase}/images/products/${product.image}" alt="${product.name}" style="max-height: 320px; max-width: 100%; object-fit: contain; border-radius: var(--radius-md);">` : `<i class="${product.icon}" style="font-size: 8rem; color: ${product.color}; opacity: 0.4;"></i>`}
          <p style="margin-top: 15px; font-family: 'Montserrat', sans-serif; font-weight: 600; color: var(--color-gray-light); font-size: 0.9rem; position: absolute; bottom: 15px;">
            <i class="fas fa-cube"></i> Marca: ${product.brand}
          </p>
        </div>
      </div>
      <div class="col-lg-6" data-aos="fade-left">
        <div class="product-brand" style="font-size: 0.8rem; letter-spacing: 2px;">${product.brand}</div>
        <h2 style="font-weight: 800; color: var(--color-dark); margin-bottom: 10px;">${product.name}</h2>
        <div class="product-rating" style="margin-bottom: 15px; font-size: 1rem;">
          ${stars}
          <span style="margin-left: 8px; color: var(--color-gray-light);">${product.rating} (${product.reviews} reseñas)</span>
        </div>
        <div class="product-price-wrapper" style="margin-bottom: 20px;">
          <span class="product-price" style="font-size: 2rem;">${formatPrice(product.price)}</span>
          ${product.oldPrice > product.price ? `<span class="product-old-price" style="font-size: 1.2rem; margin-left: 12px;">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>
        <p style="color: var(--color-gray); line-height: 1.7; margin-bottom: 25px;">${product.description}</p>
        <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 25px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="btn-zenova-primary" onclick="addToCart(${product.id})" style="padding: 14px 35px;">
              <i class="fas fa-shopping-cart"></i> Agregar al carrito
            </button>
          </div>
          <a href="cart.html" class="btn-zenova-outline">
            <i class="fas fa-eye"></i> Ver carrito
          </a>
        </div>
        <div style="border-top: 1px solid var(--color-gray-bg); padding-top: 20px;">
          <p style="font-size: 0.85rem; color: var(--color-gray-light); margin-bottom: 8px;">
            <i class="fas fa-check-circle" style="color: var(--color-primary);"></i> Categoría: ${categories.find(c => c.id === product.category)?.name || product.category}
          </p>
          <p style="font-size: 0.85rem; color: var(--color-gray-light); margin-bottom: 8px;">
            <i class="fas fa-check-circle" style="color: var(--color-primary);"></i> Producto original con garantía
          </p>
          <p style="font-size: 0.85rem; color: var(--color-gray-light); margin-bottom: 8px;">
            <i class="fas fa-check-circle" style="color: var(--color-primary);"></i> Envíos a todo Colombia
          </p>
        </div>
      </div>
    </div>
    <div class="row mt-5" data-aos="fade-up">
      <div class="col-12">
        <h4 style="font-weight: 700; margin-bottom: 15px;">Productos Relacionados</h4>
        <div class="row g-4">
          ${products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ----- RENDER CART (for cart page) ----- */
function renderCart() {
  const container = document.getElementById('cartContainer');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5" data-aos="fade-up">
        <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--color-gray-lighter); margin-bottom: 20px;"></i>
        <h3 style="color: var(--color-dark);">Tu carrito está vacío</h3>
        <p style="color: var(--color-gray-light);">Agrega productos para empezar tu compra.</p>
        <a href="products.html" class="btn-zenova-primary"><i class="fas fa-shopping-cart"></i> Ir a la tienda</a>
      </div>
    `;
    return;
  }

  let subtotal = 0;
  const itemsHtml = cart.map((item, index) => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    const total = product.price * item.quantity;
    subtotal += total;
    return `
      <div class="d-flex align-items-center gap-3 py-3 border-bottom" data-aos="fade-up" data-aos-delay="${index * 50}">
        <div style="width: 80px; height: 80px; background: var(--color-gray-bg); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden;">
          ${product.image ? `<img src="${assetsBase}/images/products/${product.image}" alt="${product.name}" style="max-height: 100%; max-width: 100%; object-fit: contain;">` : `<i class="${product.icon}" style="font-size: 2rem; color: ${product.color}; opacity: 0.4;"></i>`}
        </div>
        <div style="flex: 1; min-width: 0;">
          <h6 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 4px;">${product.name}</h6>
          <p style="font-size: 0.78rem; color: var(--color-gray-light); margin: 0;">${formatPrice(product.price)} c/u</p>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQty(${product.id}, ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
          <span style="font-weight: 700; min-width: 25px; text-align: center;">${item.quantity}</span>
          <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQty(${product.id}, ${item.quantity + 1})">+</button>
        </div>
        <div style="min-width: 80px; text-align: right;">
          <span style="font-weight: 700; color: var(--color-primary);">${formatPrice(total)}</span>
        </div>
        <button class="btn btn-link text-danger" onclick="removeFromCart(${product.id}); renderCart();" style="text-decoration: none;">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `;
  }).join('');

  const shipping = subtotal >= 150000 ? 0 : 12000;
  const total = subtotal + shipping;

  container.innerHTML = `
    <div class="row g-4">
      <div class="col-lg-8">
        <div style="background: var(--color-white); border-radius: var(--radius-md); padding: 25px; box-shadow: var(--shadow-sm);">
          <h4 style="font-weight: 700; margin-bottom: 15px;">Carrito de Compras (${cart.reduce((a, i) => a + i.quantity, 0)})</h4>
          ${itemsHtml}
        </div>
      </div>
      <div class="col-lg-4">
        <div style="background: var(--color-white); border-radius: var(--radius-md); padding: 25px; box-shadow: var(--shadow-sm);" data-aos="fade-left">
          <h5 style="font-weight: 700; margin-bottom: 20px;">Resumen</h5>
          <div class="d-flex justify-content-between mb-3">
            <span>Subtotal</span>
            <span style="font-weight: 600;">${formatPrice(subtotal)}</span>
          </div>
          <div class="d-flex justify-content-between mb-3">
            <span>Envío</span>
            <span style="font-weight: 600;">${shipping === 0 ? '<span style="color: var(--color-primary);">Gratis</span>' : formatPrice(shipping)}</span>
          </div>
          ${subtotal < 150000 ? `<p style="font-size: 0.78rem; color: var(--color-gray-light);">¡Agrega ${formatPrice(150000 - subtotal)} más para envío gratis!</p>` : ''}
          <hr>
          <div class="d-flex justify-content-between mb-3">
            <span style="font-weight: 700; font-size: 1.1rem;">Total</span>
            <span style="font-weight: 800; font-size: 1.3rem; color: var(--color-primary);">${formatPrice(total)}</span>
          </div>
          <button class="btn-zenova-primary w-100 justify-content-center mb-2">
            <i class="fas fa-lock"></i> Proceder al pago
          </button>
          <a href="products.html" class="btn-zenova-outline w-100 justify-content-center">
            <i class="fas fa-arrow-left"></i> Seguir comprando
          </a>
        </div>
      </div>
    </div>
  `;
}

function updateCartQty(productId, newQty) {
  if (newQty < 1) return;
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity = newQty;
    saveCart(cart);
    updateCartBadge();
    renderCart();
  }
}

/* ----- INIT on DOM ready ----- */
document.addEventListener('DOMContentLoaded', function () {
  renderCategories();
  renderFeaturedProducts();
  updateCartBadge();
});
