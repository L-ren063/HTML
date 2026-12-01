const Geraldoshop = [
  { name: "shooty turret", price: 250, itemType: "defense", quantity: 4, description: "A permanent, hand-crafted dart shooting turret.." },
  { name: "shooty turret MK2", price: 300, itemType: "defense", quantity: 4, description: "A permanent, hand-crafted dart shooting turret. Upgraded! Fires faster and does more damage." },
  { name: "stack of old nails", price: 50, itemType: "defense", quantity: 10, description: "Yes it's just a stack of old nails but put them anywhere on the track and they'll handily pop those stray Bloons." },
  { name: "stack of old nails MK2", price: 100, itemType: "defense", quantity: 10, description: "Yes it's just a very large stack of old nails but put them anywhere on the track and they'll handily pop those stray Bloons." },
  { name: "stack of old nails MK3", price: 150, itemType: "defense", quantity: 10, description: "Yes it's just a GIANT NAIL MINE but put them anywhere on the track and they'll handily pop those stray Bloons." },
  { name: "creepy idol", price: 120, itemType: "debuff", quantity: 4, description: "Place this spooky looking idol near the track to scare some Bloons (even MOABs!) back where they came from." },
  { name: "jar of pickles", price: 150, itemType: "buff", quantity: 4, description: "Try these pickles on one of your Monkey Towers and it will hit harder, but shoot slower for a while." },
  { name: "Rare Quincy Action Figures", price: 750, itemType: "economy", quantity: 1, description: "Limited edition, mint condition original Quincy, Son of Quincy action figure! This is only going to go up in value so buy it now!" },
  { name: "see invisibility potion", price: 200, itemType: "buff", quantity: 2, description: "Whatever Monkey you gift with this extremely eficacious elixir will be able to see Camo Bloons with ease! Effects will wear off." },
  { name: "see invisibility potion Plus", price: 300, itemType: "buff", quantity: 2, description: "Whatever Monkey you gift with this extremely eficacious elixir will be able to see Camo Bloons with ease and do more damage to them! Effects will wear off." },
  { name: "Tube of Amaz-o-Glue", price: 150, itemType: "debuff", quantity: 3, description: "Truly amazing! Apply a tube of this modern marvel anywhere on the track and watch the next bunch of Bloons and even MOABs slow right down." },
  { name: "Sharpening Stone", price: 200, itemType: "buff", quantity: 3, description: "Sharpen those darts, friend! Apply this to your darts and blades and they'll be sharper than ever before. Runs out after 10 uses." },
  { name: "Sharpening Stone Plus", price: 250, itemType: "buff", quantity: 3, description: "Sharpen those darts, friend! Apply this to your darts and blades and they'll be sharper than ever before." },
  { name: "Worn Hero's Cape", price: 1750, itemType: "buff", quantity: 3, description: "All heroes wear capes! Give this to one of your Dart Monkeys and watch the transformation! Slightly used condition, only minor tiers, er, I mean tears." },
  { name: "Blade Trap", price: 650, itemType: "defense", quantity: 4, description: "Place this on the track and watch the first Bloons to touch it get shredded by the great whirling blades!" },
  { name: "Blade Trap MK2", price: 800, itemType: "defense", quantity: 4, description: "Place this on the track and watch the first Bloons to touch it get shredded by the great whirling blades! Newer more powerful model!" },
  { name: "Bottle of 'Gerry's Fire' Hot Sauce", price: 650, itemType: "attackers", quantity: 3, description: "2.8 million Bloonville units. Whoever tastes this special sauce will be spewing fire for a while! *May have unforeseen benefits." },
  { name: "Bottle of 'Gerry's Fire' Hot Sauce Plus", price: 800, itemType: "attackers", quantity: 3, description: "2.8 million Bloonville units. Whoever tastes this special sauce will be spewing fire for a while! Now with extra burny-ness." },
  { name: "Fertilizer", price: 300, itemType: "economy", quantity: 4, description: "Does that farm of yours have bananas? Want even more bananas? Sprinkle this extra-strength magical fertilizer directly on that farm and get more banana now!" },
  { name: "Pet Rabbit [RENT ONLY]", price: 1750, itemType: "defense", quantity: 1, description: "Sometimes all you need is a super cute wee bunny pet! Or several!" },
  { name: "Rejuv Potion", price: 2000, itemType: "misc", quantity: 2, description: "Drop this delicious drink anywhere and watch its rejuvenating powers restore lost lives and reset ability cooldowns." },
  { name: "Genie Bottle", price: 2500, itemType: "attackers", quantity: 2, description: "Summon a Genie Monkey from this brilliant blue bottle but beware, it won't last forever! (no wishes included with purchase)." },
  { name: "Genie Bottle Plus", price: 3000, itemType: "attackers", quantity: 2, description: "Summon a Genie Monkey from this brilliant gold bottle but beware, it won't last forever! (no wishes included with purchase). Extra attack now included." },
  { name: "Paragon Power Totem", price: 26000, itemType: "misc", quantity: 2, description: "Boost your next Paragon's powers with this mystical artifact..." },
];

localStorage.removeItem("geraldo_emporium_stock_v1");

const sortButtons = [...document.querySelectorAll(".sort-btn")];
const shopCards = [...document.querySelectorAll(".card")];
let cart = [];

const parseNumber = (val, fallback = 0) =>
  typeof val === "number" ? val : parseFloat(String(val ?? "").replace(/[^0-9.]/g, "")) || fallback;

