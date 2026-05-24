(function () {

  // === Hamburger menu ===
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // === Active nav link on scroll ===
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(section => observer.observe(section));

  // === Hero headline text scramble ===
  (function () {
    const headline = document.querySelector('.hero-headline');
    if (!headline) return;

    const CHARS = '!@#$%&0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const STAGGER = 55;
    const INITIAL_DELAY = 400;
    const charSpans = [];

    function wrapTextNode(textNode) {
      const frag = document.createDocumentFragment();
      for (const ch of textNode.textContent) {
        const span = document.createElement('span');
        span.textContent = ch;
        if (ch.trim()) {
          span.dataset.ch = ch;
          charSpans.push(span);
        }
        frag.appendChild(span);
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }

    Array.from(headline.childNodes).forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        wrapTextNode(node);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
        Array.from(node.childNodes).forEach(child => {
          if (child.nodeType === Node.TEXT_NODE) wrapTextNode(child);
        });
      }
    });

    charSpans.forEach(span => {
      span.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
    });

    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      charSpans.forEach((span, i) => {
        if (elapsed < INITIAL_DELAY + i * STAGGER) {
          span.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
        } else {
          span.textContent = span.dataset.ch;
        }
      });
      if (elapsed < INITIAL_DELAY + (charSpans.length - 1) * STAGGER) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }());

  // === Contact form — Formspree AJAX submit ===
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        form.style.display = 'none';
        successMsg.style.display = 'block';
      } else {
        submitBtn.textContent = 'Try again';
        submitBtn.disabled = false;
      }
    } catch {
      submitBtn.textContent = 'Try again';
      submitBtn.disabled = false;
    }
  });

})();
