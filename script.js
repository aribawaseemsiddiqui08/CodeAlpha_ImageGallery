const photos = [
  { title: "Aurora Borealis", category: "nature", src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80", thumb: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=80" },
  { title: "Lavender Fields", category: "nature", src: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=800&q=80", thumb: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400&q=80" },
  { title: "Glowing Waterfall", category: "nature", src: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80", thumb: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=400&q=80" },
  { title: "Cherry Blossoms", category: "nature", src: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80", thumb: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&q=80" },
  { title: "New York City", category: "city", src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80", thumb: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80" },
  { title: "Dubai Skyline", category: "city", src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80", thumb: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80" },
  { title: "Paris at Night", category: "city", src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80", thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80" },
  { title: "White Tiger", category: "animals", src: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800&q=80", thumb: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400&q=80" },
  { title: "Snowy Wolf", category: "animals", src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80", thumb: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&q=80" },
  { title: "Red Panda", category: "animals", src: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", thumb: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&q=80" },
  { title: "Fluid Colors", category: "abstract", src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80", thumb: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&q=80" },
  { title: "Galaxy Spiral", category: "abstract", src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80", thumb: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80" },
  { title: "Neon Geometry", category: "abstract", src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80", thumb: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
  { title: "Elegant Dress", category: "fashion", src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80", thumb: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80" },
  { title: "Street Style", category: "fashion", src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80", thumb: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80" },
  { title: "Luxury Handbag", category: "fashion", src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", thumb: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80" },
  { title: "Floral Outfit", category: "fashion", src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80", thumb: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80" },
  { title: "Sushi Platter", category: "food", src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80", thumb: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80" },
  { title: "Chocolate Cake", category: "food", src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80", thumb: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80" },
  { title: "Fresh Burger", category: "food", src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", thumb: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
  { title: "Pasta Perfection", category: "food", src: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800&q=80", thumb: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80" }
];

let activeFilter = "all";
let searchQuery  = "";
let currentIndex = 0;
let favourites   = JSON.parse(localStorage.getItem("gallery-favs") || "[]");

const grid        = document.getElementById("gallery-grid");
const lightbox    = document.getElementById("lightbox");
const lbOverlay   = document.getElementById("lb-overlay");
const lbImg       = document.getElementById("lb-img");
const lbTitle     = document.getElementById("lb-title");
const lbCategory  = document.getElementById("lb-category");
const lbCounter   = document.getElementById("lb-counter");
const lbClose     = document.getElementById("lb-close");
const lbPrev      = document.getElementById("lb-prev");
const lbNext      = document.getElementById("lb-next");
const noResults   = document.getElementById("noResults");
const searchTermEl = document.getElementById("searchTerm");
const scrollTopBtn = document.getElementById("scrollTop");
const themeToggle  = document.getElementById("themeToggle");

// ── Theme Toggle ──
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  themeToggle.textContent = isDark ? "🌙" : "☀️";
});

// ── Scroll to top ──
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("visible", window.scrollY > 300);
});
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ── Category counts ──
function updateCounts() {
  const categories = ["all", "nature", "city", "animals", "abstract", "fashion", "food"];
  categories.forEach(cat => {
    const el = document.getElementById("count-" + cat);
    if (!el) return;
    const count = cat === "all" ? photos.length : photos.filter(p => p.category === cat).length;
    el.textContent = count;
  });
  const favEl = document.getElementById("count-favourites");
  if (favEl) favEl.textContent = favourites.length;
}

// ── Filtered photos ──
function getFiltered() {
  return photos.filter((p, i) => {
    const matchCat    = activeFilter === "all" || p.category === activeFilter || (activeFilter === "favourites" && favourites.includes(i));
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });
}

// ── Build grid ──
function buildGrid() {
  grid.innerHTML = "";
  const filtered = getFiltered();

  if (filtered.length === 0) {
    noResults.style.display = "block";
    searchTermEl.textContent = searchQuery || "favourites";
    return;
  }
  noResults.style.display = "none";

  filtered.forEach((photo, index) => {
    const globalIndex = photos.indexOf(photo);
    const isFav = favourites.includes(globalIndex);

    const card = document.createElement("div");
    card.className = "gallery-card";
    card.setAttribute("tabindex", "0");
    card.style.animationDelay = (index * 0.05) + "s";
    card.innerHTML = `
      <div class="skeleton"></div>
      <img src="${photo.thumb}" alt="${photo.title}" loading="lazy" />
      <button class="fav-btn ${isFav ? 'active' : ''}" data-index="${globalIndex}" title="Favourite">❤</button>
      <div class="card-overlay">
        <span class="eye-icon">👁</span>
        <div class="card-title">${photo.title}</div>
        <div class="card-category">${photo.category}</div>
      </div>
    `;

    const img = card.querySelector("img");
    img.addEventListener("load", () => {
      const sk = card.querySelector(".skeleton");
      if (sk) sk.style.display = "none";
    });

    const favBtn = card.querySelector(".fav-btn");
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(favBtn.dataset.index);
      if (favourites.includes(idx)) {
        favourites = favourites.filter(f => f !== idx);
        favBtn.classList.remove("active");
      } else {
        favourites.push(idx);
        favBtn.classList.add("active");
      }
      localStorage.setItem("gallery-favs", JSON.stringify(favourites));
      updateCounts();
      if (activeFilter === "favourites") buildGrid();
    });

    card.addEventListener("click", () => openLightbox(index));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") openLightbox(index);
    });

    grid.appendChild(card);
  });
}

// ── Filter buttons ──
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    buildGrid();
  });
});

// ── Search ──
document.getElementById("searchInput").addEventListener("input", function() {
  searchQuery = this.value.trim();
  buildGrid();
});

// ── Lightbox ──
function getVisiblePhotos() { return getFiltered(); }

function openLightbox(vIdx) {
  currentIndex = vIdx;
  updateLightboxContent();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateLightboxContent() {
  const visible = getVisiblePhotos();
  const photo   = visible[currentIndex];
  lbImg.classList.add("fading");
  setTimeout(() => {
    lbImg.src = photo.src;
    lbImg.alt = photo.title;
    lbTitle.textContent    = photo.title;
    lbCategory.textContent = photo.category.toUpperCase();
    lbCounter.textContent  = (currentIndex + 1) + " / " + visible.length;
    lbImg.classList.remove("fading");
  }, 180);
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

lbClose.addEventListener("click", closeLightbox);
lbOverlay.addEventListener("click", closeLightbox);

lbPrev.addEventListener("click", () => {
  const visible = getVisiblePhotos();
  currentIndex = (currentIndex - 1 + visible.length) % visible.length;
  updateLightboxContent();
});

lbNext.addEventListener("click", () => {
  const visible = getVisiblePhotos();
  currentIndex = (currentIndex + 1) % visible.length;
  updateLightboxContent();
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "ArrowRight") lbNext.click();
  if (e.key === "ArrowLeft")  lbPrev.click();
  if (e.key === "Escape")     closeLightbox();
});

updateCounts();
buildGrid();