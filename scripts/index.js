const FLAVORS = {
  banana: {
    badge: "01 / 04 • CLASSIC ENERGY",
    name: "Banana Cream<br />& Vanilla",
    marquee: "BANANA CREAM",
    desc: "Velvety ripe Cavendish bananas blended with Madagascar vanilla bean, organic oat milk, and a touch of raw honey.",
    nutrition: ["240 kcal", "Potassium Rich", "6g Plant Protein"],
    price: "$7.50",
    cup: "src/assets/cup-banana.png",
    ingredients: [
      { src: "src/assets/fruit-banana-slice-1.png", layer: "back",  top: "12%",    left: "27%",  size: 160, rotate: -24, far: true,  dur: "5.2s" },
      { src: "src/assets/fruit-banana-2.png",       layer: "back",  top: "8%",     right: "20%", size: 260, rotate: 18,  far: true,  dur: "6.1s" },
      { src: "src/assets/fruit-banana-slice-1.png", layer: "front", top: "30%",    left: "35%",  size: 140, rotate: 42,  far: false, dur: "4.4s" },
      { src: "src/assets/fruit-banana-2.png",       layer: "front", bottom: "18%", right: "29%", size: 230, rotate: -15, far: false, dur: "4.9s" },
      { src: "src/assets/fruit-banana-slice-1.png", layer: "back",  bottom: "12%", left: "32%",  size: 170, rotate: 30,  far: true,  dur: "5.7s" }
    ]
  },
  cherry: {
    badge: "02 / 04 • ANTIOXIDANT BOOST",
    name: "Ruby Cherry<br />& Cacao",
    marquee: "RUBY CHERRY",
    desc: "Tart Montmorency cherries whipped with raw dark cacao nibs, frozen banana, and chilled almond milk.",
    nutrition: ["230 kcal", "Antioxidants", "5g Fiber"],
    price: "$8.00",
    cup: "src/assets/cup-cherry.png",
    ingredients: [
      { src: "src/assets/cherry-1.png", layer: "back",  top: "12%",    left: "27%",  size: 180, rotate: -18, far: true,  dur: "5.0s" },
      { src: "src/assets/cherry-2.png", layer: "back",  top: "8%",     right: "20%", size: 320, rotate: 14,  far: false, dur: "6.3s" },
      { src: "src/assets/cherry-1.png", layer: "front", top: "28%",    right: "33%", size: 155, rotate: 35,  far: false, dur: "4.2s" },
      { src: "src/assets/cherry-2.png", layer: "front", bottom: "16%", left: "32%",  size: 290, rotate: -22, far: false, dur: "4.8s" },
      { src: "src/assets/cherry-1.png", layer: "back",  bottom: "12%", right: "31%", size: 175, rotate: 26,  far: true,  dur: "5.5s" }
    ]
  },
  mango: {
    badge: "03 / 04 • TROPICAL GREENS",
    name: "Green Mango<br />& Coconut",
    marquee: "GREEN MANGO",
    desc: "Alphonso mango puree balanced with organic baby spinach, fresh lime zest, and raw coconut water.",
    nutrition: ["210 kcal", "Vitamin C", "Electrolytes"],
    price: "$8.00",
    cup: "src/assets/cup-mango.png",
    ingredients: [
      { src: "src/assets/mango-1.png", layer: "back",  top: "11%",    left: "27%",  size: 175, rotate: -20, far: true,  dur: "5.4s" },
      { src: "src/assets/mango-2.png", layer: "back",  top: "10%",    right: "21%", size: 220, rotate: 22,  far: true,  dur: "6.0s" },
      { src: "src/assets/mango-1.png", layer: "front", top: "31%",    left: "35%",  size: 150, rotate: 38,  far: false, dur: "4.5s" },
      { src: "src/assets/mango-2.png", layer: "front", bottom: "18%", right: "30%", size: 195, rotate: -16, far: false, dur: "5.0s" },
      { src: "src/assets/mango-1.png", layer: "back",  bottom: "12%", left: "33%",  size: 170, rotate: 28,  far: true,  dur: "5.8s" }
    ]
  },
  blueberry: {
    badge: "04 / 04 • OMEGA SUPERFOOD",
    name: "Blueberry Blast<br />& Chia Seed",
    marquee: "BLUEBERRY BLAST",
    desc: "Wild Maine blueberries, frozen banana, organic chia seeds, and almond butter in a deep violet blend. Smooth and sustaining.",
    nutrition: ["255 kcal", "Omega-3 Chia", "9g Dietary Fiber"],
    price: "$8.50",
    cup: "src/assets/cup-blueberry.png",
    ingredients: [
      { src: "src/assets/blueberry-1.png", layer: "back",  top: "13%",    left: "27%",  size: 175, rotate: -15, far: true,  dur: "5.1s" },
      { src: "src/assets/blueberry-2.png", layer: "back",  top: "8%",     right: "20%", size: 290, rotate: 18,  far: false, dur: "6.2s" },
      { src: "src/assets/blueberry-1.png", layer: "front", top: "30%",    right: "33%", size: 150, rotate: 40,  far: false, dur: "4.3s" },
      { src: "src/assets/blueberry-2.png", layer: "front", bottom: "18%", left: "33%",  size: 260, rotate: -20, far: false, dur: "4.7s" },
      { src: "src/assets/blueberry-1.png", layer: "back",  bottom: "12%", right: "31%", size: 165, rotate: 25,  far: true,  dur: "5.6s" }
    ]
  }
};
const flavorKeys = Object.keys(FLAVORS);
let currentIndex = 0;
let isAnimating = false;
let activeSlot = "A";

