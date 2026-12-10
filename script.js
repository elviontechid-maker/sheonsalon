/* =========================================================
   She_On Salon — Hardened Interactive Studio Logic
   ========================================================= */
'use strict';

const SALON_WA_NUMBER = '6281809471782';
const BOOKING_COOLDOWN_MS = 15000;

const servicesData = Object.freeze([
  // Hair Treatment
  { id: 19, name: 'Smoothing', price: 195000, duration: 150, category: 'treatment', desc: 'Pelurusan rambut lurus natural, jatuh lembut & tidak kaku' },
  { id: 1, name: 'Bonding', price: 195000, duration: 150, category: 'treatment', desc: 'Pelurusan rambut halus & rapi' },
  { id: 2, name: 'Keratin', price: 195000, duration: 120, category: 'treatment', desc: 'Nutrisi protein agar rambut lembut berkilau' },
  { id: 3, name: 'Laminating', price: 195000, duration: 90, category: 'treatment', desc: 'Lapisan pelindung kilau batang rambut' },
  { id: 4, name: 'Creambath', price: 60000, duration: 60, category: 'treatment', desc: 'Perawatan krim nutrisi & pijat relaksasi' },
  { id: 5, name: 'Hairmask', price: 50000, duration: 60, category: 'treatment', desc: 'Masker intensif untuk rambut kering' },

  // Hair Coloring
  { id: 6, name: 'Cat Full', price: 195000, duration: 120, category: 'coloring', desc: 'Pewarnaan menyeluruh satu warna' },
  { id: 7, name: 'Balayage', price: 195000, duration: 180, category: 'coloring', desc: 'Gradasi warna natural berdimensi' },
  { id: 10, name: 'Ombre Colour', price: 195000, duration: 180, category: 'coloring', desc: 'Transisi gradasi warna terang di ujung rambut' },
  { id: 9, name: 'Peek A Boo', price: 195000, duration: 150, category: 'coloring', desc: 'Warna tersembunyi di lapisan dalam' },
  { id: 8, name: 'Highlight', price: 150000, duration: 150, category: 'coloring', desc: 'Aksen helai warna terang' },
  { id: 11, name: 'Colour Fashion', price: 350000, duration: 210, category: 'coloring', desc: 'Full fashion color & styling premium' },

  // Cut, Styling & Extension
  { id: 12, name: 'Potong Rambut', price: 50000, duration: 45, category: 'styling', desc: 'Haircut sesuai bentuk wajah' },
  { id: 13, name: 'Cuci Catok', price: 30000, duration: 45, category: 'styling', desc: 'Keramas segar & catok lurus natural' },
  { id: 14, name: 'Cuci Blow', price: 30000, duration: 45, category: 'styling', desc: 'Keramas & blow bervolume' },
  { id: 15, name: 'Cuci Curly', price: 35000, duration: 60, category: 'styling', desc: 'Keramas & styling wave/curly' },
  { id: 21, name: 'Hair Do', price: 75000, duration: 60, category: 'styling', desc: 'Sanggul modern & penataan rambut acara spesial' },
  { id: 23, name: 'Service / Pasang / Lepas Hair Extension (Per 50 Helai)', price: 100000, duration: 90, category: 'styling', desc: 'Pemasangan, perawatan, atau pelepasan hair extension per 50 helai' },

  // Face, Make Up & Nail
  { id: 16, name: 'Facial', price: 65000, duration: 60, category: 'beauty', desc: 'Pembersihan & perawatan kulit wajah' },
  { id: 17, name: 'Totok Wajah', price: 50000, duration: 45, category: 'beauty', desc: 'Akupresur wajah untuk relaksasi & aura segar' },
  { id: 18, name: 'Eyelash', price: 75000, duration: 90, category: 'beauty', desc: 'Pemasangan bulu mata lentik natural' },
  { id: 20, name: 'Make Up', price: 100000, duration: 90, category: 'beauty', desc: 'Rias wajah flawless untuk wisuda, pesta, dan acara spesial' },
  { id: 22, name: 'Nail Art', price: 75000, duration: 75, category: 'beauty', desc: 'Perawatan & hiasan kuku cantik modern' },
  { id: 24, name: 'Behel Gigi (Atas & Bawah)', price: 1000000, duration: 90, category: 'beauty', desc: 'Gigi atas Rp 500.000, gigi bawah Rp 500.000 (paket atas & bawah Rp 1.000.000)' }
]);

