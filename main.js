(() => {
  'use strict';

  // Nav scroll effect
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Drone flight path animation
  const flightPath1 = document.getElementById('flightPath1');
  const flightPath2 = document.getElementById('flightPath2');
  const drone1 = document.getElementById('drone1');
  const drone2 = document.getElementById('drone2');

  if (flightPath1 && drone1 && flightPath2 && drone2) {
    const pathLen1 = flightPath1.getTotalLength();
    const pathLen2 = flightPath2.getTotalLength();
    const duration1 = 18000; // ms for full path traversal
    const duration2 = 25000;
    let startTime = null;

    function animateDrones(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      // Drone 1: forward along path 1
      const progress1 = (elapsed % duration1) / duration1;
      const point1 = flightPath1.getPointAtLength(progress1 * pathLen1);
      // Get a point slightly ahead for rotation
      const aheadProgress1 = ((progress1 * pathLen1) + 2) % pathLen1;
      const ahead1 = flightPath1.getPointAtLength(aheadProgress1);
      const angle1 = Math.atan2(ahead1.y - point1.y, ahead1.x - point1.x) * (180 / Math.PI);
      drone1.setAttribute('transform', `translate(${point1.x}, ${point1.y}) rotate(${angle1 * 0.3})`);

      // Drone 2: forward along path 2
      const progress2 = (elapsed % duration2) / duration2;
      const point2 = flightPath2.getPointAtLength(progress2 * pathLen2);
      const aheadProgress2 = ((progress2 * pathLen2) + 2) % pathLen2;
      const ahead2 = flightPath2.getPointAtLength(aheadProgress2);
      const angle2 = Math.atan2(ahead2.y - point2.y, ahead2.x - point2.x) * (180 / Math.PI);
      drone2.setAttribute('transform', `translate(${point2.x}, ${point2.y}) rotate(${angle2 * 0.3})`);

      requestAnimationFrame(animateDrones);
    }

    requestAnimationFrame(animateDrones);
  }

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
