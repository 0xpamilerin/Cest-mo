// ============================================================
// C'EST MO — FASHION CATALOGUE
// script.js
// ============================================================

// ── CATALOGUE DATA ──────────────────────────────────────────
const WHATSAPP = '2348123873565';

// ⚡ UPDATE THIS after deploying to Netlify (or any host).
// This is the ONLY line you need to change for WhatsApp link previews to work.
// Example: 'https://cestmo.netlify.app'
const SITE_URL = 'https://cest-mo.netlify.app';

// Sync the Open Graph meta tags in <head> with SITE_URL
function syncOgTags() {
  const base = SITE_URL.replace(/\/$/, ''); // strip trailing slash
  const img  = `${base}/assets/images/hero_brand.webp`;
  const setContent = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('content', val);
  };
  setContent('og-url', base + '/');
  setContent('og-img', img);
  setContent('tw-img', img);
}

const catalogue = [
  // ─── ANKARA ───────────────────────────────────────────────
  {
    id: 1,
    name: 'The Odun Ankara Dress',
    category: 'ankara',
    label: 'Ankara',
    gender: 'Women',
    featured: true,
    description:
      'A breathtaking wrap-style Ankara dress that celebrates the richness of African print. The flared silhouette and structured bodice make this piece a showstopper at any occasion. Fully customisable in your choice of print and colour.',
    images: [
      'assets/images/ankara_dress_front.webp',
      'assets/images/ankara_dress_back.webp',
    ],
  },
  {
    id: 2,
    name: 'The Royale Ankara Gown',
    category: 'ankara',
    label: 'Ankara',
    gender: 'Women',
    featured: false,
    description:
      'Floor-length elegance in bold Ankara print. Structured shoulders, a fitted waist, and dramatic flare — this gown was made to command attention at every occasion.',
    images: [
      'assets/images/ankara_gown_front.webp',
    ],
  },

  // ─── ANKARA BAGGY PANTS ───────────────────────────────────
  {
    id: 3,
    name: 'The Eko Wide-Leg Set',
    category: 'baggy',
    label: 'Ankara Baggy Pants',
    gender: 'Unisex',
    featured: true,
    description:
      'Ultra-wide Ankara print pants paired with a matching cropped top. This co-ord set blends street culture with African heritage — perfect for the bold and the free.',
    images: [
      'assets/images/baggy_pants_front.webp',
      'assets/images/baggy_pants_side.webp',
    ],
  },
  {
    id: 4,
    name: 'The Ibadan Cargo Set',
    category: 'baggy',
    label: 'Ankara Baggy Pants',
    gender: 'Men',
    featured: false,
    description:
      'Relaxed-fit Ankara cargo pants with a matching short-sleeve shirt. The ultimate blend of comfort and African print excellence for the modern everyday look.',
    images: [
      'assets/images/baggy_coord_front.webp',
    ],
  },

  // ─── 2 PIECE ──────────────────────────────────────────────
  {
    id: 5,
    name: 'The Ife Co-ord Set',
    category: 'twopiece',
    label: '2 Piece',
    gender: 'Women',
    featured: true,
    description:
      'A perfectly matched two-piece set featuring a structured crop top and tailored wide-leg trousers. Clean lines, premium fabric, effortless sophistication for the modern Nigerian woman.',
    images: [
      'assets/images/twopiece_women_front.webp',
      'assets/images/twopiece_women_back.webp',
    ],
  },
  {
    id: 6,
    name: 'The Aso-Oke Suit Set',
    category: 'twopiece',
    label: '2 Piece',
    gender: 'Men',
    featured: false,
    description:
      'A sharp, modern two-piece suit in premium Aso-Oke inspired fabric. Slim-cut jacket and tailored trousers — the definitive power suit for the modern Nigerian gentleman.',
    images: [
      'assets/images/twopiece_men_front.webp',
    ],
  },

  // ─── UNISEX SHIRTS ────────────────────────────────────────
  {
    id: 7,
    name: 'The Oversized Ankara Shirt',
    category: 'shirts',
    label: 'Unisex Shirts',
    gender: 'Unisex',
    featured: true,
    description:
      'Oversized, relaxed, and unapologetically bold. This Ankara-print shirt is designed for those who wear culture like a crown. One silhouette fits all — style it your way.',
    images: [
      'assets/images/unisex_shirt_front.webp',
      'assets/images/unisex_shirt_back.webp',
    ],
  },
  {
    id: 8,
    name: 'The Heritage Print Shirt',
    category: 'shirts',
    label: 'Unisex Shirts',
    gender: 'Unisex',
    featured: false,
    description:
      'A fitted button-down shirt in a striking heritage print. Versatile enough for casual days and formal evenings — a wardrobe staple for every occasion.',
    images: [
      'assets/images/unisex_shirt_print.webp',
    ],
  },

  // ─── BUBU ─────────────────────────────────────────────────
  {
    id: 9,
    name: 'The Empress Bubu',
    category: 'bubu',
    label: 'Bubu',
    gender: 'Women',
    featured: true,
    description:
      'Luxuriously wide and floor-sweeping, the Empress Bubu is hand-embellished with delicate embroidery along the neckline. Draped in premium French lace, this piece elevates traditional wear to haute couture.',
    images: [
      'assets/images/bubu_realistic_front.webp',
      'assets/images/bubu_luxury_side.webp',
    ],
  },
  {
    id: 10,
    name: 'The Classic Kaftan Bubu',
    category: 'bubu',
    label: 'Bubu',
    gender: 'Unisex',
    featured: false,
    description:
      'A clean, structured kaftan-style Bubu in rich solid fabric. Minimal yet commanding — the essence of quiet luxury in Nigerian fashion. Available in all sizes.',
    images: [
      'assets/images/bubu_classic_front.webp',
    ],
  },
];