const lookbookData = Object.freeze([
  {
    id: 101,
    image: 'assets/Testi1.jpg',
    category: 'treatment',
    categoryLabel: 'Smoothing & Keratin',
    title: 'Hasil Smoothing & Keratin',
    quote: '“Rambut jadi jauh lebih lurus, lembut, dan jatuh rapi. Pengerjaan telaten dari awal sampai selesai.”',
    client: 'Klien She_On Salon — Cimahi',
    serviceIds: [19, 2]
  },
  {
    id: 102,
    image: 'assets/Testi2.jpg',
    category: 'coloring',
    categoryLabel: 'Cat Rambut & Hairmask',
    title: 'Hasil Pewarnaan Studio',
    quote: '“Warnanya keluar merata dan rambut tetap terasa halus berkilau setelah selesai perawatan.”',
    client: 'Klien She_On Salon — Bandung',
    serviceIds: [6, 5]
  },
  {
    id: 103,
    image: 'assets/Behel.jpg',
    category: 'beauty',
    categoryLabel: 'Behel Gigi Atas & Bawah',
    title: 'Hasil Pemasangan Behel Gigi',
    quote: '“Pemasangan rapi, nyaman dipakai, dan pengerjaan teliti sesuai struktur gigi.”',
    client: 'Klien She_On Salon — Cimahi',
    serviceIds: [24]
  }
]);

const quizPresets = Object.freeze({
  smooth: {
    title: 'Smoothing & Keratin Treatment',
    desc: 'Kombinasi terlaris untuk meluruskan rambut secara natural sekaligus menutrisi batang rambut agar tetap lembut berkilau.',
    ids: [19, 2]
  },
  color: {
    title: 'Cat Full & Hairmask Nutrisi',
    desc: 'Pewarnaan menyeluruh dengan pilihan warna favorit, dilengkapi masker intensif agar warna awet dan lembap.',
    ids: [6, 5]
  },
  refresh: {
    title: 'Creambath & Totok Wajah',
    desc: 'Perpaduan perawatan kulit kepala dan akupresur wajah untuk relaksasi menyeluruh.',
    ids: [4, 17]
  },
  glowup: {
    title: 'Make Up, Hair Do & Eyelash',
    desc: 'Paket lengkap rias wajah, penataan rambut, dan pemasangan eyelash lentik natural untuk acara spesial.',
    ids: [20, 21, 18]
  }
});

const timeSlots = Object.freeze(['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']);
const selectedIds = new Set();
let activeCategory = 'all';
let searchQuery = '';

