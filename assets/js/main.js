/* Monikadr – interactions: mobile menu, hero carousel, portfolio filters and
   carousel, testimonials carousel, contact form. No dependencies.
   Layout numbers (slide widths, offsets) live in style.css; this file only
   tracks state and exposes the current index as the --i custom property. */
(function () {
  'use strict';

  const narrowQuery = window.matchMedia('(max-width: 767.98px)');
  const wideHeaderQuery = window.matchMedia('(min-width: 1024px)');

  /* Renders that depend on the viewport; re-run on resize. */
  const viewportRenders = [];

  const pad = (n) => (n < 10 ? '0' + n : '' + n);
  /* Older Safari only has the deprecated addListener on media query lists. */
  const onQueryChange = (query, handler) => {
    if (query.addEventListener) query.addEventListener('change', handler);
    else query.addListener(handler);
  };
  /* True unless the element (or an ancestor) is display: none. */
  const isRendered = (el) => el.getClientRects().length > 0;

  /* ---------- Menu overlay ---------- */

  function initMenu() {
    const menu = document.getElementById('menu');
    const openButton = document.querySelector('[data-menu-open]');
    if (!menu || !openButton) return;
    const closeButton = menu.querySelector('[data-menu-close]');
    if (!closeButton) return;

    const isOpen = () => !menu.hidden;

    function open() {
      menu.hidden = false;
      openButton.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-open');
      closeButton.focus();
    }

    function close(restoreFocus) {
      if (!isOpen()) return;
      menu.hidden = true;
      openButton.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-open');
      if (restoreFocus) openButton.focus();
    }

    openButton.addEventListener('click', open);
    closeButton.addEventListener('click', () => close(true));

    /* Following a menu link closes the overlay and lets the browser jump to the section. */
    menu.addEventListener('click', (event) => {
      if (event.target.closest('[data-menu-link]')) close(false);
    });

    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        close(true);
        return;
      }
      if (event.key !== 'Tab') return;
      /* Keep keyboard focus inside the dialog while it is open. */
      const items = Array.from(menu.querySelectorAll('a[href], button:not([disabled])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    /* The overlay only exists for the narrow header. */
    onQueryChange(wideHeaderQuery, (event) => {
      if (event.matches) close(false);
    });
  }

  /* ---------- Hero carousel ---------- */

  function initHero() {
    const root = document.querySelector('[data-hero]');
    if (!root) return;
    const track = root.querySelector('[data-hero-track]');
    const number = root.querySelector('[data-hero-num]');
    const caption = root.querySelector('[data-hero-caption]');
    const count = root.querySelector('[data-hero-count]');
    const progress = root.querySelector('[data-hero-progress]');
    const prev = root.querySelector('[data-hero-prev]');
    const next = root.querySelector('[data-hero-next]');
    if (!track || !number || !caption || !count || !progress || !prev || !next) return;

    const allSlides = Array.from(track.children);
    let index = 0;

    /* Some slides exist only in the wide layout, so the set depends on the viewport. */
    const currentSlides = () => allSlides.filter(isRendered);

    function render() {
      const slides = currentSlides();
      const total = slides.length;
      if (!total) return;
      if (index >= total) index = total - 1;

      allSlides.forEach((slide) => slide.classList.remove('is-active'));
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === index);
        slide.setAttribute('aria-label', (i + 1) + ' z ' + total);
      });

      const active = slides[index];
      const wideCaption = active.getAttribute('data-caption-wide');
      track.style.setProperty('--i', String(index));
      number.textContent = pad(index + 1);
      caption.textContent = (!narrowQuery.matches && wideCaption) || active.getAttribute('data-caption') || '';
      count.textContent = pad(index + 1) + ' / ' + pad(total);
      progress.style.width = ((index + 1) / total * 100) + '%';
    }

    function step(delta) {
      const total = currentSlides().length;
      if (!total) return;
      index = (index + delta + total) % total;
      render();
    }

    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    viewportRenders.push(render);
    render();
  }

  /* ---------- Portfolio: filters + carousel ---------- */

  function initPortfolio() {
    const track = document.querySelector('[data-portfolio-track]');
    const count = document.querySelector('[data-portfolio-count]');
    const prev = document.querySelector('[data-portfolio-prev]');
    const next = document.querySelector('[data-portfolio-next]');
    if (!track || !count || !prev || !next) return;

    const cards = Array.from(track.children);
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    let category = 'all';
    let index = 0;

    /* How many cards stay in view at the last step – set per layout in style.css. */
    function perView() {
      const value = parseInt(getComputedStyle(track).getPropertyValue('--per-view'), 10);
      return value > 0 ? value : 1;
    }

    function lastIndex() {
      return Math.max(cards.filter(isRendered).length - perView(), 0);
    }

    function render() {
      cards.forEach((card) => {
        card.hidden = category !== 'all' && card.getAttribute('data-cat') !== category;
      });
      filterButtons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-filter') === category));
      });

      const last = lastIndex();
      if (index > last) index = last;
      track.style.setProperty('--i', String(index));
      count.textContent = pad(index + 1) + ' / ' + pad(last + 1);
    }

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        category = button.getAttribute('data-filter');
        index = 0;
        render();
      });
    });
    prev.addEventListener('click', () => {
      index = Math.max(index - 1, 0);
      render();
    });
    next.addEventListener('click', () => {
      index = Math.min(index + 1, lastIndex());
      render();
    });
    viewportRenders.push(render);
    render();
  }

  /* ---------- Testimonials carousel ---------- */

  function initQuotes() {
    const track = document.querySelector('[data-quotes-track]');
    const prev = document.querySelector('[data-quotes-prev]');
    const next = document.querySelector('[data-quotes-next]');
    if (!track || !prev || !next) return;

    const total = track.children.length;
    const dots = Array.from(document.querySelectorAll('[data-quotes-dot]'));
    let index = 0;
    if (!total) return;

    function render() {
      track.style.setProperty('--i', String(index));
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === index);
        if (i === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function show(i) {
      index = (i + total) % total;
      render();
    }

    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    render();
  }

  /* ---------- Contact form ---------- */

  function initForm() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;
    const status = form.querySelector('[data-form-status]');
    const submit = form.querySelector('[type="submit"]');
    const name = form.elements.namedItem('imie');
    const email = form.elements.namedItem('email');
    const message = form.elements.namedItem('wiadomosc');
    const consent = form.elements.namedItem('zgoda');
    if (!status || !submit || !name || !email || !message || !consent) return;

    /* The narrow design uses a shorter textarea hint. */
    const widePlaceholder = message.getAttribute('placeholder') || '';
    const narrowPlaceholder = message.getAttribute('data-placeholder-narrow') || widePlaceholder;
    const renderPlaceholder = () => {
      message.setAttribute('placeholder', narrowQuery.matches ? narrowPlaceholder : widePlaceholder);
    };
    viewportRenders.push(renderPlaceholder);
    renderPlaceholder();

    /* Validation messages replace the browser's own bubbles. */
    form.noValidate = true;
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const checks = [
      [name, () => (name.value.trim() ? '' : 'Podaj swoje imię.')],
      [email, () => {
        const value = email.value.trim();
        if (!value) return 'Podaj adres e-mail.';
        return EMAIL_PATTERN.test(value) ? '' : 'Sprawdź adres e-mail – wygląda na niepełny.';
      }],
      [message, () => (message.value.trim() ? '' : 'Napisz kilka słów o sesji.')],
      [consent, () => (consent.checked ? '' : 'Zaznacz zgodę na przetwarzanie danych.')]
    ];

    function validate(field, check) {
      const error = document.getElementById(field.getAttribute('aria-describedby'));
      const text = check();
      if (text) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
      if (error) {
        error.textContent = text;
        error.hidden = !text;
      }
      return !text;
    }

    function setStatus(text) {
      status.textContent = text;
      status.hidden = !text;
    }

    function contactAddress() {
      const link = document.querySelector('[data-contact-email]');
      return link ? link.textContent.trim() : '';
    }

    function selectedKind() {
      const checked = form.querySelector('input[name="rodzaj"]:checked');
      return checked ? checked.value : '';
    }

    /* No endpoint configured: hand the message over to the visitor's mail app. */
    function openMailApp() {
      const address = contactAddress();
      const lines = ['Imię: ' + name.value.trim(), 'E-mail: ' + email.value.trim()];
      if (selectedKind()) lines.push('Rodzaj sesji: ' + selectedKind());
      lines.push('', message.value.trim().replace(/\r?\n/g, '\r\n'));
      const subject = 'Zapytanie o sesję – ' + name.value.trim();
      window.location.href = 'mailto:' + encodeURIComponent(address).replace(/%40/g, '@') +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\r\n'));
      setStatus('Otwieram program pocztowy z gotową wiadomością – wystarczy ją wysłać. ' +
        'Jeśli nic się nie otworzyło, napisz na adres ' + address + '.');
    }

    function sendToEndpoint(endpoint) {
      submit.disabled = true;
      setStatus('Wysyłam wiadomość…');
      fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then((response) => {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          form.reset();
          setStatus('Dziękuję! Wiadomość została wysłana.');
        })
        .catch(() => {
          setStatus('Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz na adres ' + contactAddress() + '.');
        })
        .then(() => {
          submit.disabled = false;
        });
    }

    checks.forEach(([field, check]) => {
      const recheck = () => {
        if (field.hasAttribute('aria-invalid')) validate(field, check);
      };
      field.addEventListener('input', recheck);
      field.addEventListener('change', recheck);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      setStatus('');
      const invalid = checks.filter(([field, check]) => !validate(field, check));
      if (invalid.length) {
        invalid[0][0].focus();
        return;
      }
      const endpoint = typeof window.FORM_ENDPOINT === 'string' ? window.FORM_ENDPOINT.trim() : '';
      if (endpoint) sendToEndpoint(endpoint);
      else openMailApp();
    });
  }

  initMenu();
  initHero();
  initPortfolio();
  initQuotes();
  initForm();

  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    if (resizeFrame) return;
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      viewportRenders.forEach((render) => render());
    });
  });
})();
