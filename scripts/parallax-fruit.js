// --- Floating Fruit Arc Choreography & 3D Cursor Parallax ---
const bgGlow = document.getElementById("bgGlow");
const backLayer = document.getElementById("ingredientsBack");
const frontLayer = document.getElementById("ingredientsFront");

function renderIngredients(items, direction = 1) {
  // Animate existing fruit out before removing
  const oldFruits = document.querySelectorAll(".fruit-item");
  oldFruits.forEach(el => {
    el.style.setProperty("--exit-rot", `${direction * -45}deg`);
    el.classList.add("fruit-exit");
    setTimeout(() => el.remove(), 460);
  });

  // Spawn new fruit in an incoming arc
  items.forEach((item, index) => {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = "";
    img.className = item.far ? "fruit-item far" : "fruit-item";
    img.style.width = `${item.size}px`;
    img.style.height = `${item.size}px`;
    img.style.top = item.top || "auto";
    img.style.bottom = item.bottom || "auto";
    img.style.left = item.left || "auto";
    img.style.right = item.right || "auto";
    img.style.setProperty("--float-dur", item.dur || "4.6s");
    img.style.animationDelay = `${index * 0.35}s`;

    // Start offset on an incoming arc
    const startX = direction * 140;
    const startY = -60;
    img.style.opacity = "0";
    img.style.transform = `translate(${startX}px, ${startY}px) rotate(${item.rotate + direction * 40}deg) scale(0.55)`;

    img.onerror = () => {
      img.style.display = "none";
    };

    if (item.layer === "back") {
      backLayer.appendChild(img);
    } else {
      frontLayer.appendChild(img);
    }

    // Arc smoothly into final resting position
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        img.style.opacity = item.far ? "0.85" : "1";
        img.style.transform = `translate(0px, 0px) rotate(${item.rotate}deg) scale(1)`;
      });
    });
  });
}

// Mouse-move Spotlight & 3D Parallax
window.addEventListener("mousemove", (e) => {
  if (typeof isAnimating !== "undefined" && isAnimating) return;

  const xPercent = (e.clientX / window.innerWidth) * 100;
  const yPercent = (e.clientY / window.innerHeight) * 100;
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  bgGlow.style.background = `radial-gradient(circle at ${xPercent}% ${yPercent}%, var(--bg-primary) 0%, var(--bg-secondary) 75%)`;

  const activeCupImg = document.querySelector(".cup-slot.active img");
  if (activeCupImg) {
    activeCupImg.style.transform = `translate(${x * 12}px, ${y * 8}px) rotate(${x * 3}deg) scale(1.32)`;
  }
  backLayer.style.transform = `translate(${x * -28}px, ${y * -22}px)`;
  frontLayer.style.transform = `translate(${x * 42}px, ${y * 32}px)`;
});