/* ---------- Security & Formatting Helpers ---------- */
function sanitizeText(str, maxLen = 120) {
  return String(str)
    .replace(/[<>"'`]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isValidIndoPhone(phone) {
  const cleaned = phone.replace(/[\s-]/g, '');
  return /^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleaned);
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

const formatRupiah = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

const formatDuration = (mins) => {
  if (mins === 0) return '± 60 menit';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} menit`;
  return m === 0 ? `${h} jam` : `${h} jam ${m} menit`;
};

/* ---------- Image Fallback Handler (CSP-Safe, No Inline onerror) ---------- */
function attachImageFallbacks() {
  document.querySelectorAll('img.fallback-img').forEach(img => {
    const handleFallback = () => {
      img.style.display = 'none';
      const fallback = img.nextElementSibling;
      if (fallback) {
        fallback.classList.remove('hidden');
        fallback.classList.add('flex');
      }
    };
    img.addEventListener('error', handleFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      handleFallback();
    }
  });
}

/* ---------- Editorial Preloader Curtain ---------- */
function runPreloader() {
  const loader = document.getElementById('atelier-loader');
  const bar = document.getElementById('loader-bar');
  if (!loader) return;

  requestAnimationFrame(() => {
    if (bar) bar.style.width = '100%';
  });

  setTimeout(() => {
    loader.style.transform = 'translateY(-100%)';
    document.querySelectorAll('.hero-stagger').forEach((el, idx) => {
      setTimeout(() => el.classList.add('in'), idx * 110);
    });
  }, 650);

  setTimeout(() => {
    loader.remove();
  }, 1700);
}

/* ---------- Scroll Progress & Active Section Highlight ---------- */
function initScrollEffects() {
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('main-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['signature', 'konsultasi', 'pricelist', 'specialists', 'lookbook', 'reservasi']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    if (header) {
      header.classList.toggle('shadow-[0_8px_30px_rgba(29,22,18,0.06)]', scrollTop > 30);
    }

    let currentId = '';
    sections.forEach(sec => {
      if (scrollTop >= sec.offsetTop - 160) currentId = sec.id;
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }, { passive: true });
}

/* ---------- Hero 3D Parallax Arch Tilt (Desktop) ---------- */
function initHeroTilt() {
  const card = document.getElementById('hero-tilt-card');
  if (!card || window.innerWidth < 1024) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  });
}

/* ---------- Magnetic Subtle Button Interaction ---------- */
function initMagneticButtons() {
  if (window.innerWidth < 1024) return;
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* ---------- Custom Editorial Cursor (Desktop) ---------- */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const label = document.getElementById('cursor-label');
  if (!cursor || window.innerWidth < 1024) return;

  let mouseX = -100, mouseY = -100;
  let curX = -100, curY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  function animateCursor() {
    curX += (mouseX - curX) * 0.22;
    curY += (mouseY - curY) * 0.22;
    cursor.style.left = `${curX}px`;
    cursor.style.top = `${curY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target) {
      cursor.classList.add('cursor-expanded');
      if (label) label.textContent = target.dataset.cursor;
    } else {
      cursor.classList.remove('cursor-expanded');
    }
  });
}

/* ---------- Notifications & Drawers ---------- */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('opacity-0');
  setTimeout(() => toast.classList.add('opacity-0'), 2300);
}

function toggleMobileNav(open) {
  const nav = document.getElementById('mobile-nav');
  if (open) {
    nav.classList.remove('translate-y-full');
    document.body.style.overflow = 'hidden';
  } else {
    nav.classList.add('translate-y-full');
    document.body.style.overflow = '';
  }
}

function toggleDrawer(open) {
  const drawer = document.getElementById('treatment-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (open) {
    backdrop.classList.remove('hidden');
    drawer.classList.remove('translate-y-full', 'sm:translate-x-full');
    document.body.style.overflow = 'hidden';
  } else {
    backdrop.classList.add('hidden');
    drawer.classList.add('translate-y-full', 'sm:translate-x-full');
    document.body.style.overflow = '';
  }
}

/* ---------- Live Studio Status ---------- */
function updateSalonStatus() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const dot = document.getElementById('status-dot');
  const text = document.getElementById('status-text');

  if (day === 6) {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-rose-700';
    text.textContent = 'Sabtu Tutup';
  } else if (hour >= 9 && hour < 18) {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-emerald-600';
    text.textContent = 'Open • Tutup 18.00';
  } else {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-amber-600';
    text.textContent = 'Closed • Buka 09.00';
  }
}

/* ---------- Personal Stylist Consultation ---------- */
function selectGoal(key) {
  const preset = quizPresets[key];
  if (!preset) return;

  document.querySelectorAll('.goal-btn').forEach(btn => {
    const isMatch = btn.dataset.goal === key;
    btn.classList.toggle('bg-cream', isMatch);
    btn.classList.toggle('border-espresso', isMatch);
    btn.classList.toggle('bg-ivory/40', !isMatch);
  });

  const items = servicesData.filter(s => preset.ids.includes(s.id));
  const total = items.reduce((a, b) => a + b.price, 0);
  const mins = items.reduce((a, b) => a + b.duration, 0);

  document.getElementById('quiz-result').classList.remove('hidden');
  document.getElementById('quiz-title').textContent = preset.title;
  document.getElementById('quiz-desc').textContent = preset.desc;
  document.getElementById('quiz-price').textContent = `Estimasi: ${formatRupiah(total)}`;
  document.getElementById('quiz-duration').textContent = `Durasi: ± ${formatDuration(mins)}`;

  document.getElementById('quiz-apply-btn').onclick = () => {
    preset.ids.forEach(id => selectedIds.add(id));
    renderMenu();
    syncState();
    showToast('Rekomendasi ditambahkan');
    document.getElementById('reservasi').scrollIntoView({ behavior: 'smooth' });
  };
}

