// Datos de productos de ejemplo
const products = [
  {
    id: 1,
    name: "Muñeca Barbie Princesa",
    category: "juguetes",
    price: 45.90,
    stock: 15,
    image: "🎎"
  },
  {
    id: 2,
    name: "Puzzle Educativo 500 pzs",
    category: "educativos",
    price: 25.50,
    stock: 8,
    image: "🧩"
  },
  {
    id: 3,
    name: "Oso de Peluche Grande",
    category: "peluches",
    price: 35.00,
    stock: 0,
    image: "🧸"
  },
  {
    id: 4,
    name: "Tablet Educativa Kids",
    category: "electronicos",
    price: 89.90,
    stock: 5,
    image: "📱"
  },
  {
    id: 5,
    name: "Set de Bloques Construcción",
    category: "educativos",
    price: 42.00,
    stock: 12,
    image: "🧱"
  },
  {
    id: 6,
    name: "Carro Control Remoto",
    category: "electronicos",
    price: 67.50,
    stock: 3,
    image: "🚗"
  },
  {
    id: 7,
    name: "Conejo de Peluche",
    category: "peluches",
    price: 28.90,
    stock: 20,
    image: "🐰"
  },
  {
    id: 8,
    name: "Pelota de Fútbol Niños",
    category: "juguetes",
    price: 18.50,
    stock: 25,
    image: "⚽"
  }
];

let cart = [];
let currentFilter = 'todos';

// Renderizar productos
function renderProducts(productsToRender = products) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  productsToRender.forEach(product => {
    const stockClass = product.stock === 0 ? 'out' : product.stock < 5 ? 'low' : '';
    const stockText = product.stock === 0 ? 'Agotado' : `Stock: ${product.stock}`;

    const productCard = `
          <div class="product-card" data-category="${product.category}">
            <div class="card-image">${product.image}</div>
            <div class="category">${product.category}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-info">
              <div class="price">S/. ${product.price.toFixed(2)}</div>
              <div class="stock ${stockClass}">${stockText}</div>
            </div>
            <div class="product-actions">
              <button class="add-to-cart-btn" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                ${product.stock === 0 ? 'Agotado' : 'Agregar'}
              </button>
              <button class="quick-view-btn" onclick="quickView(${product.id})">👁️</button>
            </div>
          </div>
        `;
    grid.innerHTML += productCard;
  });
}

// Filtrar productos
function filterProducts(category) {
  currentFilter = category;
  const filtered = category === 'todos' ? products : products.filter(p => p.category === category);
  renderProducts(filtered);

  // Actualizar botones activos
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    }
  });
}

// Buscar productos
function searchProducts() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  let filtered = currentFilter === 'todos' ? products : products.filter(p => p.category === currentFilter);

  if (searchTerm) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
  }

  renderProducts(filtered);
}

// Agregar al carrito
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product && product.stock > 0) {
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity++;
      } else {
        alert('No hay suficiente stock disponible');
        return;
      }
    } else {
      cart.push({...product, quantity: 1});
    }

    updateCartDisplay();
    renderProducts(); // Re-renderizar para actualizar stock
  }
}

// Actualizar visualización del carrito
function updateCartDisplay() {
  const cartBadge = document.getElementById('cartBadge');
  const cartItems = document.getElementById('cartItems');
  const totalAmount = document.getElementById('totalAmount');

  // Actualizar badge
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;
  cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';

  // Actualizar items del carrito
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    cartItems.innerHTML += `
          <div class="cart-item">
            <div style="font-size: 2rem;">${item.image}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">S/. ${item.price.toFixed(2)} c/u</div>
              <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="color: #e0e0e0; margin: 0 0.5rem;">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: 0.5rem; background: rgba(239, 68, 68, 0.2); border-color: rgba(239, 68, 68, 0.3);">🗑️</button>
              </div>
            </div>
          </div>
        `;
  });

  totalAmount.textContent = total.toFixed(2);
}

// Actualizar cantidad
function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  const product = products.find(p => p.id === productId);

  if (item) {
    const newQuantity = item.quantity + change;
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else if (newQuantity <= product.stock) {
      item.quantity = newQuantity;
      updateCartDisplay();
    } else {
      alert('No hay suficiente stock disponible');
    }
  }
}

// Remover del carrito
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartDisplay();
}

// Toggle carrito
function toggleCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  cartSidebar.classList.toggle('open');
}

// Vista rápida
function quickView(productId) {
  const product = products.find(p => p.id === productId);
  alert(`Producto: ${product.name}\nPrecio: S/. ${product.price.toFixed(2)}\nStock: ${product.stock}\nCategoría: ${product.category}`);
}

// Procesar venta
function checkout() {
  if (cart.length === 0) {
    alert('El carrito está vacío');
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemsText = cart.map(item => `${item.name} (x${item.quantity})`).join('\n');

  if (confirm(`¿Confirmar venta?\n\n${itemsText}\n\nTotal: S/. ${total.toFixed(2)}`)) {
    // Actualizar stock
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      product.stock -= item.quantity;
    });

    alert('¡Venta procesada exitosamente!');
    cart = [];
    updateCartDisplay();
    renderProducts();
    toggleCart();
  }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  renderProducts();

  // Filtros
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => filterProducts(btn.dataset.category));
  });

  // Búsqueda
  document.getElementById('searchInput').addEventListener('input', searchProducts);
});

document.addEventListener('DOMContentLoaded', function() {
  // Buscar el botón de "Cerrar Sesión" y agregar el evento
  const logoutLink = document.querySelector('.nav-link[href="#"]:last-child');
  if (logoutLink && logoutLink.textContent.trim() === 'Cerrar Sesión') {
    logoutLink.addEventListener('click', function(e) {
      e.preventDefault();

      // Confirmar antes de cerrar sesión
      if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        // Redirigir a la página de login
        window.location.href = 'pagina.html';
      }
    });
  }
});