// ── STATE ────────────────────────────────────────────────────
let activeCategory = 'all';
let activeGender   = 'all';
let selectedItem   = null;
let currentImgIdx  = 0;
let currentPage    = 1;
const itemsPerPage = 4; // Set to 4 to demonstrate the Load More button

let currentLayout = 'grid'; // 'grid' or 'catalogue'
let wishlist = JSON.parse(localStorage.getItem('cestMoWishlist') || '[]');

// ── PRICING & CURRENCY ───────────────────────────────────────
const exchangeRates = {
  NGN: 1,
  USD: 1 / 1500, // Approx 1500 NGN to 1 USD
  GBP: 1 / 1900  // Approx 1900 NGN to 1 GBP
};
const currencySymbols = { NGN: '₦', USD: '$', GBP: '£' };
let currentCurrency = 'NGN';

// Apply base NGN prices to catalogue if missing
catalogue.forEach(item => {
  if (!item.price) item.price = item.featured ? 65000 : 45000;
});

function formatPrice(baseNgn) {
  const converted = baseNgn * exchangeRates[currentCurrency];
  const rounded = currentCurrency === 'NGN' ? Math.round(converted / 1000) * 1000 : Math.ceil(converted);
  return `${currencySymbols[currentCurrency]} ${rounded.toLocaleString()}`;
}

function changeCurrency(cur) {
  currentCurrency = cur;
  renderCatalogue(activeCategory, activeGender);
  if (selectedItem) {
    const pEl = document.getElementById('modal-price');
    if (pEl) pEl.textContent = formatPrice(selectedItem.price);
  }
}

// ── DOM ──────────────────────────────────────────────────────
const grid     = document.getElementById('catalogue-grid');
const empty    = document.getElementById('grid-empty');
const catBtns  = document.querySelectorAll('[data-category]');

// ── LAYOUT CLASSES ───────────────────────────────────────────
function applyGridLayout() {
  if (currentLayout === 'grid') {
    grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8';
  } else {
    grid.className = 'grid grid-cols-1 md:grid-cols-2 gap-y-24 gap-x-12';
  }
}

// ── PLACEHOLDER COLORS per category ─────────────────────────
const placeholderColors = {
  ankara:   ['#3B1F0A','#6B3A1F'],
  baggy:    ['#0A2A1A','#1A4A2A'],
  twopiece: ['#1A0A2A','#3A1A4A'],
  shirts:   ['#0A1A2A','#1A3A5A'],
  bubu:     ['#2A1A0A','#4A3A1A'],
};

function placeholderGradient(category) {
  const c = placeholderColors[category] || ['#1a1a1a','#2a2a2a'];
  return `linear-gradient(135deg, ${c[0]}, ${c[1]})`;
}

