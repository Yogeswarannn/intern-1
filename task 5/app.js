// ===========================
// BRUTASHOP — App Logic
// ===========================

// ---------- PRODUCT DATA ----------
const products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "electronics",
    emoji: "🎧",
    bgColor: "#dbeafe",
    rating: 4.5,
    stars: 5,
    filledStars: 4,
    halfStar: true,
    price: 129.99,
    offerPrice: 79.99,
    badge: "32% OFF",
  },
  {
    id: 2,
    name: "Retro Denim Jacket",
    category: "fashion",
    emoji: "🧥",
    bgColor: "#fce7f3",
    rating: 4.2,
    stars: 5,
    filledStars: 4,
    halfStar: false,
    price: 89.99,
    offerPrice: 54.99,
    badge: "39% OFF",
  },
  {
    id: 3,
    name: "Smart Home Speaker",
    category: "electronics",
    emoji: "🔊",
    bgColor: "#d1fae5",
    rating: 4.7,
    stars: 5,
    filledStars: 5,
    halfStar: false,
    price: 199.99,
    offerPrice: 149.99,
    badge: "25% OFF",
  },
  {
    id: 4,
    name: "Ceramic Plant Pot Set",
    category: "home",
    emoji: "🪴",
    bgColor: "#fef3c7",
    rating: 4.0,
    stars: 5,
    filledStars: 4,
    halfStar: false,
    price: 34.99,
    offerPrice: 24.99,
    badge: null,
  },
  {
    id: 5,
    name: "Pro Running Shoes",
    category: "sports",
    emoji: "👟",
    bgColor: "#ede9fe",
    rating: 4.8,
    stars: 5,
    filledStars: 5,
    halfStar: false,
    price: 159.99,
    offerPrice: 109.99,
    badge: "BESTSELLER",
  },
  {
    id: 6,
    name: "Creative Coding Handbook",
    category: "books",
    emoji: "📖",
    bgColor: "#ffedd5",
    rating: 4.3,
    stars: 5,
    filledStars: 4,
    halfStar: false,
    price: 39.99,
    offerPrice: 24.99,
    badge: null,
  },
  {
    id: 7,
    name: "Luxury Skincare Set",
    category: "beauty",
    emoji: "✨",
    bgColor: "#fdf2f8",
    rating: 4.6,
    stars: 5,
    filledStars: 5,
    halfStar: false,
    price: 79.99,
    offerPrice: 59.99,
    badge: "NEW",
  },
  {
    id: 8,
    name: "Building Blocks Mega Pack",
    category: "toys",
    emoji: "🧱",
    bgColor: "#ecfccb",
    rating: 4.4,
    stars: 5,
    filledStars: 4,
    halfStar: true,
    price: 49.99,
    offerPrice: 34.99,
    badge: null,
  },
];

// ---------- STATE ----------
let cart = [];
let activeCategory = "all";

// ---------- DOM ELEMENTS ----------
const productGrid = document.getElementById("productGrid");
const productsTitle = document.getElementById("productsTitle");
const cartBadge = document.getElementById("cartBadge");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const mobileSearchInput = document.getElementById("mobileSearchInput");
const searchResults = document.getElementById("searchResults");
const profileModal = document.getElementById("profileModal");
const profileOverlay = document.getElementById("profileOverlay");
const mobileNav = document.getElementById("mobileNav");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

// ---------- RENDER PRODUCTS ----------
function renderStars(filledStars, halfStar, totalStars) {
  let html = "";
  for (let i = 0; i < totalStars; i++) {
    if (i < filledStars) {
      html += '<span class="star">★</span>';
    } else if (i === filledStars && halfStar) {
      html += '<span class="star">★</span>'; // simplified half star
    } else {
      html += '<span class="star empty">★</span>';
    }
  }
  return html;
}

function getDiscount(price, offerPrice) {
  return Math.round(((price - offerPrice) / price) * 100);
}

