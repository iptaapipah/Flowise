(function () {
  const drawer = document.getElementById('drawer');
  const burger = document.getElementById('burger');
  const backdrop = document.getElementById('backdrop');
  const NAV_HEIGHT = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;

  function openDrawer() {
    drawer.classList.add('open');
    backdrop.classList.add('show');
    backdrop.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('show');
    setTimeout(() => { backdrop.hidden = true; }, 200);
    burger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  }
  function toggleDrawer() {
    if (drawer.classList.contains('open')) closeDrawer(); else openDrawer();
  }

  if (burger) burger.addEventListener('click', toggleDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  // Smooth scroll with offset for sticky navbar
  function smoothScrollToId(hash) {
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const absoluteY = rect.top + window.scrollY - (NAV_HEIGHT + 12);
    window.scrollTo({ top: absoluteY, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const url = new URL(link.href);
    const hash = url.hash;
    if (hash && hash !== '#') {
      e.preventDefault();
      smoothScrollToId(hash);
      closeDrawer();
    }
  });

  // Countdown to 2025-08-10 23:59:59 (local time)
  const target = new Date('2025-08-10T23:59:59');
  const cdD = document.getElementById('cd-d');
  const cdH = document.getElementById('cd-h');
  const cdM = document.getElementById('cd-m');
  const cdS = document.getElementById('cd-s');

  function updateCountdown() {
    const now = new Date();
    let diff = target.getTime() - now.getTime();
    if (diff < 0) diff = 0;

    const seconds = Math.floor(diff / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (cdD) cdD.textContent = String(days);
    if (cdH) cdH.textContent = String(hours).padStart(2, '0');
    if (cdM) cdM.textContent = String(minutes).padStart(2, '0');
    if (cdS) cdS.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();