// ── RENDER CATALOGUE ─────────────────────────────────────────
function renderCatalogue(cat = activeCategory, gen = activeGender, resetPage = true) {
  if (resetPage) currentPage = 1;

  let list = catalogue;
  if (cat !== 'all') list = list.filter(i => i.category === cat);
  if (gen !== 'all') list = list.filter(i => i.gender.toLowerCase() === gen.toLowerCase());

  const visibleList = list.slice(0, currentPage * itemsPerPage);

  grid.innerHTML = '';
  applyGridLayout();
  updateWishlistCounts();

  const loadMoreContainer = document.getElementById('load-more-container');

  if (visibleList.length === 0) {
    empty.classList.remove('hidden');
    if (loadMoreContainer) loadMoreContainer.classList.add('hidden');
    return;
  }
  empty.classList.add('hidden');

  visibleList.forEach((item, idx) => {
    const card = buildCard(item, idx);
    grid.appendChild(card);
  });

  if (loadMoreContainer) {
    if (visibleList.length < list.length) {
      loadMoreContainer.classList.remove('hidden');
    } else {
      loadMoreContainer.classList.add('hidden');
    }
  }

  // Stagger observe
  setTimeout(initObserver, 60);
}

function loadMoreItems() {
  currentPage++;
  renderCatalogue(activeCategory, activeGender, false);
}

// ── BUILD CARD ───────────────────────────────────────────────
function buildCard(item, idx) {
  const card = document.createElement('div');
  card.className = 'catalogue-card group cursor-pointer w-full';
  card.style.transitionDelay = `${idx * 0.06}s`;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `View ${item.name}`);
  card.tabIndex = 0;

  const bg   = placeholderGradient(item.category);

  card.innerHTML = `
    <div class="overflow-hidden aspect-[4/5] relative" style="background:${bg};">
      <img
        src="${item.images[0]}"
        alt="${item.name}"
        class="img-cover w-full h-full object-cover"
        loading="lazy"
        onerror="this.style.display='none'"
      />
      <!-- hover overlay -->
      <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <!-- category badge -->
      <div class="absolute top-4 left-4">
        <span class="text-[9px] uppercase tracking-[0.25em] text-white/80 bg-black/40 backdrop-blur-md px-3 py-[5px]">
          ${item.label}
        </span>
      </div>

      <!-- wishlist button -->
      <button onclick="event.stopPropagation(); toggleWishlist(${item.id})" class="absolute top-4 right-4 text-white/50 hover:text-gold transition-colors z-20" aria-label="Wishlist">
        <svg class="w-6 h-6 ${wishlist.includes(item.id) ? 'fill-gold text-gold' : ''} wishlist-icon-${item.id}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <!-- image count badge -->
      ${item.images.length > 1 ? `
      <div class="absolute bottom-4 right-4">
        <span class="text-[9px] uppercase tracking-widest text-white/80 bg-black/40 backdrop-blur-md px-2 py-1">
          ${item.images.length} VIEWS
        </span>
      </div>` : ''}
      
      <!-- CTA button on hover -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100 pointer-events-none">
        <span class="px-6 py-3 border border-white text-white text-[10px] uppercase tracking-[0.3em] backdrop-blur-sm pointer-events-auto hover:bg-white hover:text-black transition-colors duration-300" onclick="event.stopPropagation(); openProductModal(${item.id})">
          Discover
        </span>
      </div>
    </div>
    <div class="pt-5 pb-2 flex flex-col items-center text-center gap-1">
      <h3 class="font-display text-xl text-white/90 leading-snug">${item.name}</h3>
      <p class="text-[10px] text-white/50 uppercase tracking-[0.2em] mb-1">${item.gender}</p>
      <p class="font-sans text-[11px] text-gold tracking-widest">${formatPrice(item.price)}</p>
    </div>
  `;

  card.addEventListener('click', () => openProductModal(item.id));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openProductModal(item.id);
  });

  return card;
}

// ── INTERSECTION OBSERVER ────────────────────────────────────
function initObserver() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.catalogue-card').forEach(c => obs.observe(c));
}

