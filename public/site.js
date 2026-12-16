const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const scaleButton = document.querySelector('.text-scale');
const dropdownButtons = document.querySelectorAll('.dropdown-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileViewport = matchMedia('(max-width: 1120px)');

const closeDropdowns = () => dropdownButtons.forEach((button) => button.setAttribute('aria-expanded', 'false'));
const closeMobileMenu = () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-is-open');
};

themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('dh-theme', root.dataset.theme);
});

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-is-open', open);
});

scaleButton?.addEventListener('click', () => {
  const sizes = ['100','112','125'];
  const next = sizes[(sizes.indexOf(root.dataset.scale || '100') + 1) % sizes.length];
  root.dataset.scale = next;
  localStorage.setItem('dh-scale', next);
});

dropdownButtons.forEach((dropdownButton) => dropdownButton.addEventListener('click', () => {
  const open = dropdownButton.getAttribute('aria-expanded') !== 'true';
  closeDropdowns();
  dropdownButton.setAttribute('aria-expanded', String(open));
}));

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-dropdown')) closeDropdowns();
  if (!event.target.closest('.site-header')) closeMobileMenu();
});

document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.nav-dropdown')) closeDropdowns();
  if (!event.target.closest('.site-header')) closeMobileMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const dropdown = event.target.closest('.nav-dropdown');
  const toggle = dropdown?.querySelector('.dropdown-toggle');
  if (toggle?.getAttribute('aria-expanded') === 'true') {
    closeDropdowns();
    toggle.focus();
    event.preventDefault();
  } else if (menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMobileMenu();
    menuButton.focus();
    event.preventDefault();
  }
});

mobileMenu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMobileMenu();
});
mobileViewport.addEventListener('change', () => {
  if (mobileMenu?.contains(document.activeElement)) {
    const target = mobileViewport.matches ? menuButton : document.querySelector('.brand');
    target?.focus();
  }
  closeMobileMenu();
  closeDropdowns();
});
