const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');

function getTheme() {
  return root.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  if (toggle) {
    toggle.innerHTML = theme === 'dark' ? SUN : MOON;
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light paper theme' : 'Switch to dark theme');
  }
}

const saved = localStorage.getItem('goker-theme');
applyTheme(saved === 'dark' ? 'dark' : 'light');

toggle?.addEventListener('click', () => {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem('goker-theme', next);
  applyTheme(next);
});

/* Mouse-tracking goker footer eyes */
const logo = document.querySelector('.goker-logo');
const leftPupil = logo?.querySelector('[data-pupil="left"]');
const rightPupil = logo?.querySelector('[data-pupil="right"]');

if (logo && leftPupil && rightPupil && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const moveEye = (pupil, ex, ey, mx, my) => {
    const angle = Math.atan2(my - ey, mx - ex);
    const maxR = 14;
    const dx = Math.cos(angle) * maxR;
    const dy = Math.sin(angle) * maxR;
    pupil.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };

  window.addEventListener('pointermove', (e) => {
    const rect = logo.getBoundingClientRect();
    const scaleX = 546.34 / rect.width;
    const scaleY = 278.08 / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;
    moveEye(leftPupil, 74.3, 96.5, mx, my);
    moveEye(rightPupil, 195.1, 92.4, mx, my);
  }, { passive: true });
}