// ── PRODUCT MODAL ────────────────────────────────────────────
function openProductModal(id) {
  selectedItem  = catalogue.find(i => i.id === id);
  if (!selectedItem) return;

  currentImgIdx = 0;

  const mainImg = document.getElementById('modal-main-image');
  mainImg.src   = selectedItem.images[0];
  mainImg.style.opacity = '1';

  document.getElementById('modal-item-name').textContent  = selectedItem.name;
  document.getElementById('modal-cat-label').textContent  = selectedItem.label;
  document.getElementById('modal-item-desc').textContent = selectedItem.description;
  document.getElementById('modal-gender').textContent    = selectedItem.gender;
  document.getElementById('modal-price').textContent     = formatPrice(selectedItem.price);
  document.getElementById('modal-view-badge').textContent = 'View 1';

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  if (selectedItem.images.length > 1) {
    prevBtn.classList.remove('hidden'); prevBtn.classList.add('flex');
    nextBtn.classList.remove('hidden'); nextBtn.classList.add('flex');
  } else {
    prevBtn.classList.add('hidden'); prevBtn.classList.remove('flex');
    nextBtn.classList.add('hidden'); nextBtn.classList.remove('flex');
  }

  renderThumbs();
  showModal('product-modal');
}

function renderThumbs() {
  const container = document.getElementById('modal-thumbnails');

  if (selectedItem.images.length <= 1) {
    container.innerHTML = `
      <div class="flex items-center gap-2 py-2 px-2 text-white/20 text-[10px] uppercase tracking-widest">
        <svg class="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
        Additional views coming soon
      </div>`;
    return;
  }

  const bg = placeholderGradient(selectedItem.category);

  container.innerHTML = selectedItem.images.map((src, i) => `
    <button
      id="thumb-${i}"
      onclick="goToImage(${i})"
      aria-label="View ${i + 1}"
      class="flex-shrink-0 w-[72px] h-[88px] overflow-hidden border-2 transition-all duration-300 ${i === 0 ? 'border-gold' : 'border-white/12 hover:border-white/30'}"
      style="background:${bg};"
    >
      <img src="${src}" alt="View ${i + 1}" class="w-full h-full object-cover" onerror="this.style.display='none'" />
    </button>
  `).join('');
}

function goToImage(idx) {
  if (!selectedItem || idx < 0 || idx >= selectedItem.images.length) return;
  currentImgIdx = idx;

  const mainImg = document.getElementById('modal-main-image');
  mainImg.style.opacity = '0';
  setTimeout(() => {
    mainImg.src = selectedItem.images[idx];
    mainImg.style.opacity = '1';
  }, 200);

  document.getElementById('modal-view-badge').textContent = `View ${idx + 1}`;

  selectedItem.images.forEach((_, i) => {
    const t = document.getElementById(`thumb-${i}`);
    if (!t) return;
    t.classList.toggle('border-gold',      i === idx);
    t.classList.toggle('border-white/12',  i !== idx);
    t.classList.toggle('hover:border-white/30', i !== idx);
  });
}

function prevImage() { goToImage(currentImgIdx - 1); }
function nextImage() { goToImage(currentImgIdx + 1); }

// ── ORDER MODAL ──────────────────────────────────────────────
function openOrderModal() {
  if (!selectedItem) return;

  document.getElementById('order-item-name').textContent = selectedItem.name;
  const thumb = document.getElementById('order-thumb');
  thumb.src = selectedItem.images[0];
  thumb.style.background = placeholderGradient(selectedItem.category);

  const profile = JSON.parse(localStorage.getItem('cestMoProfile') || '{}');
  const form = document.getElementById('order-form');
  if (profile.fullName) form.fullName.value = profile.fullName;
  if (profile.bust) form.bust.value = profile.bust;
  if (profile.waist) form.waist.value = profile.waist;
  if (profile.hips) form.hips.value = profile.hips;
  if (profile.height) form.height.value = profile.height;

  closeModal('product-modal');
  showModal('order-modal');
}

// ── IMAGE HELPERS ────────────────────────────────────────────
async function copyImageToClipboard(src) {
  try {
    const res  = await fetch(src);
    const blob = await res.blob();
    const pngBlob = blob.type === 'image/png' ? blob : await convertToPng(blob);
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': pngBlob })
    ]);
    return true;
  } catch (err) {
    console.warn('Clipboard copy failed:', err);
    return false;
  }
}