/* ---------- Service & Price List Ledger (Safe DOM Rendering) ---------- */
function renderMenu() {
  const container = document.getElementById('services-list');
  container.replaceChildren();

  const filtered = servicesData.filter(item => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory;
    const matchQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    const empty = createEl('p', 'col-span-2 text-center text-sm text-muted py-12 font-serif italic', 'Layanan yang dicari tidak ditemukan.');
    container.appendChild(empty);
    return;
  }

  filtered.forEach(item => {
    const isSelected = selectedIds.has(item.id);
    const row = createEl(
      'div',
      `group cursor-pointer py-4 sm:py-5 border-b border-bronze/20 flex items-center justify-between gap-3 transition-colors px-2.5 ${
        isSelected ? 'bg-cream/90' : 'hover:bg-cream/45'
      }`
    );
    row.dataset.cursor = isSelected ? 'Remove' : 'Add';
    row.addEventListener('click', () => toggleService(item.id));

    const leftCol = createEl('div', 'min-w-0 flex-1 pr-2');
    const titleWrap = createEl('div', 'flex flex-wrap items-baseline gap-x-2 gap-y-0.5');
    titleWrap.appendChild(createEl('h3', 'font-serif text-lg sm:text-2xl font-medium text-espresso group-hover:text-bronze transition leading-snug', item.name));
    titleWrap.appendChild(createEl('span', 'text-[10px] uppercase tracking-[0.15em] text-muted', `±${item.duration}m`));
    leftCol.appendChild(titleWrap);
    leftCol.appendChild(createEl('p', 'text-xs text-muted mt-0.5 line-clamp-1', item.desc));

    const rightCol = createEl('div', 'flex items-center gap-3 sm:gap-4 shrink-0');
    rightCol.appendChild(createEl('span', 'font-serif text-base sm:text-xl text-espresso font-medium whitespace-nowrap', formatRupiah(item.price)));

    const indicator = createEl(
      'span',
      `w-9 h-9 border flex items-center justify-center text-xs transition ${
        isSelected
          ? 'bg-espresso text-gold border-espresso'
          : 'border-bronze/40 text-espresso group-hover:border-espresso'
      }`,
      isSelected ? '✓' : '+'
    );
    rightCol.appendChild(indicator);

    row.append(leftCol, rightCol);
    container.appendChild(row);
  });
}

function toggleService(id) {
  const item = servicesData.find(s => s.id === id);
  if (!item) return;

  if (selectedIds.has(id)) {
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
    showToast(`${item.name} ditambahkan`);
  }
  renderMenu();
  syncState();
}

function addAndNotify(id) {
  const item = servicesData.find(s => s.id === id);
  if (!item) return;
  selectedIds.add(id);
  renderMenu();
  syncState();
  toggleDrawer(true);
}

function clearSelection() {
  selectedIds.clear();
  renderMenu();
  syncState();
}

