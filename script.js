/* ===================== DATA MENU ===================== */
const menuData = [
  { name:'Espresso', emoji:'☕', desc:'Kopi murni pekat, bold, dan intense. Extracted sempurna dalam 25 detik.', price:28000, cat:'espresso', badge:'Classic' },
  { name:'Americano', emoji:'🫖', desc:'Espresso diencerkan dengan air panas, tetap kuat namun lebih lembut.', price:32000, cat:'espresso' },
  { name:'Cappuccino', emoji:'🍵', desc:'Harmoni sempurna espresso, steamed milk, dan foam yang lembut.', price:38000, cat:'espresso' },
  { name:'Caramel Latte', emoji:'🥛', desc:'Espresso creamy dengan susu hangat dan sentuhan caramel artisan.', price:42000, cat:'espresso' },
  { name:'Mocha', emoji:'🍫', desc:'Paduan espresso dan dark chocolate premium dengan topped foam.', price:44000, cat:'espresso' },
  { name:'Caramel Macchiato', emoji:'🍮', desc:'Vanilla syrup, steamed milk, espresso, dan drizzle caramel di atas.', price:46000, cat:'espresso', badge:'Best Seller' },
  { name:'Signature Aren', emoji:'🌾', desc:'Espresso double shot dengan gula aren asli Kalimantan. Otentik!', price:45000, cat:'signature', badge:'Signature' },
  { name:'V60 Pour Over', emoji:'⚗️', desc:'Manual brew presisi tinggi, menonjolkan karakter biji kopi single origin.', price:48000, cat:'manual' },
  { name:'Cold Brew', emoji:'🧊', desc:'Diseduh 18 jam dengan air dingin. Smooth, mellow, dan refreshing.', price:42000, cat:'manual', badge:'Cold' },
];

/* ===================== RENDER MENU ===================== */
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const filtered = filter === 'all' ? menuData : menuData.filter(m => m.cat === filter);
  grid.innerHTML = filtered.map(item => `
    <div class="menu-card reveal">
      <div class="menu-img">
        <div class="menu-img-inner">${item.emoji}</div>
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-footer">
          <span class="menu-price">Rp ${item.price.toLocaleString('id')}</span>
          <button class="menu-order-btn" onclick="addToCart('${item.name}','${item.emoji}',${item.price})">+ Pesan</button>
        </div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ===================== FILTER BUTTONS ===================== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
  });
});

/* ===================== CART ===================== */
let cart = [];
function addToCart(name, emoji, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) { existing.qty++; }
  else { cart.push({ name, emoji, price, qty: 1 }); }
  updateCart();
  document.getElementById('cartPanel').classList.add('open');
  showToast(`${emoji} ${name} ditambahkan ke keranjang!`);
}
function updateCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = 'Rp ' + total.toLocaleString('id');
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
  } else {
    itemsEl.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">Rp ${(item.price * item.qty).toLocaleString('id')}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
        </div>
      </div>
    `).join('');
  }
}
function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCart();
}
function handleCheckout() {
  if (cart.length === 0) { showToast('Keranjang masih kosong!'); return; }
  const orderText = cart.map(i => `${i.qty}x ${i.name} (Rp ${(i.price*i.qty).toLocaleString('id')})`).join('%0A');
  const total = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const msg = `Halo MARSEL Coffee! Saya ingin memesan:%0A${orderText}%0A%0ATotal: Rp ${total.toLocaleString('id')}`;
  window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
}

/* ===================== CART PANEL ===================== */
document.getElementById('cartBtn').addEventListener('click', () => document.getElementById('cartPanel').classList.toggle('open'));
document.getElementById('cartClose').addEventListener('click', () => document.getElementById('cartPanel').classList.remove('open'));

/* ===================== TOAST ===================== */
function showToast(msg) {
  const t = document.createElement('div');
  t.style.cssText = `position:fixed;bottom:200px;left:50%;transform:translateX(-50%);background:rgba(18,18,18,0.95);border:1px solid rgba(200,164,107,0.3);color:var(--cream);padding:12px 24px;border-radius:4px;font-size:0.8rem;z-index:9000;white-space:nowrap;backdrop-filter:blur(10px);transition:opacity 0.3s;`;
  t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 2500);
}

/* ===================== CONTACT FORM ===================== */
function handleSubmit(btn) {
  btn.textContent = '✓ Pesan Terkirim!';
  btn.style.background = '#4CAF50';
  showToast('✓ Pesan berhasil dikirim! Kami akan segera menghubungi Anda.');
  setTimeout(() => {
    btn.textContent = '✉️ Kirim Pesan'; btn.style.background = '';
  }, 3000);
}

/* ===================== TESTIMONIAL SLIDER ===================== */
let teIdx = 0;
const slides = document.querySelectorAll('.testi-slide');
const dots = document.querySelectorAll('.testi-dot');
function goTesti(i) {
  slides[teIdx].classList.remove('active');
  dots[teIdx].classList.remove('active');
  teIdx = i;
  slides[teIdx].classList.add('active');
  dots[teIdx].classList.add('active');
}
dots.forEach(d => d.addEventListener('click', () => goTesti(parseInt(d.dataset.i))));
setInterval(() => goTesti((teIdx + 1) % slides.length), 5000);

/* ===================== NAVBAR SCROLL ===================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backTop').classList.toggle('show', window.scrollY > 400);
});
document.getElementById('backTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===================== MOBILE MENU ===================== */
document.getElementById('hamburger').addEventListener('click', () => document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mobileClose').addEventListener('click', closeMobile);
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

/* ===================== CURSOR ===================== */
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px';
  setTimeout(() => { cursorRing.style.left = e.clientX + 'px'; cursorRing.style.top = e.clientY + 'px'; }, 80);
});

/* ===================== SCROLL REVEAL ===================== */
function observeReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}
observeReveal();

/* ===================== COUNTER ANIMATION ===================== */
function animateCount(el, target) {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target >= 1000 ? (target/1000 + 'K+') : target + '+'; clearInterval(timer); }
    else { el.textContent = Math.floor(current) >= 1000 ? (Math.floor(current/1000) + 'K+') : Math.floor(current) + '+'; }
  }, 20);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.count);
      animateCount(e.target, target);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => countObs.observe(el));

/* ===================== FLOATING PARTICLES ===================== */
function spawnParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%; bottom:${Math.random()*40}%;
      animation-delay:${Math.random()*6}s;
      animation-duration:${4 + Math.random()*4}s;
    `;
    container.appendChild(p);
  }
}
spawnParticles();

/* ===================== LOADER ===================== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    renderMenu();
  }, 2200);
});