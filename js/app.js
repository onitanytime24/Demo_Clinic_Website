/* ==========================================================================
   CarePulse Family Clinic & Hospital - Shared UI & Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Initialize AOS animations if loaded (disabled on mobile for 60fps scroll)
  if (window.AOS) {
    window.AOS.init({
      duration: 600,
      once: true,
      offset: 40,
      easing: 'ease-out-cubic',
      disable: () => window.innerWidth < 768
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