const infoLeft = document.getElementById("infoLeft");
const badgeEl = document.getElementById("flavorBadge");
const titleEl = document.getElementById("flavorTitle");
const descEl = document.getElementById("flavorDesc");
const nutritionEl = document.getElementById("nutritionPills");
const priceEl = document.getElementById("flavorPrice");
const marqueeTrack = document.getElementById("bgMarqueeTrack");
const slotA = document.getElementById("cupSlotA");
const slotB = document.getElementById("cupSlotB");
const buttons = document.querySelectorAll(".thumb");

function switchFlavor(key) {
  const nextIndex = flavorKeys.indexOf(key);
  if (nextIndex === -1 || nextIndex === currentIndex || isAnimating) return;

  isAnimating = true;
  const direction = nextIndex > currentIndex ? 1 : -1;
  currentIndex = nextIndex;
  const data = FLAVORS[key];

  // Update active button & theme colors immediately
  buttons.forEach(btn => btn.classList.toggle("active", btn.dataset.target === key));
  document.body.dataset.flavor = key;

  // Slide the giant 4-word marquee track smoothly to the selected flavor
  marqueeTrack.style.transform = `translateX(-${nextIndex * 100}vw)`;

  // Simultaneous Dual-Cup Wheel Swap (no empty gap!)
  const outgoing = activeSlot === "A" ? slotA : slotB;
  const incoming = activeSlot === "A" ? slotB : slotA;
  activeSlot = activeSlot === "A" ? "B" : "A";

  incoming.querySelector("img").src = data.cup;
  incoming.className = `cup-slot ${direction === 1 ? "prep-right" : "prep-left"}`;
  void incoming.offsetWidth; // Force reflow

  outgoing.className = `cup-slot ${direction === 1 ? "exit-left" : "exit-right"}`;
  incoming.className = "cup-slot active";

  // Arc out old fruit & arc in new fruit simultaneously
  renderIngredients(data.ingredients, direction);

  // Staggered text update
  infoLeft.classList.add("fade");
  setTimeout(() => {
    badgeEl.textContent = data.badge;
    titleEl.innerHTML = data.name;
    descEl.textContent = data.desc;
    priceEl.textContent = data.price;
    nutritionEl.innerHTML = data.nutrition.map(tag => `<span>${tag}</span>`).join("");
    infoLeft.classList.remove("fade");
  }, 240);

  setTimeout(() => {
    isAnimating = false;
  }, 750);
}

// Thumbnail click listeners
buttons.forEach(btn => {
  btn.addEventListener("click", () => switchFlavor(btn.dataset.target));
});

// Keyboard Arrow navigation
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    switchFlavor(flavorKeys[(currentIndex + 1) % flavorKeys.length]);
  } else if (e.key === "ArrowLeft") {
    switchFlavor(flavorKeys[(currentIndex - 1 + flavorKeys.length) % flavorKeys.length]);
  }
});

// Initialize default banana ingredients
renderIngredients(FLAVORS.banana.ingredients, 1);