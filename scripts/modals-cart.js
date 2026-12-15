// --- Interactive Modals & Order Cart ---
const overlay = document.getElementById("overlay");
const infoModal = document.getElementById("infoModal");
const modalContent = document.getElementById("modalContent");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

const INGREDIENT_DETAILS = {
  banana: [
    { name: "Cavendish Bananas", origin: "Ecuador • Organic", amount: "180g" },
    { name: "Madagascar Vanilla Bean", origin: "Cold-pressed extract", amount: "5ml" },
    { name: "Barista Oat Milk", origin: "Unsweetened", amount: "150ml" },
    { name: "Raw Wildflower Honey", origin: "Unfiltered", amount: "10g" }
  ],
  cherry: [
    { name: "Montmorency Tart Cherries", origin: "Michigan • Whole", amount: "160g" },
    { name: "Raw Cacao Nibs", origin: "Peru • Single-Origin", amount: "15g" },
    { name: "Roasted Almond Milk", origin: "House-made", amount: "150ml" },
    { name: "Frozen Banana", origin: "Natural creaminess", amount: "60g" }
  ],
  mango: [
    { name: "Alphonso Mango Puree", origin: "Ratnagiri • Tree-ripened", amount: "170g" },
    { name: "Organic Baby Spinach", origin: "Local hydroponic", amount: "45g" },
    { name: "Young Coconut Water", origin: "Electrolyte base", amount: "140ml" },
    { name: "Fresh Key Lime Zest", origin: "Cold-pressed", amount: "5g" }
  ],
  blueberry: [
    { name: "Wild Maine Blueberries", origin: "Lowbush • Antioxidant-rich", amount: "165g" },
    { name: "Organic Black Chia Seeds", origin: "Soaked omega-3 gel", amount: "18g" },
    { name: "Creamy Almond Butter", origin: "Stone-ground", amount: "20g" },
    { name: "Unsweetened Almond Milk", origin: "Chilled", amount: "150ml" }
  ]
};

let cart = {};

function closeAllPanels() {
  overlay.classList.remove("active");
  infoModal.classList.remove("active");
  cartDrawer.classList.remove("active");
}

function openModal(html) {
  closeAllPanels();
  modalContent.innerHTML = html;
  overlay.classList.add("active");
  infoModal.classList.add("active");
}

// 1. Flavors Menu Modal
document.getElementById("navFlavors").addEventListener("click", (e) => {
  e.preventDefault();
  const cards = flavorKeys.map(key => {
    const f = FLAVORS[key];
    return `
      <button class="flavor-card" onclick="selectFromModal('${key}')">
        <img src="${f.cup}" alt="${f.marquee}" />
        <div>
          <strong>${f.name.replace("<br />", " ")}</strong>
          <p style="font-size:0.82rem; opacity:0.75; margin-top:4px;">${f.price} • ${f.nutrition[0]}</p>
        </div>
      </button>
    `;
  }).join("");

  openModal(`
    <h2 class="modal-title">All Smoothies</h2>
    <p class="modal-sub">Select any blend to preview it on the stage.</p>
    <div class="flavors-grid">${cards}</div>
  `);
});

window.selectFromModal = (key) => {
  closeAllPanels();
  switchFlavor(key);
};

// 2. Ingredients Breakdown Modal (Dynamic for Active Flavor)
document.getElementById("navIngredients").addEventListener("click", (e) => {
  e.preventDefault();
  const activeKey = flavorKeys[currentIndex];
  const activeFlavor = FLAVORS[activeKey];
  const rows = INGREDIENT_DETAILS[activeKey].map(item => `
    <div class="ingredient-row">
      <div>
        <strong>${item.name}</strong>
        <div style="font-size:0.8rem; opacity:0.7;">${item.origin}</div>
      </div>
      <span style="opacity:0.85;">${item.amount}</span>
    </div>
  `).join("");

  openModal(`
    <h2 class="modal-title">${activeFlavor.name.replace("<br />", " ")}</h2>
    <p class="modal-sub">100% whole fruit, zero syrups, spun fresh to order.</p>
    <div class="ingredients-list">${rows}</div>
  `);
});

// 3. About Modal
document.getElementById("navAbout").addEventListener("click", (e) => {
  e.preventDefault();
  openModal(`
    <h2 class="modal-title">About Juices</h2>
    <p class="modal-sub">Blended Fresh, Poured Cold.</p>
    <p class="modal-body-text">
      We started with one simple rule: never use concentrates, ice fillers, or refined syrups. 
      Every cup is flash-chilled and spun to order using peak-harvest whole fruit, cold-pressed nut milks, 
      and organic superfoods.
    </p>
  `);
});

// 4. Order Now & Slide-Over Cart
function renderCart() {
  const keys = Object.keys(cart);
  if (keys.length === 0) {
    cartItemsEl.innerHTML = `<p style="opacity:0.7;">Your cup holder is empty.</p>`;
    cartTotalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  cartItemsEl.innerHTML = keys.map(key => {
    const item = FLAVORS[key];
    const qty = cart[key];
    const numericPrice = parseFloat(item.price.replace("$", ""));
    total += numericPrice * qty;

    return `
      <div class="cart-item">
        <img src="${item.cup}" alt="${item.marquee}" />
        <div class="cart-item-info">
          <strong>${item.name.replace("<br />", " ")}</strong>
          <div style="font-size:0.85rem; opacity:0.75;">${item.price} each</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty('${key}', -1)">−</button>
          <span>${qty}</span>
          <button class="qty-btn" onclick="updateQty('${key}', 1)">+</button>
        </div>
      </div>
    `;
  }).join("");

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

window.updateQty = (key, delta) => {
  cart[key] = (cart[key] || 0) + delta;
  if (cart[key] <= 0) delete cart[key];
  renderCart();
};

document.getElementById("orderBtn").addEventListener("click", () => {
  const activeKey = flavorKeys[currentIndex];
  cart[activeKey] = (cart[activeKey] || 0) + 1;
  renderCart();
  closeAllPanels();
  overlay.classList.add("active");
  cartDrawer.classList.add("active");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (Object.keys(cart).length === 0) return;
  cart = {};
  renderCart();
  cartItemsEl.innerHTML = `<p style="color:#86efac; font-weight:600;">✓ Order received! Spinning your smoothies fresh now.</p>`;
});

document.getElementById("closeModal").addEventListener("click", closeAllPanels);
document.getElementById("closeCart").addEventListener("click", closeAllPanels);
overlay.addEventListener("click", closeAllPanels);