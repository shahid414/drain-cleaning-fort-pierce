/**
 * FORT PIERCE PRO DRAIN & SEWER
 * Main Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('open')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      }
    });
  }

  // Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close others
        faqItems.forEach((other) => other.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // Interactive Cost Calculator
  const calcServiceBtns = document.querySelectorAll('[data-calc-service]');
  const calcPropertyBtns = document.querySelectorAll('[data-calc-property]');
  const calcSeverityBtns = document.querySelectorAll('[data-calc-severity]');
  const priceDisplay = document.getElementById('calcEstimatedPrice');
  const descDisplay = document.getElementById('calcEstimatedDesc');

  let selectedService = 'standard';
  let selectedProperty = 'residential';
  let selectedSeverity = 'moderate';

  const pricingMatrix = {
    standard: {
      base: 149,
      name: 'Standard Drain Snaking & Cable Auger',
      residential: 0,
      commercial: 110,
      mild: -30,
      moderate: 0,
      severe: 70,
    },
    jetting: {
      base: 395,
      name: 'High-Pressure Hydro Jetting (Up to 4000 PSI)',
      residential: 0,
      commercial: 150,
      mild: -45,
      moderate: 0,
      severe: 130,
    },
    camera: {
      base: 185,
      name: 'High-Definition Sewer Camera Video Inspection',
      residential: 0,
      commercial: 85,
      mild: 0,
      moderate: 0,
      severe: 40,
    },
  };

  function updateCalculator() {
    if (!priceDisplay) return;
    const config = pricingMatrix[selectedService];
    if (!config) return;

    let minPrice = config.base + config[selectedProperty] + config[selectedSeverity];
    let maxPrice = minPrice + 90;

    priceDisplay.textContent = `$${minPrice} - $${maxPrice}`;
    if (descDisplay) {
      descDisplay.textContent = `Estimated for Fort Pierce & St. Lucie County (${selectedProperty === 'residential' ? 'Residential Home' : 'Commercial Facility'}, ${selectedSeverity} clog condition). Includes 100% clog-free guarantee.`;
    }
  }

  function setupButtonGroup(buttons, callback) {
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        callback(btn.dataset);
        updateCalculator();
      });
    });
  }

  if (calcServiceBtns.length) {
    setupButtonGroup(calcServiceBtns, (data) => {
      selectedService = data.calcService;
    });
  }
  if (calcPropertyBtns.length) {
    setupButtonGroup(calcPropertyBtns, (data) => {
      selectedProperty = data.calcProperty;
    });
  }
  if (calcSeverityBtns.length) {
    setupButtonGroup(calcSeverityBtns, (data) => {
      selectedSeverity = data.calcSeverity;
    });
  }



  // Dynamic Year in Footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
