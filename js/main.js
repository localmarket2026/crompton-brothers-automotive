/* Crompton Brothers Automotive — Lightweight Vanilla JS */
(function () {
  'use strict';

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Dropdown toggles for mobile and keyboard users
  document.querySelectorAll('.has-dropdown > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const li = btn.parentElement;
      const isOpen = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.querySelectorAll('.has-dropdown').forEach(function (other) {
        if (other !== li) {
          other.classList.remove('open');
          const ob = other.querySelector('button');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  // Close dropdowns on Escape or outside click
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.has-dropdown.open').forEach(function (li) {
        li.classList.remove('open');
      });
      closeLightbox();
    }
  });

  // Lightbox for Classic Car & Shop Galleries
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('open');
  }

  if (lightbox && lbImg) {
    document.querySelectorAll('[data-lightbox]').forEach(function (el) {
      el.addEventListener('click', function () {
        const img = el.querySelector('img');
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt || '';
        if (lbCap) lbCap.textContent = el.getAttribute('data-caption') || img.alt || '';
        lightbox.classList.add('open');
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Contact / Inquiry Form Submission
  document.querySelectorAll('form[data-contact-form]').forEach(function (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      const submitBtn = form.querySelector('button[type="submit"]');
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      payload.pageUrl = window.location.href;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      if (status) {
        status.className = 'form-status';
        status.textContent = '';
      }

      try {
        const resp = await fetch('/api/submit-form', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!resp.ok) throw new Error('Request failed');
        if (status) {
          status.className = 'form-status success';
          status.textContent = 'Thank you! Tammy, Derek, or Riaz will call you back shortly during shop hours (Mon to Fri, 8:00 AM to 5:00 PM). For urgent help, call (604) 540-0304.';
        }
        form.reset();
      } catch (err) {
        if (status) {
          status.className = 'form-status error';
          status.textContent = 'We could not send your message online right now. Please call us directly at (604) 540-0304 and we will be glad to help.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
    });
  });
})();
