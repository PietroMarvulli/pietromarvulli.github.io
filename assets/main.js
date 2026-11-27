'use strict';
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const label = document.getElementById('themeLabel');
function updateThemeButton() {
  const light = root.classList.contains('light');
  toggle.setAttribute('aria-pressed', String(light));
  toggle.setAttribute('aria-label', light ? 'Attiva tema scuro' : 'Attiva tema chiaro');
  label.textContent = light ? 'Tema scuro' : 'Tema chiaro';
}
updateThemeButton();
toggle.addEventListener('click', () => {
  root.classList.toggle('light');
  try { localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark'); } catch (_) { /* Theme also works with storage disabled. */ }
  updateThemeButton();
});
document.getElementById('year').textContent = String(new Date().getFullYear());