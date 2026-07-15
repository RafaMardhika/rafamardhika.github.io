/* =========================================================================
   RAFA FIRDAUS — PORTFOLIO — script.js
   Vanilla JS saja (tanpa library luar) supaya ringan dan mudah dipelajari.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initNavShadow();
  initReveal();
  initSkillBars();
  initTypedRole();
  initEditorTypewriter();
  initContactForm();
  initFooterYear();
});

// ---- Ganti tema terang / gelap ----
function initThemeToggle(){
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  if(!btn) return;
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
  });
}

// ---- Menu navigasi mobile ----
function initMobileNav(){
  const burger = document.getElementById('navBurger');
  const links = document.getElementById('navLinks');
  if(!burger || !links) return;
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

// ---- Sorot menu aktif sesuai posisi scroll ----
function initScrollSpy(){
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-link[data-nav]');
  if(!sections.length || !links.length) return;
  const map = new Map();
  links.forEach(l => map.set(l.getAttribute('href').slice(1), l));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = map.get(entry.target.id);
      if(!link || !entry.isIntersecting) return;
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(s => obs.observe(s));
}

// ---- Bayangan tipis pada nav saat halaman discroll ----
function initNavShadow(){
  const nav = document.getElementById('nav');
  if(!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ---- Animasi muncul saat elemen masuk viewport ----
function initReveal(){
  const els = document.querySelectorAll('[data-reveal]');
  if(!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

// ---- Bar skill terisi saat terlihat ----
function initSkillBars(){
  const rows = document.querySelectorAll('.skill-row');
  if(!rows.length) return;
  rows.forEach(row => row.style.setProperty('--target-width', (row.getAttribute('data-pct') || '0') + '%'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  rows.forEach(row => obs.observe(row));
}

// ---- Efek ketik bergantian di bawah judul hero ----
function initTypedRole(){
  const el = document.getElementById('typedRole');
  if(!el) return;
  const phrases = ['Junior Web Developer', 'Pelajar & Programmer', 'Paling Tamvan, Gak Ada Lawan \uD83E\uDD76'];
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent = phrases[0]; return; }

  let phraseIndex = 0, charIndex = 0, deleting = false;
  function tick(){
    const current = phrases[phraseIndex];
    if(!deleting){
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === current.length){ deleting = true; setTimeout(tick, 1600); return; }
      setTimeout(tick, 55);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === 0){ deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(tick, 300); return; }
      setTimeout(tick, 28);
    }
  }
  tick();
}

// ---- Jendela editor kode di hero: mengetik object literal berisi info Rafa ----
function initEditorTypewriter(){
  const codeEl = document.getElementById('editorCode');
  const gutterEl = document.getElementById('editorGutter');
  if(!codeEl || !gutterEl) return;

  const lines = [
    [{t:'const ',c:'kw'},{t:'rafa',c:'key'},{t:' = {',c:'punct'}],
    [{t:'  role',c:'key'},{t:': ',c:'punct'},{t:'"Junior Web Developer"',c:'str'},{t:',',c:'punct'}],
    [{t:'  base',c:'key'},{t:': ',c:'punct'},{t:'"Balikpapan, Indonesia"',c:'str'},{t:',',c:'punct'}],
    [{t:'  status',c:'key'},{t:': ',c:'punct'},{t:'"Terbuka untuk kolaborasi"',c:'str'},{t:',',c:'punct'}],
    [{t:'  stack',c:'key'},{t:': [',c:'punct'}],
    [{t:'    ',c:'punct'},{t:'"HTML"',c:'str'},{t:', ',c:'punct'},{t:'"CSS"',c:'str'},{t:', ',c:'punct'},{t:'"Laravel"',c:'str'},{t:',',c:'punct'}],
    [{t:'    ',c:'punct'},{t:'"JavaScript"',c:'str'},{t:', ',c:'punct'},{t:'"Flutter"',c:'str'},{t:', ',c:'punct'},{t:'"PHP"',c:'str'}],
    [{t:'  ],',c:'punct'}],
    [{t:'  motto',c:'key'},{t:': ',c:'punct'},{t:'"Paling tamvan, gak ada lawan \uD83E\uDD76"',c:'str'}],
    [{t:'};',c:'punct'}],
    [{t:'',c:'punct'}],
    [{t:'// terima kasih sudah mampir \uD83D\uDC4B',c:'com'}]
  ];

  gutterEl.innerHTML = lines.map((_, i) => `<div>${i + 1}</div>`).join('');

  function escapeHtml(s){ return s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    codeEl.innerHTML = lines.map(line => line.map(tok => `<span class="tok-${tok.c}">${escapeHtml(tok.t)}</span>`).join('')).join('\n');
    return;
  }

  const lineEls = lines.map(() => document.createElement('div'));
  lineEls.forEach(el => codeEl.appendChild(el));

  let li = 0, ti = 0, ci = 0;
  function typeStep(){
    if(li >= lines.length) return;
    const line = lines[li];
    const lineEl = lineEls[li];
    if(ti >= line.length){ li++; ti = 0; ci = 0; setTimeout(typeStep, 90); return; }
    const tok = line[ti];
    if(ci === 0){
      const span = document.createElement('span');
      span.className = 'tok-' + tok.c;
      lineEl.appendChild(span);
    }
    ci++;
    lineEl.lastChild.textContent = tok.t.slice(0, ci);
    if(ci >= tok.t.length){ ti++; ci = 0; }
    setTimeout(typeStep, 14);
  }
  setTimeout(typeStep, 500);
}

// ---- Form kontak: buka email client lewat mailto (tanpa backend) ----
function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const subject = (data.get('subject') || '').toString().trim() || 'Halo dari website portfolio';
    const message = (data.get('message') || '').toString().trim();
    const body = `Nama: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:rafafirdaus589@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// ---- Tahun berjalan di footer ----
function initFooterYear(){
  const el = document.getElementById('footerYear');
  if(el) el.textContent = new Date().getFullYear();
}
