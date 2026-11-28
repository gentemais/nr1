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