const items = shopCards.map((card, index) => {
  const data = Geraldoshop[index] || {};
  const name = (card.querySelector(".card-title")?.textContent || data.name || "").trim();
  const price = parseNumber(data.price, parseNumber(card.querySelector(".card-price")?.textContent));
  const stock = typeof data.quantity === "number" ? data.quantity : parseNumber(card.dataset.stock);
  const category = (data.itemType || card.dataset.category || "").toLowerCase();
  const btn = card.querySelector(".card-btn");

  card.dataset.index = index;
  card.dataset.category = category;

  if (data.description && !card.querySelector(".card-desc")) {
    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = data.description;
    card.querySelector(".card-price")?.insertAdjacentElement("afterend", desc);
  }

  let stockEl = card.querySelector(".card-stock");
  if (!stockEl) {
    stockEl = document.createElement("p");
    stockEl.className = "card-stock";
    card.insertBefore(stockEl, btn || null);
  }

  btn?.addEventListener("click", () => addToCart(index));

  return { index, name, price, stock, category, card, stockEl, btn };
});

const getInCart = (index) => cart.find((i) => i.index === index)?.quantity || 0;
const getAvailable = (index) => Math.max(0, items[index].stock - getInCart(index));

function addToCart(index) {
  const item = items[index];
  if (!item) return;
  if (item.stock <= 0) return alert(`"${item.name}" is out of stock.`);
  if (getAvailable(index) <= 0) return alert(`Only ${item.stock} "${item.name}" available in stock.`);

  const entry = cart.find((i) => i.index === index);
  entry ? (entry.quantity += 1) : cart.push({ index, name: item.name, price: item.price, quantity: 1 });
  updateUI();
}

function removeFromCart(index) {
  const idx = cart.findIndex((i) => i.index === index);
  if (idx === -1) return;
  cart[idx].quantity > 1 ? (cart[idx].quantity -= 1) : cart.splice(idx, 1);
  updateUI();
}

function checkout() {
  if (!cart.length) return;
  for (const entry of cart) {
    const item = items[entry.index];
    if (entry.quantity > item.stock) {
      return alert(`Not enough stock for ${item.name} (${item.stock} left).`);
    }
  }
  for (const entry of cart) {
    items[entry.index].stock = Math.max(0, items[entry.index].stock - entry.quantity);
  }
  const totalCost = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  cart = [];
  updateUI();
  alert(`Total amount: $${totalCost} — Stock updated!`);
}

function renderStock() {
  for (const item of items) {
    const available = getAvailable(item.index);
    item.card.dataset.stock = available;

    if (item.stockEl) {
      item.stockEl.classList.remove("low-stock", "out-of-stock");
      if (available <= 0) {
        item.stockEl.textContent = item.stock <= 0 ? "Out of Stock" : "None left (all in cart)";
        item.stockEl.classList.add("out-of-stock");
      } else if (available === 1) {
        item.stockEl.textContent = "Only 1 left in stock!";
        item.stockEl.classList.add("low-stock");
      } else {
        item.stockEl.textContent = `In Stock: ${available}`;
      }
    }

    if (item.btn) {
      item.btn.disabled = available <= 0;
      item.btn.textContent = item.stock <= 0 ? "Sold Out" : available <= 0 ? "Max in Cart" : "Add To Cart";
    }
  }
}

function updateUI() {
  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalCost = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const toggleBtn = document.getElementById("cart-toggle-btn");
  const popupCount = document.getElementById("popup-cart-count");
  const popupItems = document.getElementById("popup-cart-items");
  const popupTotal = document.getElementById("popup-cart-total");
  const panel = document.getElementById("cart-panel");

  if (toggleBtn) toggleBtn.textContent = `Cart (${totalQty})`;
  if (popupCount) popupCount.textContent = totalQty;
  if (popupTotal) popupTotal.textContent = totalCost;

  const cartHtml = cart.length
    ? cart
        .map(
          (i) => `
          <div>
            <span>${i.quantity}x ${i.name} — $${i.price * i.quantity}</span>
            <button type="button" data-remove="${i.index}">Remove</button>
          </div>`
        )
        .join("")
    : "<p>Your cart is empty.</p>";

  if (popupItems) popupItems.innerHTML = cartHtml;
  if (panel) {
    panel.innerHTML = cart.length
      ? `${cartHtml}<p>Total: $${totalCost}</p><button type="button" data-checkout="true">Checkout</button>`
      : "<p>Your cart is empty.</p>";
  }

  renderStock();
}

function filterShopItems(filter = "All") {
  const normalized = (filter || "All").toLowerCase();
  for (const item of items) {
    item.card.style.display = normalized === "all" || item.category === normalized ? "" : "none";
  }
}

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sortButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    filterShopItems(button.dataset.sort);
  });
});

document.addEventListener("click", (e) => {
  const removeIndex = e.target.closest("[data-remove]")?.dataset.remove;
  if (removeIndex !== undefined) return removeFromCart(Number(removeIndex));
  if (e.target.closest("[data-checkout]")) return checkout();

  if (shopPopup?.style.display === "block" && !shopPopup.contains(e.target) && e.target !== shopPopupBtn) {
    setDisplay(shopPopup, false);
  }
});

const setDisplay = (el, force) => {
  if (!el) return;
  const next = typeof force === "boolean" ? force : el.style.display !== "block";
  el.style.display = next ? "block" : "none";
};

const cartPanel = document.getElementById("cart-panel");
const shopPopupBtn = document.getElementById("shop-popup-btn");
const shopPopup = document.getElementById("shop-popup");

document.getElementById("cart-toggle-btn")?.addEventListener("click", () => setDisplay(cartPanel));
document.getElementById("close-shop-popup")?.addEventListener("click", () => setDisplay(shopPopup, false));

shopPopupBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  updateUI();
  setDisplay(shopPopup);
});

filterShopItems(document.querySelector(".sort-btn.active")?.dataset.sort);
updateUI();