/* ---------- Client Lookbook & Testimonials (assets/Testi1.jpg, assets/Testi2.jpg & assets/Behel.jpg) ---------- */
function renderLookbook() {
  const grid = document.getElementById('lookbook-grid');
  grid.replaceChildren();

  lookbookData.forEach((item, idx) => {
    const card = createEl('article', 'group border border-bronze/25 bg-white flex flex-col justify-between transition-all duration-500 hover:border-espresso hover:-translate-y-1');

    const topSection = createEl('div');
    const imgBox = createEl('div', 'cursor-pointer aspect-[4/5] w-full bg-cream border-b border-bronze/20 overflow-hidden relative');
    imgBox.dataset.cursor = 'Inspect';
    imgBox.addEventListener('click', () => openLightbox(item.id));

    const img = createEl('img', 'w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700');
    img.src = item.image;
    img.alt = item.title;

    const fallback = createEl('div', 'hidden w-full h-full flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-cream via-ivory to-sand/70');
    fallback.appendChild(createEl('span', 'text-[9px] uppercase tracking-[0.28em] text-bronze', `Testimoni 0${idx + 1}`));
    fallback.appendChild(createEl('span', 'font-serif italic text-2xl text-espresso mt-2', item.title));

    img.addEventListener('error', () => {
      img.style.display = 'none';
      fallback.classList.remove('hidden');
      fallback.classList.add('flex');
    }, { once: true });

    const badge = createEl('span', 'absolute bottom-3 left-3 bg-ivory/95 text-espresso border border-bronze/25 text-[9px] uppercase tracking-[0.2em] px-2.5 py-1', item.categoryLabel);
    imgBox.append(img, fallback, badge);

    const body = createEl('div', 'p-6 sm:p-7');
    const meta = createEl('div', 'flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-bronze mb-2');
    meta.append(createEl('span', '', 'Verified Client'), createEl('span', '', 'She_On Salon'));

    body.append(
      meta,
      createEl('h3', 'font-serif text-2xl font-medium text-espresso', item.title),
      createEl('p', 'font-serif italic text-lg text-espresso/85 mt-3 leading-relaxed', item.quote)
    );
    topSection.append(imgBox, body);

    const footer = createEl('div', 'px-6 sm:px-7 py-4 border-t border-bronze/15 bg-ivory/50 flex items-center justify-between');
    footer.appendChild(createEl('span', 'text-[11px] text-muted font-medium', item.client));

    const detailBtn = createEl('button', 'text-[10px] uppercase tracking-[0.2em] text-espresso font-semibold hover:text-bronze underline', 'Lihat Detail');
    detailBtn.type = 'button';
    detailBtn.addEventListener('click', () => openLightbox(item.id));
    footer.appendChild(detailBtn);

    card.append(topSection, footer);
    grid.appendChild(card);
  });
}

