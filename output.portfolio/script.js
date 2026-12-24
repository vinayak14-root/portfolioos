const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const tilt = document.querySelector('[data-tilt]');
tilt?.addEventListener('pointermove', (event) => {
  if (window.matchMedia('(max-width: 760px)').matches) return;
  const rect = tilt.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  tilt.querySelector('.portrait-frame').style.transform = `translate3d(${x * 8}px, ${y * 8}px, 20px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) rotate(3deg)`;
  tilt.querySelector('.ring-one').style.transform = `rotateX(${65 + y * 5}deg) rotateZ(${-18 + x * 5}deg) translateZ(${x * 14}px)`;
  tilt.querySelector('.ring-two').style.transform = `rotateX(${65 + y * 5}deg) rotateZ(${-18 + x * 5}deg) translateZ(${35 + x * 20}px)`;
});
tilt?.addEventListener('pointerleave', () => {
  tilt.querySelector('.portrait-frame').style.transform = 'rotate(3deg)';
  tilt.querySelector('.ring-one').style.transform = 'rotateX(65deg) rotateZ(-18deg)';
  tilt.querySelector('.ring-two').style.transform = 'rotateX(65deg) rotateZ(-18deg) translateZ(35px)';
});
