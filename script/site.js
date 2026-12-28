// Shared by every page: menu highlight, video tabs and photo galleries.
(() => {
  // MENU: highlight the page that is open.
  // Single event pages (aib-partner-2025-bct.html) highlight their year page.
  const page = location.pathname.split('/').pop() || 'index.html';
  const menuPage = page.replace(/^(aib-partner-\d{4})-.*/, '$1.html');
  const navbar = document.getElementById('navbar-container');

  function highlightMenu() {
    const links = [...navbar.querySelectorAll('a.nav-link, a.dropdown-item')]
      .filter(link => link.getAttribute('href') === menuPage);
    links.forEach(link => {
      link.classList.add('current');
      if (page === menuPage) link.setAttribute('aria-current', 'page');
    });
    // Mark the dropdown itself too, unless the page has its own link in the bar
    if (links.length && !links.some(link => link.matches('.nav-link'))) {
      links[0].closest('.dropdown').querySelector('.dropdown-toggle').classList.add('current');
    }
  }

  if (navbar) {
    // The menu is loaded separately, so wait for it to arrive
    new MutationObserver(highlightMenu).observe(navbar, { childList: true });
    highlightMenu();
  }

  // VIDEOS: stop a video when the visitor switches to another tab.
  // Putting a fresh copy of the player in its place is what stops it.
  document.addEventListener('hidden.bs.tab', event => {
    const pane = document.querySelector(event.target.getAttribute('data-bs-target'));
    if (pane) pane.querySelectorAll('iframe').forEach(frame => frame.replaceWith(frame.cloneNode()));
  });

  // GALLERY: enlarge photos, with next, previous and close.
  // Each gallery photo opens its own file. Other links that open the
  // enlarged view, such as a programme poster, name theirs in data-img.
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;

  const thumbs = [...document.querySelectorAll('.gallery-thumb')];
  const large = document.getElementById('lightboxImage');
  const content = modal.querySelector('.modal-content');
  let index = -1;

  modal.removeAttribute('aria-labelledby');
  modal.setAttribute('aria-label', 'Enlarged photo');
  content.insertAdjacentHTML('beforeend', `
    <div class="lightbox-bar">
      <button type="button" class="lightbox-btn" data-step="-1" aria-label="Previous photo">&#10094;</button>
      <span class="lightbox-count" aria-live="polite"></span>
      <button type="button" class="lightbox-btn" data-step="1" aria-label="Next photo">&#10095;</button>
      <button type="button" class="lightbox-btn" data-bs-dismiss="modal" aria-label="Close">&#10005;</button>
    </div>`);
  const count = content.querySelector('.lightbox-count');
  const steps = content.querySelectorAll('[data-step]');

  function show(src, alt) {
    large.src = src;
    large.alt = alt;
  }

  function showThumb(i) {
    index = (i + thumbs.length) % thumbs.length;
    show(thumbs[index].getAttribute('src'), thumbs[index].alt);
    count.textContent = `${index + 1} of ${thumbs.length}`;
  }

  // Let keyboard users reach and open the photos
  thumbs.forEach(thumb => {
    thumb.tabIndex = 0;
    thumb.setAttribute('role', 'button');
    thumb.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        thumb.click();
      }
    });
  });

  modal.addEventListener('show.bs.modal', event => {
    const trigger = event.relatedTarget;
    const i = thumbs.indexOf(trigger);
    steps.forEach(button => { button.hidden = i < 0 || thumbs.length < 2; });
    if (i >= 0) {
      showThumb(i);
    } else {
      index = -1;
      count.textContent = '';
      show(trigger.dataset.img, trigger.querySelector('img')?.alt || '');
    }
  });

  steps.forEach(button => button.addEventListener('click', () => showThumb(index + Number(button.dataset.step))));

  modal.addEventListener('keydown', event => {
    if (index < 0) return;
    if (event.key === 'ArrowRight') showThumb(index + 1);
    if (event.key === 'ArrowLeft') showThumb(index - 1);
  });
})();
