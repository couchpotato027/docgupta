/**
 * Dr. Gupta's Shri Ram Dental Care
 * Main JavaScript - Animations, Form Handling, Mobile Menu
 */

// ==========================================================================
// Scroll Animations (Intersection Observer)
// ==========================================================================
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeInObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
  fadeInObserver.observe(el);
});

// ==========================================================================
// Header Scroll Effect
// ==========================================================================
const header = document.getElementById('header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  
  if (currentScrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScrollY = currentScrollY;
});

// ==========================================================================
// Mobile Menu Toggle
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
  }
});

// ==========================================================================
// Smooth Scrolling for Navigation Links
// ==========================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ==========================================================================
// Appointment Form Handling
// ==========================================================================
const appointmentForm = document.getElementById('appointmentForm');
const formSuccess = document.getElementById('formSuccess');

appointmentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(appointmentForm);
  const data = Object.fromEntries(formData);
  
  // Basic validation
  if (!data.name.trim() || !data.phone.trim()) {
    alert('Please fill in all required fields.');
    return;
  }
  
  // Phone validation (basic Indian phone number)
  const phoneRegex = /^[6-9]\d{9}$/;
  const cleanPhone = data.phone.replace(/\s+/g, '').replace(/^\+91/, '');
  
  if (!phoneRegex.test(cleanPhone)) {
    alert('Please enter a valid 10-digit phone number.');
    return;
  }
  
  // Simulate form submission (replace with actual API call in production)
  console.log('Appointment Request:', data);
  
  // Show success message
  appointmentForm.style.display = 'none';
  formSuccess.classList.add('show');
  
  // Reset form after 5 seconds (optional)
  setTimeout(() => {
    appointmentForm.reset();
    appointmentForm.style.display = 'flex';
    formSuccess.classList.remove('show');
  }, 5000);
});

// ==========================================================================
// Set minimum date for date picker (today)
// ==========================================================================
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ==========================================================================
// Placeholder Images (Generate colored placeholders if images don't load)
// ==========================================================================
function createPlaceholderImage(element, text, bgColor = '#4A90A4') {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  element.src = canvas.toDataURL();
}

// Apply placeholders for images that fail to load
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    const placeholderTexts = {
      'heroImage': 'Dental Care',
      'doctorImage': 'Dr. Gupta',
      'gallery1': 'Reception',
      'gallery2': 'Treatment Room',
      'gallery3': 'Equipment',
      'gallery4': 'Waiting Area',
      'gallery5': 'Sterilization',
      'gallery6': 'Dental Chair'
    };
    
    const colors = {
      'heroImage': '#4A90A4',
      'doctorImage': '#8FB996',
      'gallery1': '#6BA8B8',
      'gallery2': '#4A90A4',
      'gallery3': '#7AA385',
      'gallery4': '#8FB996',
      'gallery5': '#4A90A4',
      'gallery6': '#6BA8B8'
    };
    
    const text = placeholderTexts[this.id] || 'Image';
    const color = colors[this.id] || '#4A90A4';
    
    createPlaceholderImage(this, text, color);
  });
});

// Trigger error for missing images on load
window.addEventListener('load', () => {
  document.querySelectorAll('img').forEach(img => {
    if (!img.complete || img.naturalHeight === 0) {
      img.dispatchEvent(new Event('error'));
    }
  });
});
