/**
 * Popup Notification
 * Triggers when the user scrolls past a configurable depth (default 50%).
 * Dismissed state is persisted in localStorage so it won't show again.
 */
(function () {
  const popup = document.querySelector('.popup-notification');
  if (!popup) return;

  const storageKey = popup.dataset.storageKey;
  const threshold  = parseInt(popup.dataset.scrollThreshold ?? '50', 10) / 100;
  const position   = popup.dataset.position ?? 'bottom-right';

  /* Apply position from data attribute set by Liquid */
  popup.setAttribute('data-position', position);

  /* If already dismissed, do nothing */
  if (localStorage.getItem(storageKey) === 'dismissed') return;

  /* ── Show / hide helpers ── */
  function showPopup() {
    popup.setAttribute('data-visible', 'true');
    popup.setAttribute('aria-hidden', 'false');
    cleanup();
  }

  function hidePopup(persist) {
    popup.setAttribute('data-visible', 'false');
    popup.setAttribute('aria-hidden', 'true');
    if (persist) {
      localStorage.setItem(storageKey, 'dismissed');
    }
  }

  /* ── Scroll trigger ── */
  function onScroll() {
    const scrolled  = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (scrolled / docHeight >= threshold) {
      showPopup();
    }
  }

  function cleanup() {
    window.removeEventListener('scroll', onScroll, { passive: true });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Close button ── */
  popup.querySelector('[data-popup-close]')?.addEventListener('click', function () {
    hidePopup(true);
  });

  /* ── Theme editor: always show in preview ── */
  if (document.documentElement.classList.contains('shopify-design-mode')) {
    showPopup();
  }
})();