async function convertToPng(blob) {
  return new Promise((resolve) => {
    const img    = new Image();
    const url    = URL.createObjectURL(blob);
    img.onload   = () => {
      const canvas = document.createElement('canvas');
      canvas.width  = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext('2d').drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      canvas.toBlob(resolve, 'image/png');
    };
    img.src = url;
  });
}

function autoDownloadImage(src, name) {
  try {
    const a    = document.createElement('a');
    a.href     = src;
    a.download = name.replace(/\s+/g, '-').toLowerCase() + '-reference.webp';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (e) { /* silent */ }
}

// ── ORDER SUBMIT ─────────────────────────────────────────────
async function submitOrder(e) {
  e.preventDefault();
  const f = e.target;

  const fullName = f.fullName.value.trim();
  const bust     = f.bust.value.trim();
  const waist    = f.waist.value.trim();
  const hips     = f.hips.value.trim();
  const height   = f.height.value.trim();
  const fabric   = f.fabric.value.trim();
  const timeline = f.timeline.value;
  const notes    = f.notes.value.trim() || 'None';
  const saveProf = document.getElementById('save-profile')?.checked;

  if (!fullName || !bust || !waist || !hips || !height || !fabric || !timeline) {
    flashError('Please fill in all required fields ✦');
    return;
  }

  if (saveProf) {
    localStorage.setItem('cestMoProfile', JSON.stringify({ fullName, bust, waist, hips, height }));
  } else {
    localStorage.removeItem('cestMoProfile');
  }

  const submitBtn = f.querySelector('button[type="submit"]');
  const origBtnHTML = submitBtn ? submitBtn.innerHTML : '';
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Preparing…'; }

  try {
    const imgSrc = selectedItem.images[0];
    const clipboardOK = await copyImageToClipboard(imgSrc);
    const catalogueLink = SITE_URL || window.location.origin;
    const msg =
`🌟 *ORDER — C'est Mo*

👗 *${selectedItem.name}*
📂 ${selectedItem.label}

📏 *MEASUREMENTS*
• Name: ${fullName}
• Bust/Chest: ${bust}
• Waist: ${waist}
• Hips: ${hips}
• Height: ${height}
• Fabric/Colour: ${fabric}
• Timeline: ${timeline}
• Notes: ${notes}

💰 Price: ${formatPrice(selectedItem.price)}

🔗 *View Catalogue:* ${catalogueLink}
✨ Via C'est Mo Catalogue`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
    closeModal('order-modal');

    if (clipboardOK) {
      showToast('📋 Image copied! In WhatsApp, paste it into the chat (Ctrl+V / long-press)', 9000);
    } else {
      autoDownloadImage(imgSrc, selectedItem.name);
      showToast('📎 Image downloaded! Attach it to the WhatsApp chat before sending.', 9000);
    }

  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origBtnHTML;
    }
  }
}

// ── FITTING MODAL ────────────────────────────────────────────
function openFittingModal() {
  document.getElementById('fitting-form').reset();
  closeModal('product-modal');
  showModal('fitting-modal');
}

function openFittingFromProduct() {
  closeModal('product-modal');
  openFittingModal();
}

function submitFitting(e) {
  e.preventDefault();
  const f = e.target;

  const name  = f.fName.value.trim();
  const phone = f.fPhone.value.trim();
  const date  = f.fDate.value;
  const time  = f.fTime.value;
  const notes = f.fNotes.value.trim() || 'None';

  if (!name || !phone || !date || !time) {
    flashError('Please fill in all required fields ✦');
    return;
  }

  const msg =
`📅 *FITTING APPOINTMENT — C'est Mo*

👤 *Name:* ${name}
📱 *My Phone:* ${phone}
📅 *Preferred Date:* ${date}
⏰ *Preferred Time:* ${time}
📝 *What I'm Looking For:* ${notes}

✨ _Sent via C'est Mo Catalogue_`;

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  closeModal('fitting-modal');
  showToast('Opening WhatsApp for your fitting 🎉');
}

// ── MODAL HELPERS ────────────────────────────────────────────
function showModal(id) {
  document.getElementById(id).classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  const open = ['product-modal','order-modal','fitting-modal','wishlist-modal']
    .some(mid => !document.getElementById(mid).classList.contains('hidden'));
  if (!open) document.body.classList.remove('overflow-hidden');
}

