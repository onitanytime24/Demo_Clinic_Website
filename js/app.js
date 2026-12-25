/* ==========================================================================
   CarePulse Family Clinic & Hospital - Shared UI & Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Initialize AOS animations if loaded (disabled on mobile or reduced-motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.innerWidth >= 768;

  if (window.AOS && !window.gsap) {
    window.AOS.init({
      duration: 600,
      once: true,
      offset: 40,
      easing: 'ease-out-cubic',
      disable: () => !isDesktop || prefersReduced
    });
  }

  // Antigravity GSAP Spatial Motion & ScrollTrigger (Desktop + Reduced-Motion safe)
  if (window.gsap && !prefersReduced && isDesktop) {
    if (window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero spatial entrance
    const heroItems = document.querySelectorAll('.hero .badge, .hero-title, .hero-desc, .hero-cta, .hero-metrics > div');
    if (heroItems.length) {
      window.gsap.from(heroItems, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    }

    const heroCard = document.querySelector('.bento-hero-card');
    if (heroCard) {
      window.gsap.from(heroCard, {
        y: 28,
        rotationX: 6,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    }

    // Parallax on ambient liquid orbs
    if (window.ScrollTrigger) {
      document.querySelectorAll('.liquid-orb').forEach((orb, idx) => {
        window.gsap.to(orb, {
          yPercent: idx % 2 === 0 ? 22 : -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      });

      // Staggered card grid entrances (0.1s domino drop-in, never locks opacity:0)
      document.querySelectorAll('.grid-3, .grid-4, .grid-2, .bento-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.card');
        if (!cards.length) return;
        window.gsap.from(cards, {
          y: 22,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 95%',
            once: true
          }
        });
      });
      window.ScrollTrigger.refresh();
    }
  }

  // Interactive 3D Spatial Tilt & Specular Glass Glare on Pointer Hover (Desktop)
  if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.bento-hero-card, .card').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--gx', `${(x / rect.width) * 100}%`);
        el.style.setProperty('--gy', `${(y / rect.height) * 100}%`);

        if (el.classList.contains('bento-hero-card')) {
          const rx = ((y / rect.height) - 0.5) * -6;
          const ry = ((x / rect.width) - 0.5) * 6;
          el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }
      });

      el.addEventListener('mouseleave', () => {
        if (el.classList.contains('bento-hero-card')) {
          el.style.transform = '';
        }
      });
    });
  }

  // Sticky navbar shadow on scroll
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
  }

  // Update Doctor Portal button if already logged in
  const auth = typeof ClinicStore !== 'undefined' ? ClinicStore.getAuth() : null;
  const portalBtns = document.querySelectorAll('[data-portal-btn]');
  portalBtns.forEach((btn) => {
    if (auth) {
      btn.href = 'admin.html';
      btn.innerHTML = `<i data-lucide="layout-dashboard"></i> Doctor Dashboard`;
    } else {
      btn.href = 'login.html';
    }
  });
  if (window.lucide) window.lucide.createIcons();

  // Animated number counters on scroll
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target.toLocaleString() + suffix;
              clearInterval(timer);
            } else {
              el.textContent = current.toLocaleString() + suffix;
            }
          }, 25);
          obs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((c) => observer.observe(c));
  }
});

// Toast Helper
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

// Global Booking Modal Helpers
function openBookingModal(preselectedService = '') {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  const serviceSelect = document.getElementById('bookService');
  if (serviceSelect && preselectedService) {
    serviceSelect.value = preselectedService;
  }
  modal.classList.add('open');
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) modal.classList.remove('open');
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const patientName = form.patientName.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value;
  const date = form.date.value;
  const time = form.time.value;
  const notes = form.notes.value.trim();

  if (!patientName || !phone || !date) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const matchedService = SERVICES_CATALOG.find((s) => s.name === service);
  const doctor = matchedService ? matchedService.doctor : 'Dr. Elena Rostova';

  ClinicStore.addAppointment({
    patientName,
    phone,
    service,
    doctor,
    date,
    time,
    notes,
    status: 'Scheduled'
  });

  form.reset();
  closeBookingModal();

  if (window.Swal) {
    Swal.fire({
      icon: 'success',
      title: 'Appointment Confirmed!',
      html: `<p style="color:#475569;">Thank you, <strong>${patientName}</strong>.<br>Your <strong>${service}</strong> with <strong>${doctor}</strong> is scheduled for <strong>${date} at ${time}</strong>.</p>`,
      confirmButtonColor: '#4f46e5'
    });
  } else {
    showToast(`Appointment booked for ${patientName} on ${date}!`);
  }
}
