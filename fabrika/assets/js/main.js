// Topo fica sólido ao rolar
const topo = document.getElementById('topo');
const solido = () => topo.classList.toggle('is-solido', window.scrollY > 40);
solido();
window.addEventListener('scroll', solido, { passive: true });

// Menu mobile
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('is-aberto');
  btn.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('is-aberto');
  btn.setAttribute('aria-expanded', 'false');
}));

// Formulário: monta a mensagem e abre o WhatsApp da Fabrika
document.getElementById('form-contato').addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Olá, vim pelo site da Fabrika.
Nome: ${d.get('nome')}
Empresa: ${d.get('empresa')}
Interesse: ${d.get('interesse')}
Evento: ${d.get('evento') || '-'}`;
  window.open('https://wa.me/5514991723279?text=' + encodeURIComponent(msg), '_blank', 'noopener');
});

// Revela os blocos ao rolar a página
const revelas = document.querySelectorAll('.revela');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revelas.forEach(el => obs.observe(el));
} else {
  revelas.forEach(el => el.classList.add('visivel'));
}

// Galeria: setas e teclado
const trilho = document.getElementById('trilho');
const passo = () => (trilho.querySelector('figure')?.offsetWidth || 400) + 16;
document.querySelectorAll('.seta').forEach(s => s.addEventListener('click', () => {
  trilho.scrollBy({ left: passo() * Number(s.dataset.dir), behavior: 'smooth' });
}));
trilho.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); trilho.scrollBy({ left: passo(), behavior: 'smooth' }); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); }
});