['product-modal','order-modal','fitting-modal','wishlist-modal'].forEach(id => {
  document.getElementById(id).addEventListener('click', (e) => {
    if (e.target.id === id) closeModal(id);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['product-modal','order-modal','fitting-modal','wishlist-modal'].forEach(id => {
      if (!document.getElementById(id).classList.contains('hidden')) closeModal(id);
    });
  }
  if (!document.getElementById('product-modal').classList.contains('hidden') && selectedItem) {
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft')  prevImage();
  }
});

(function () {
  let startX = 0;
  const el = document.getElementById('modal-main-image');
  el.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) dx < 0 ? nextImage() : prevImage();
  }, { passive: true });
})();

// ── TOAST ────────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, duration = 4000) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

function flashError(msg) {
  showToast(msg, 4000);
}

// ── CATEGORY FILTER ──────────────────────────────────────────
catBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    catBtns.forEach(b => {
      b.classList.remove('active');
    });
    btn.classList.add('active');
    
    document.querySelectorAll('.gender-btn').forEach(b => {
      b.classList.remove('active', 'text-gold', 'border-b', 'border-gold');
      b.classList.add('text-white/40');
      if(b.getAttribute('data-gender') === 'all') {
        b.classList.add('active', 'text-gold', 'border-b', 'border-gold');
        b.classList.remove('text-white/40');
      }
    });
    
    activeCategory = btn.getAttribute('data-category');
    activeGender = 'all';
    renderCatalogue(activeCategory, activeGender);
  });
});

// ── GENDER FILTER EVENTS ─────────────────────────────────────
document.querySelectorAll('.gender-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.gender-btn').forEach(b => {
      b.classList.remove('active', 'text-gold', 'border-b', 'border-gold');
      b.classList.add('text-white/40');
    });
    btn.classList.add('active', 'text-gold', 'border-b', 'border-gold');
    btn.classList.remove('text-white/40');
    
    activeGender = btn.getAttribute('data-gender').toLowerCase();
    renderCatalogue(activeCategory, activeGender);
  });
});

// ── INITIALIZATION ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Setup scroll reveal observer
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Store observer globally so we can observe newly rendered catalogue items
  window.revealObserver = observer;
  
  // Observe manually added reveal elements
  document.querySelectorAll('.reveal-element').forEach(el => {
    observer.observe(el);
  });
  
  renderCatalogue();
  syncOgTags();
});

// ── NAVBAR SCROLL EFFECT ─────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('nav-scrolled', window.scrollY > 60);
}, { passive: true });

// ── MOBILE MENU ──────────────────────────────────────────────
document.getElementById('mob-btn').addEventListener('click', () => {
  const menu = document.getElementById('mob-menu');
  const open  = !menu.classList.contains('hidden');
  menu.classList.toggle('hidden', open);
  document.getElementById('mob-icon-open').classList.toggle('hidden',  !open);
  document.getElementById('mob-icon-close').classList.toggle('hidden', open);
});

function closeMobMenu() {
  document.getElementById('mob-menu').classList.add('hidden');
  document.getElementById('mob-icon-open').classList.remove('hidden');
  document.getElementById('mob-icon-close').classList.add('hidden');
}

// ── SMOOTH SCROLL for nav links ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── FABRIC PICKER LOGIC ──────────────────────────────────────
document.querySelectorAll('.swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('border-gold'));
    sw.classList.add('border-gold');
    
    const fabricName = sw.getAttribute('data-fabric');
    document.getElementById('fabric-input').value = fabricName;
    document.getElementById('fabric-name').textContent = fabricName;
    document.getElementById('fabric-selection-text').classList.remove('hidden');
  });
});

// ── FAQ LOGIC ────────────────────────────────────────────────
function toggleFaq(el) {
  const content = el.querySelector('.faq-content');
  const icon = el.querySelector('.faq-icon');
  if (content.classList.contains('hidden')) {
    content.classList.remove('hidden');
    icon.style.transform = 'rotate(45deg)';
    icon.style.color = '#C9A96E';
  } else {
    content.classList.add('hidden');
    icon.style.transform = 'rotate(0deg)';
    icon.style.color = '';
  }
}

