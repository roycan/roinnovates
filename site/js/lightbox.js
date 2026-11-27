/* ==========================================================================
   RoiInnovates — screenshot lightbox
   Progressive enhancement over the plain direct-image links in the markup.

   Baseline (JS off): every `.figure__zoom` is an ordinary <a href="...png">.
   Clicking it opens the raw screenshot. Nothing here is required to read or
   navigate the site.

   With JS on: the click is intercepted and the screenshot opens in a native
   <dialog> instead — so Escape, backdrop-click, modal focus trapping and
   focus return all come from the browser rather than from this file.

   No dependencies, no framework. One <script defer> per page that has
   screenshots. Everything below is either wiring the native dialog or the
   one thing the platform does not give us for free: moving between images.
   ========================================================================== */
(function () {
  'use strict';

  var dialog = document.getElementById('lightbox');

  // No <dialog> support (or no dialog on this page): leave the links alone so
  // they keep working as direct-image links.
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var links = Array.prototype.slice.call(document.querySelectorAll('.figure__zoom'));
  if (!links.length) return;

  var img = document.getElementById('lightbox-img');
  var caption = document.getElementById('lightbox-caption');
  var prev = document.getElementById('lightbox-prev');
  var next = document.getElementById('lightbox-next');
  var closeBtn = document.getElementById('lightbox-close');

  var index = 0;
  var opener = null;
  var many = links.length > 1;

  /* The trigger already points at the image file, so we never need to hard-code
     paths here. The figure around the link supplies alt text and caption. */
  function describe(i) {
    var link = links[i];
    var figure = link.closest('figure') || link.closest('.figure');
    var frameImg = figure && figure.querySelector('.figure__frame img');
    var desc = figure && figure.querySelector('.figure__desc');
    return {
      src: link.getAttribute('href'),
      alt: frameImg ? (frameImg.getAttribute('alt') || '') : '',
      caption: desc ? desc.textContent.trim() : ''
    };
  }

  function show(i) {
    index = ((i % links.length) + links.length) % links.length;
    var item = describe(index);
    img.setAttribute('src', item.src);
    img.setAttribute('alt', item.alt);
    caption.textContent = item.caption;
    prev.hidden = !many;
    next.hidden = !many;
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (event) {
      event.preventDefault();          // stay on the page, open the dialog
      opener = link;
      show(i);
      dialog.showModal();              // native: modal, focus trap, Escape
    });
  });

  prev.addEventListener('click', function () { show(index - 1); });
  next.addEventListener('click', function () { show(index + 1); });
  closeBtn.addEventListener('click', function () { dialog.close(); });

  // Click on the backdrop (the dialog element itself, outside its content).
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  /* Focus and keyboard handling in one place.
     - ArrowLeft/ArrowRight step between screenshots.
     - Tab wraps between the first and last control inside the lightbox.

     The platform already traps focus in a modal dialog, but a Tab pressed on
     the last control moves focus to <body> for one stop before cycling back,
     and the focus ring vanishes for that stop. Wrapping explicitly keeps focus
     on a visible control at all times, in either direction. */
  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
      return;
    }
    if (event.key !== 'Tab') return;

    var focusable = Array.prototype.filter.call(
      dialog.querySelectorAll('button'),
      function (el) { return !el.hidden && !el.disabled; }
    );
    if (!focusable.length) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    var active = document.activeElement;

    if (!dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* Focus return. The browser restores focus on close(), but not always to the
     element the user is now looking at after stepping through images — so we
     put it back on the Enlarge link for the screenshot that is on screen. */
  dialog.addEventListener('close', function () {
    var target = opener || links[index];
    if (links.indexOf(target) === -1) target = links[index];
    if (target && typeof target.focus === 'function') target.focus();
  });
})();