function renderProducts(filteredProducts) {
  productGrid.innerHTML = "";

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
        <span style="font-size: 3rem;">🔍</span>
        <p style="font-weight: 700; font-size: 1.2rem; margin-top: 12px;">No products found</p>
        <p style="color: #888; margin-top: 6px;">Try a different category or search term</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach((product) => {
    const discount = getDiscount(product.price, product.offerPrice);
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ""}
      <div class="product-image" style="background: ${product.bgColor};">
        <span class="product-emoji">${product.emoji}</span>
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-stars">
          ${renderStars(product.filledStars, product.halfStar, product.stars)}
          <span class="product-rating-num">(${product.rating})</span>
        </div>
        <div class="product-prices">
          <span class="product-offer-price">$${product.offerPrice.toFixed(2)}</span>
          <span class="product-original-price">$${product.price.toFixed(2)}</span>
          <span class="product-discount">${discount}% off</span>
        </div>
      </div>
      <div class="product-actions">
        <button class="add-to-cart-btn" data-id="${product.id}">ADD TO CART</button>
      </div>
    `;
    productGrid.appendChild(card);
  });

  // Add to cart listeners
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    });
  });
}

// ---------- CATEGORY FILTERING ----------
function filterByCategory(category) {
  activeCategory = category;

  // Update active chip
  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === category);
  });

  // Update title
  if (category === "all") {
    productsTitle.textContent = "ALL PRODUCTS";
  } else {
    productsTitle.textContent = category.toUpperCase();
  }

  // Filter and render
  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);
  renderProducts(filtered);
}

document.querySelectorAll(".category-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    filterByCategory(chip.dataset.category);
    // Scroll to products
    document.getElementById("productsSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ---------- SEARCH ----------
function handleSearch(query) {
  const q = query.toLowerCase().trim();

  if (q.length === 0) {
    searchResults.classList.remove("active");
    searchResults.innerHTML = "";
    return;
  }

  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );

  if (results.length === 0) {
    searchResults.innerHTML = `<div class="search-no-results">No results for "${query}"</div>`;
    searchResults.classList.add("active");
    return;
  }

  searchResults.innerHTML = results
    .map(
      (p) => `
    <div class="search-result-item" data-category="${p.category}" data-id="${p.id}">
      <span class="search-result-emoji">${p.emoji}</span>
      <div class="search-result-info">
        <span class="search-result-name">${p.name}</span>
        <span class="search-result-price">$${p.offerPrice.toFixed(2)}</span>
      </div>
    </div>
  `
    )
    .join("");
  searchResults.classList.add("active");

  // Click on search result
  document.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      const cat = item.dataset.category;
      filterByCategory(cat);
      searchResults.classList.remove("active");
      searchInput.value = "";
      document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
    });
  });
}

searchInput.addEventListener("input", (e) => handleSearch(e.target.value));

// Mobile search
mobileSearchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (q.length === 0) {
    const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);
    renderProducts(filtered);
    return;
  }
  const results = products.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
  renderProducts(results);
});

// Close search on click outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-search")) {
    searchResults.classList.remove("active");
  }
});

// ---------- CART ----------
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty" id="cartEmpty">
        <span class="cart-empty-icon">🛒</span>
        <p>Your cart is empty</p>
        <button class="btn-primary" onclick="closeCart(); document.getElementById('productsSection').scrollIntoView({behavior:'smooth'});">START SHOPPING</button>
      </div>
    `;
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "block";
  const totalPrice = cart.reduce((sum, item) => sum + item.offerPrice * item.qty, 0);
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">$${(item.offerPrice * item.qty).toFixed(2)}</span>
        <div class="cart-item-controls">
          <button class="cart-qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="cart-qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">REMOVE</button>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

function openCart() {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Mobile cart link
document.getElementById("mobileCartLink").addEventListener("click", (e) => {
  e.preventDefault();
  hamburgerBtn.classList.remove("active");
  mobileNav.classList.remove("active");
  openCart();
});

// Checkout
document.getElementById("checkoutBtn").addEventListener("click", () => {
  showToast("🎉 Checkout successful! (Demo)");
  cart = [];
  updateCart();
  closeCart();
});

// ---------- PROFILE ----------
function openProfile() {
  profileModal.classList.add("active");
  profileOverlay.classList.add("active");
}

function closeProfile() {
  profileModal.classList.remove("active");
  profileOverlay.classList.remove("active");
}

document.getElementById("profileBtn").addEventListener("click", openProfile);
document.getElementById("profileClose").addEventListener("click", closeProfile);
profileOverlay.addEventListener("click", closeProfile);

// Mobile profile link
document.getElementById("mobileProfileLink").addEventListener("click", (e) => {
  e.preventDefault();
  hamburgerBtn.classList.remove("active");
  mobileNav.classList.remove("active");
  openProfile();
});

// ---------- HAMBURGER / MOBILE NAV ----------
hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("active");
  mobileNav.classList.toggle("active");
});

// ---------- ACCORDION ----------
document.querySelectorAll(".accordion-header").forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const isActive = item.classList.contains("active");

    // Close all
    document.querySelectorAll(".accordion-item").forEach((el) => {
      el.classList.remove("active");
      el.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
    });

    // Toggle clicked
    if (!isActive) {
      item.classList.add("active");
      header.setAttribute("aria-expanded", "true");
    }
  });
});

// ---------- SHOP NOW BUTTON ----------
document.getElementById("shopNowBtn").addEventListener("click", () => {
  document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cartShopBtn")?.addEventListener("click", () => {
  closeCart();
  document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
});

// ---------- TOAST ----------
let toastTimeout;
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("active");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("active");
  }, 2500);
}

// ---------- INIT ----------
renderProducts(products);
