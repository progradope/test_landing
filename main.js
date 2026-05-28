(() => {
  'use strict';

  // Nav scroll effect
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Reveal on scroll (Intersection Observer)
  const reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach(el => observer.observe(el));
  }

  // Form handling
  const form = document.getElementById('demoForm');
  const success = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      // Clear previous invalid states
      form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));

      // Validate required fields
      const required = form.querySelectorAll('[required]');
      let valid = true;

      required.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('invalid');
          valid = false;
        }
      });

      // Email format check
      const email = form.querySelector('#workEmail');
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('invalid');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Collect data (ready for backend integration)
      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());
      console.log('Demo request submitted:', payload);

      // TODO: Replace with actual API call
      // fetch('/api/demo-request', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // });

      // Show success state
      success.hidden = false;
    });

    // Remove invalid state on input
    form.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', () => input.classList.remove('invalid'));
    });
  }
})();
