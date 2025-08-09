(() => {
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Smooth scroll for internal links
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof Element) {
      const link = target.closest('a[href^="#"]');
      if (link && link.getAttribute('href') && link.getAttribute('href') !== '#') {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeDrawer();
        }
      }
    }
  });

  // Drawer / burger menu
  const burger = qs('#burger');
  const drawer = qs('#drawer');
  const closeBtn = qs('#close-drawer');
  const overlay = qs('#overlay');

  function openDrawer() {
    if (!drawer || !overlay || !burger) return;
    drawer.hidden = false;
    overlay.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    overlay.dataset.open = 'true';
    burger.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!drawer || !overlay || !burger) return;
    drawer.setAttribute('aria-hidden', 'true');
    overlay.dataset.open = 'false';
    burger.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    setTimeout(() => {
      if (drawer.getAttribute('aria-hidden') === 'true') {
        drawer.hidden = true;
        overlay.hidden = true;
      }
    }, 220);
  }

  burger?.addEventListener('click', () => {
    if (drawer?.getAttribute('aria-hidden') === 'false') {
      closeDrawer();
    } else {
      openDrawer();
    }
  });
  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // Countdown to 2025-08-10 23:59:59 local time
  const targetDate = new Date('2025-08-10T23:59:59');
  const elD = qs('#cd-d');
  const elH = qs('#cd-h');
  const elM = qs('#cd-m');
  const elS = qs('#cd-s');

  function updateCountdown() {
    const now = new Date();
    let diff = targetDate.getTime() - now.getTime();
    if (diff < 0) diff = 0;

    const seconds = Math.floor(diff / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (elD) elD.textContent = String(days).padStart(2, '0');
    if (elH) elH.textContent = String(hours).padStart(2, '0');
    if (elM) elM.textContent = String(minutes).padStart(2, '0');
    if (elS) elS.textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Current year in footer
  const year = qs('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();