function openLightbox(lookId) {
  const item = lookbookData.find(l => l.id === lookId);
  if (!item) return;

  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lb-img');
  const fallback = document.getElementById('lb-fallback');

  img.style.display = 'block';
  fallback.classList.add('hidden');
  fallback.classList.remove('flex');
  img.src = item.image;
  img.alt = item.title;

  img.onerror = () => {
    img.style.display = 'none';
    fallback.classList.remove('hidden');
    fallback.classList.add('flex');
  };

  document.getElementById('lb-fallback-tag').textContent = item.categoryLabel;
  document.getElementById('lb-category').textContent = item.categoryLabel;
  document.getElementById('lb-title').textContent = item.title;
  document.getElementById('lb-quote').textContent = item.quote;
  document.getElementById('lb-client').textContent = item.client;

  document.getElementById('lb-book-btn').onclick = () => {
    item.serviceIds.forEach(id => selectedIds.add(id));
    renderMenu();
    syncState();
    closeLightbox();
    showToast(`Layanan ${item.categoryLabel} ditambahkan`);
    document.getElementById('reservasi').scrollIntoView({ behavior: 'smooth' });
  };

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

/* ---------- Sync State Across Bag, Invitation Pass & Mobile Bar ---------- */
function syncState() {
  const chosen = servicesData.filter(s => selectedIds.has(s.id));
  const total = chosen.reduce((sum, s) => sum + s.price, 0);
  const totalMins = chosen.reduce((sum, s) => sum + s.duration, 0);

  document.getElementById('nav-bag-count').textContent = String(chosen.length);
  document.getElementById('mobile-bar-count').textContent = `${chosen.length} Layanan`;
  document.getElementById('mobile-bar-duration').textContent = `± ${formatDuration(totalMins)}`;
  document.getElementById('mobile-bar-total').textContent = formatRupiah(total);

  const advice = document.getElementById('time-advice');
  advice.textContent = totalMins >= 150 ? `Durasi ±${formatDuration(totalMins)} (Saran datang ≤ 15.00)` : '';

  document.getElementById('receipt-total').textContent = formatRupiah(total);
  document.getElementById('receipt-duration').textContent = `± ${formatDuration(totalMins)}`;

  const receiptItems = document.getElementById('receipt-items');
  const drawerItems = document.getElementById('drawer-items');
  receiptItems.replaceChildren();
  drawerItems.replaceChildren();

  if (chosen.length === 0) {
    receiptItems.appendChild(createEl('p', 'text-ivory/50 italic font-serif text-sm', 'Belum ada layanan dipilih.'));
    drawerItems.appendChild(createEl('div', 'text-center py-12 text-muted text-sm font-serif italic', 'Treatment Bag masih kosong. Silakan pilih layanan dari daftar tarif.'));
  } else {
    chosen.forEach(item => {
      const rRow = createEl('div', 'flex items-center justify-between border-b border-white/10 pb-2');
      const rName = createEl('span', '', `${item.name} (${item.duration}m)`);
      const rPrice = createEl('span', 'text-gold', formatRupiah(item.price));
      rRow.append(rName, rPrice);
      receiptItems.appendChild(rRow);

      const dCard = createEl('div', 'flex items-center justify-between p-4 bg-white border border-bronze/20');
      const dInfo = createEl('div');
      dInfo.append(
        createEl('p', 'font-serif text-lg text-espresso', item.name),
        createEl('p', 'text-xs text-muted', `${formatRupiah(item.price)} • ±${item.duration} menit`)
      );

      const delBtn = createEl('button', 'text-[11px] uppercase tracking-[0.15em] text-rose-800 hover:underline py-2 px-2', 'Hapus');
      delBtn.type = 'button';
      delBtn.addEventListener('click', () => toggleService(item.id));

      dCard.append(dInfo, delBtn);
      drawerItems.appendChild(dCard);
    });
  }

  document.getElementById('drawer-total').textContent = formatRupiah(total);
  document.getElementById('drawer-duration').textContent = formatDuration(totalMins);
}

/* ---------- Time Slots ---------- */
function renderTimeSlots() {
  const container = document.getElementById('time-slots');
  const hiddenInput = document.getElementById('booking-time');
  container.replaceChildren();

  timeSlots.forEach(slot => {
    const active = hiddenInput.value === slot;
    const btn = createEl(
      'button',
      `py-3 text-xs font-medium border transition ${
        active
          ? 'bg-espresso text-gold border-espresso'
          : 'bg-ivory/50 text-espresso border-bronze/25 hover:border-espresso'
      }`,
      slot
    );
    btn.type = 'button';
    btn.addEventListener('click', () => {
      hiddenInput.value = slot;
      document.getElementById('receipt-time').textContent = `${slot} WIB`;
      renderTimeSlots();
    });
    container.appendChild(btn);
  });
}

/* ---------- Bind All Interactive Events ---------- */
function bindEvents() {
  // Quick add from Best Sellers section
  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    btn.addEventListener('click', () => addAndNotify(Number(btn.dataset.quickAdd)));
  });

  // Consultation Goal options
  document.querySelectorAll('.goal-btn').forEach(btn => {
    btn.addEventListener('click', () => selectGoal(btn.dataset.goal));
  });

  // Drawer open/close triggers
  document.querySelectorAll('[data-drawer-open]').forEach(el => {
    el.addEventListener('click', () => toggleDrawer(el.dataset.drawerOpen === 'true'));
  });
  document.getElementById('drawer-backdrop').addEventListener('click', () => toggleDrawer(false));

  // Mobile nav triggers
  document.querySelectorAll('[data-mobile-nav]').forEach(el => {
    el.addEventListener('click', () => toggleMobileNav(el.dataset.mobileNav === 'true'));
  });

  // Lightbox close triggers
  document.getElementById('lb-backdrop').addEventListener('click', closeLightbox);
  document.getElementById('lb-close-btn').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      toggleDrawer(false);
      toggleMobileNav(false);
    }
  });

  // Reset selected services
  document.getElementById('reset-selection-btn').addEventListener('click', clearSelection);

  // Price list category filter
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.className = 'tab-btn shrink-0 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-medium border border-bronze/25 text-espresso hover:border-espresso transition';
      });
      btn.className = 'tab-btn shrink-0 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-medium bg-espresso text-ivory transition';
      activeCategory = btn.dataset.cat;
      renderMenu();
    });
  });

  // Search input
  document.getElementById('service-search').addEventListener('input', (e) => {
    searchQuery = sanitizeText(e.target.value, 40);
    renderMenu();
  });

  // Date validation (Blocks past dates & Saturdays)
  const dateInput = document.getElementById('booking-date');
  const satWarning = document.getElementById('saturday-warning');
  const todayStr = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', todayStr);

  dateInput.addEventListener('change', () => {
    if (!dateInput.value || dateInput.value < todayStr) {
      dateInput.value = '';
      document.getElementById('receipt-date').textContent = 'Belum dipilih';
      return;
    }
    const d = new Date(`${dateInput.value}T00:00:00`);
    if (d.getDay() === 6) {
      satWarning.classList.remove('hidden');
      dateInput.value = '';
      document.getElementById('receipt-date').textContent = 'Belum dipilih';
    } else {
      satWarning.classList.add('hidden');
      const formatted = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      document.getElementById('receipt-date').textContent = formatted;
    }
  });

  // Hardened WhatsApp Booking Form Submission
  document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Anti-bot Honeypot check
    const hp = document.getElementById('hp-website');
    if (hp && hp.value !== '') return;

    // 2. Rate limiting (15s cooldown)
    const lastSubmit = Number(localStorage.getItem('sheon_last_booking') || 0);
    if (Date.now() - lastSubmit < BOOKING_COOLDOWN_MS) {
      showToast('Mohon tunggu 15 detik sebelum mengirim ulang');
      return;
    }

    // 3. Input sanitization & strict validation
    const name = sanitizeText(document.getElementById('cust-name').value, 60);
    const phone = sanitizeText(document.getElementById('cust-phone').value, 18);
    const dateVal = document.getElementById('booking-date').value;
    const dateLabel = document.getElementById('receipt-date').textContent;
    const time = document.getElementById('booking-time').value;
    const notes = sanitizeText(document.getElementById('booking-notes').value, 150);

    if (name.length < 2) {
      showToast('Nama minimal 2 karakter');
      document.getElementById('cust-name').focus();
      return;
    }

    if (!isValidIndoPhone(phone)) {
      showToast('Format nomor WhatsApp tidak valid (contoh: 0812...)');
      document.getElementById('cust-phone').focus();
      return;
    }

    if (!dateVal || dateLabel === 'Belum dipilih') {
      showToast('Silakan pilih tanggal kedatangan');
      dateInput.focus();
      return;
    }

    if (!timeSlots.includes(time)) {
      showToast('Slot jam tidak valid');
      return;
    }

    const chosen = servicesData.filter(s => selectedIds.has(s.id));
    const total = chosen.reduce((sum, s) => sum + s.price, 0);
    const totalMins = chosen.reduce((sum, s) => sum + s.duration, 0);

    const serviceLines = chosen.length > 0
      ? chosen.map(s => `  - ${s.name} (${formatRupiah(s.price)})`).join('\n') +
        `\n  *Estimasi Total:* ${formatRupiah(total)} (±${formatDuration(totalMins)})`
      : '  - Konsultasi di studio';

    const msg = [
      `Halo *She_On Salon*, saya ingin melakukan reservasi jadwal:`,
      ``,
      `• *Nama:* ${name}`,
      `• *No. WhatsApp:* ${phone}`,
      `• *Jadwal:* ${dateLabel}, pukul ${time} WIB`,
      `• *Layanan:*`,
      serviceLines,
      notes ? `• *Catatan:* ${notes}` : null,
      ``,
      `Mohon konfirmasi ketersediaan slotnya. Terima kasih.`
    ].filter(Boolean).join('\n');

    localStorage.setItem('sheon_last_booking', String(Date.now()));
    window.open(`https://wa.me/${SALON_WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
}

/* ---------- Scroll Reveal Observer ---------- */
function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---------- Initialize Application ---------- */
document.addEventListener('DOMContentLoaded', () => {
  attachImageFallbacks();
  runPreloader();
  initScrollEffects();
  initHeroTilt();
  initMagneticButtons();
  initCustomCursor();
  initRevealObserver();
  bindEvents();
  updateSalonStatus();
  renderMenu();
  renderLookbook();
  renderTimeSlots();
  syncState();
});