// ── MEASUREMENT GUIDE ────────────────────────────────────────
function openMeasurementGuide() {
  showModal('guide-modal');
}

// ── LAYOUT TOGGLES ─────────────────────────────────────────────
function setLayout(type) {
  currentLayout = type;
  const gridBtn = document.getElementById('layout-grid-btn');
  const catBtn  = document.getElementById('layout-cat-btn');

  applyGridLayout(); // single source of truth for class names

  if (type === 'grid') {
    gridBtn.classList.add('text-gold');
    catBtn.classList.remove('text-gold');
  } else {
    catBtn.classList.add('text-gold');
    gridBtn.classList.remove('text-gold');
  }
}

// ── WISHLIST LOGIC ───────────────────────────────────────────
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(itemId => itemId !== id);
  } else {
    wishlist.push(id);
  }
  localStorage.setItem('cestMoWishlist', JSON.stringify(wishlist));
  updateWishlistCounts();
  
  // Update icons on currently rendered cards
  document.querySelectorAll(`.wishlist-icon-${id}`).forEach(icon => {
    if (wishlist.includes(id)) {
      icon.classList.add('fill-gold', 'text-gold');
    } else {
      icon.classList.remove('fill-gold', 'text-gold');
    }
  });

  // If modal is open, re-render
  if (!document.getElementById('wishlist-modal').classList.contains('hidden')) {
    renderWishlist();
  }
}

function updateWishlistCounts() {
  const desk = document.getElementById('wishlist-count-desk');
  const mob = document.getElementById('wishlist-count-mob');
  const count = wishlist.length;
  
  [desk, mob].forEach(el => {
    if (!el) return;
    el.textContent = count;
    if (count > 0) {
      el.classList.remove('opacity-0');
      el.classList.add('opacity-100');
    } else {
      el.classList.add('opacity-0');
      el.classList.remove('opacity-100');
    }
  });
}

function openWishlistModal() {
  closeMobMenu();
  renderWishlist();
  showModal('wishlist-modal');
}

function removeWishlistItem(id) {
  toggleWishlist(id);
}

function renderWishlist() {
  const container = document.getElementById('wishlist-container');
  const emptyState = document.getElementById('wishlist-empty');
  const checkoutBtn = document.getElementById('wishlist-checkout-btn');

  container.innerHTML = '';

  if (wishlist.length === 0) {
    emptyState.classList.remove('hidden');
    checkoutBtn.classList.add('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  checkoutBtn.classList.remove('hidden');

  const items = wishlist.map(id => catalogue.find(i => i.id === id)).filter(Boolean);
  
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'flex items-center gap-4 bg-[#111] p-3 border border-white/5';
    el.innerHTML = `
      <div class="w-16 h-20 flex-shrink-0 bg-[#080808]">
        <img src="${item.images[0]}" alt="${item.name}" class="w-full h-full object-cover" />
      </div>
      <div class="flex-grow min-w-0">
        <h4 class="font-display text-white/90 text-lg truncate">${item.name}</h4>
        <p class="text-[9px] uppercase tracking-widest text-gold">${formatPrice(item.price)}</p>
      </div>
      <button onclick="removeWishlistItem(${item.id})" class="text-white/30 hover:text-red-400 p-2 transition-colors" aria-label="Remove">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    `;
    container.appendChild(el);
  });
}

function sendWishlistToWhatsApp() {
  if (wishlist.length === 0) return;
  const items = wishlist.map(id => catalogue.find(i => i.id === id)).filter(Boolean);
  
  let msg = `🌟 *WISHLIST BOOKING — C'est Mo*\n\nI am interested in fitting for the following pieces:\n\n`;
  
  items.forEach((item, idx) => {
    msg += `*${idx + 1}. ${item.name}*\n`;
    msg += `— Price: ${formatPrice(item.price)}\n\n`;
  });
  
  msg += `🔗 *View Catalogue:* ${SITE_URL || window.location.origin}\n✨ Via C'est Mo Wishlist`;
  
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  closeModal('wishlist-modal');
  showToast('Opening WhatsApp with your wishlist 🎉');
}

// ── INIT ─────────────────────────────────────────────────────
syncOgTags();     // keep OG meta tags in sync with SITE_URL
renderCatalogue();

