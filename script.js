/* ===== FITUR 1: Mode gelap / terang ===== */
const root = document.documentElement, themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  themeBtn.textContent = dark ? 'Mode Terang' : 'Mode Gelap';
};

/* ===== FITUR 2: Teks mengetik di Home ===== */
const roles = ['Mahasiswa Teknologi Informasi','Peminat Desain Web','Peminat UI/UX'];
let ri = 0, ci = 0, del = false;
const typing = document.getElementById('typing');
(function type(){
  const word = roles[ri];
  typing.textContent = word.slice(0, ci);
  if(!del && ci < word.length) ci++;
  else if(!del){ del = true; return setTimeout(type, 1400); }
  else if(del && ci > 0) ci--;
  else { del = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, del ? 35 : 85);
})();

/* ===== FITUR 3: Bar skill terisi saat terlihat (IntersectionObserver) ===== */
new IntersectionObserver((es, o) => es.forEach(e => {
  if(e.isIntersecting){
    e.target.querySelectorAll('i[data-level]').forEach(b => b.style.width = b.dataset.level + '%');
    o.unobserve(e.target);
  }
}), {threshold:.3}).observe(document.getElementById('skillGrid'));

/* ===== FITUR 4: Filter portfolio + modal detail ===== */
const works = [
  {t:'Presentasi Canva',      c:'desain', d:'Desain slide presentasi (PPT) menggunakan Canva.', img:'images/ppt.jpg'},
  {t:'Desain di Figma',       c:'desain', d:'Karya desain yang dibuat menggunakan Figma.', img:'images/figma.jpg'},
  {t:'Website My Digital CV', c:'web',    d:'Pengembangan website CV interaktif menggunakan HTML, CSS, dan JavaScript.', img:'images/website.jpg'}
];
const box = document.getElementById('works'), modal = document.getElementById('modal');
works.forEach(w => {
  const el = document.createElement('div');
  el.className = 'card work'; el.dataset.c = w.c; el.tabIndex = 0;
  el.innerHTML = `${w.img ? `<img class="thumb" src="${w.img}" alt="${w.t}">` : `<div class="thumb">${w.t[0]}</div>`}<div class="info"><div class="label">${w.c}</div><h3>${w.t}</h3><div class="more">Lihat detail</div></div>`;
  const open = () => { mt.textContent = w.t; md.textContent = w.d; modal.classList.add('open'); };
  el.onclick = open;
  el.onkeydown = e => { if(e.key === 'Enter') open(); };
  box.appendChild(el);
});
document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.add('off'));
  b.classList.remove('off');
  box.querySelectorAll('.work').forEach(w =>
    w.classList.toggle('hidden', b.dataset.f !== 'all' && w.dataset.c !== b.dataset.f));
});
mc.onclick = () => modal.classList.remove('open');
modal.onclick = e => { if(e.target === modal) modal.classList.remove('open'); };
document.addEventListener('keydown', e => { if(e.key === 'Escape') modal.classList.remove('open'); });

/* ===== FITUR 5: Validasi form kontak ===== */
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const n = fn.value.trim(), m = fe.value.trim(), p = fm.value.trim();
  const emailOk = /^\S+@\S+\.\S+$/.test(m);
  e1.textContent = n ? '' : 'Nama wajib diisi.';
  e2.textContent = emailOk ? '' : 'Format email belum benar.';
  e3.textContent = p.length >= 10 ? '' : 'Pesan minimal 10 karakter.';
  const valid = n && emailOk && p.length >= 10;
  ok.textContent = valid ? `Terima kasih, ${n}. Pesan Anda terkirim (simulasi).` : '';
  if(valid) e.target.reset();
});

/* ===== FITUR 6: Progres scroll, menu aktif, tombol ke atas ===== */
const links = [...document.querySelectorAll('nav a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
addEventListener('scroll', () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  toTop.style.display = h.scrollTop > 400 ? 'block' : 'none';
  let cur = 0;
  secs.forEach((s, i) => { if(s.getBoundingClientRect().top < 140) cur = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
});
toTop.onclick = () => scrollTo({top:0, behavior:'smooth'});

/* ===== Persiapan cetak: paksa tema terang & isi semua bar skill ===== */
let prevTheme;
addEventListener('beforeprint', () => {
  prevTheme = root.dataset.theme;
  root.dataset.theme = 'light';
  document.querySelectorAll('i[data-level]').forEach(b => b.style.width = b.dataset.level + '%');
});
addEventListener('afterprint', () => {
  if(prevTheme) root.dataset.theme = prevTheme; else root.removeAttribute('data-theme');
});

/* ===== FITUR 7: Perbesar gambar sertifikat ===== */
const certModal = document.getElementById('certModal'), certBig = document.getElementById('certBig');
function openCert(src){ certBig.src = src; certModal.classList.add('open'); }
certModal.onclick = () => certModal.classList.remove('open');
document.addEventListener('keydown', e => { if(e.key === 'Escape') certModal.classList.remove('open'); });