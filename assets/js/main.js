document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Fadeout
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    });
    // Fallback if load event already fired
    if (document.readyState === 'complete') {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }
  }

  // 2. Header Scroll state & Back to Top Toggle
  const header = document.querySelector('header');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 300) {
      if (backToTopBtn) backToTopBtn.classList.add('show');
    } else {
      if (backToTopBtn) backToTopBtn.classList.remove('show');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileToggleBtn = document.querySelector('.mobile-toggle');
  const drawerCloseBtn = document.querySelector('.drawer-close');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const drawerOverlay = document.querySelector('.drawer-overlay');

  if (mobileToggleBtn && mobileDrawer && drawerOverlay) {
    mobileToggleBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      drawerOverlay.classList.add('show');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  }

  const closeDrawer = () => {
    if (mobileDrawer && drawerOverlay) {
      mobileDrawer.classList.remove('open');
      drawerOverlay.classList.remove('show');
      document.body.style.overflow = 'auto'; // Unlock background scroll
    }
  };

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  // Close drawer on clicking links
  const drawerLinks = document.querySelectorAll('.drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // 4. Stats Counter Animation using IntersectionObserver
  const statsSection = document.querySelector('.stats-section');
  const statCounts = document.querySelectorAll('.stat-count');
  
  if (statsSection && statCounts.length > 0) {
    let animated = false;
    const startCountAnimation = () => {
      statCounts.forEach(countEl => {
        const target = parseInt(countEl.getAttribute('data-target'), 10) || 0;
        const prefix = countEl.getAttribute('data-prefix') || '';
        const suffix = countEl.getAttribute('data-suffix') || '';
        let start = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / target)) || 15;
        
        const timer = setInterval(() => {
          start += Math.ceil(target / 100);
          if (start >= target) {
            countEl.textContent = prefix + target + suffix;
            clearInterval(timer);
          } else {
            countEl.textContent = prefix + start + suffix;
          }
        }, stepTime);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          startCountAnimation();
          animated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  // 5. Swiper JS Initializations (Checks if CDN loaded & Swiper exists)
  if (typeof Swiper !== 'undefined') {
    // Hero Slider
    if (document.querySelector('.hero-slider')) {
      new Swiper('.hero-slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: { crossFade: true },
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: '.hero-next',
          prevEl: '.hero-prev',
        },
        speed: 1000,
      });
    }

    // Services Slider
    if (document.querySelector('.services-slider')) {
      new Swiper('.services-slider', {
        loop: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        spaceBetween: 30,
        breakpoints: {
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }
      });
    }

    // Testimonials Slider
    if (document.querySelector('.testimonials-slider')) {
      new Swiper('.testimonials-slider', {
        loop: true,
        autoplay: {
          delay: 4500,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        spaceBetween: 30,
        breakpoints: {
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 }
        }
      });
    }

    // Partners Slider
    if (document.querySelector('.partners-slider')) {
      new Swiper('.partners-slider', {
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        spaceBetween: 40,
        breakpoints: {
          320: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 }
        }
      });
    }
  }

  // 6. Products Filter Grid (Isotope.js)
  const productsGrid = document.querySelector('.products-grid');
  if (productsGrid && typeof Isotope !== 'undefined') {
    // Initialize Isotope
    const iso = new Isotope(productsGrid, {
      itemSelector: '.product-item',
      layoutMode: 'fitRows',
      transitionDuration: '0.6s'
    });

    // Setup filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from other buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Apply filter
        const filterValue = btn.getAttribute('data-filter');
        iso.arrange({ filter: filterValue });
      });
    });

    // Run layout again after window is fully loaded to prevent overlap
    window.addEventListener('load', () => {
      iso.layout();
    });
  }

  // 7. Interactive Questionnaire / Quote Request Wizard
  const quoteWizardForm = document.getElementById('quote-wizard-form');
  if (quoteWizardForm) {
    const steps = Array.from(quoteWizardForm.querySelectorAll('.wizard-step'));
    const nextBtns = quoteWizardForm.querySelectorAll('.next-step');
    const prevBtns = quoteWizardForm.querySelectorAll('.prev-step');
    const indicators = Array.from(document.querySelectorAll('.step-indicator'));
    const indicatorBar = document.getElementById('quote-indicator-bar');
    let currentStep = 0;

    const updateWizardVisuals = () => {
      steps.forEach((step, idx) => {
        if (idx === currentStep) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });

      indicators.forEach((indicator, idx) => {
        if (idx === currentStep) {
          indicator.className = 'step-indicator active';
        } else if (idx < currentStep) {
          indicator.className = 'step-indicator completed';
        } else {
          indicator.className = 'step-indicator';
        }
      });

      if (indicatorBar) {
        const percent = (currentStep / (steps.length - 1)) * 100;
        indicatorBar.style.width = `${percent}%`;
      }
    };

    // Next button clicks
    nextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Simple step validation before advancing
        const inputs = steps[currentStep].querySelectorAll('input[required], select[required], textarea[required]');
        let valid = true;
        inputs.forEach(input => {
          if (!input.value.trim()) {
            valid = false;
            input.style.borderColor = 'red';
          } else {
            input.style.borderColor = '';
          }
        });

        // Special check for Step 1 (Services choice box)
        if (currentStep === 0) {
          const selectedChoice = steps[0].querySelector('.choice-box.selected');
          if (!selectedChoice) {
            valid = false;
            alert('Please select a service category to proceed.');
          }
        }

        if (valid && currentStep < steps.length - 1) {
          currentStep++;
          updateWizardVisuals();
        }
      });
    });

    // Previous button clicks
    prevBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep--;
          updateWizardVisuals();
        }
      });
    });

    // Choice Boxes (Step 1 of quote form)
    const choiceBoxes = quoteWizardForm.querySelectorAll('.choice-box');
    const serviceInput = document.getElementById('selected-service');
    choiceBoxes.forEach(box => {
      box.addEventListener('click', () => {
        choiceBoxes.forEach(b => b.classList.remove('selected'));
        box.classList.add('selected');
        const choiceVal = box.getAttribute('data-value');
        if (serviceInput) {
          serviceInput.value = choiceVal;
        }
      });
    });

    // Form Submission Success Modal
    quoteWizardForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show submitting spinner
      const submitBtn = quoteWizardForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

      setTimeout(() => {
        // Switch card content to Success
        const cardBody = document.querySelector('.quote-wizard-card');
        cardBody.innerHTML = `
          <div class="submission-success">
            <div class="success-icon"><i class="far fa-check-circle"></i></div>
            <h2 class="text-gradient">Quote Request Submitted!</h2>
            <p style="color: var(--text-secondary); margin: 20px 0 30px 0;">
              Thank you for contacting Siltawe Import & Export. Your request has been successfully registered. 
              Our trade operations team will review your specifications and contact you via email or phone within 24 hours.
            </p>
            <a href="../" class="btn-premium"><i class="fas fa-home"></i> Back to Homepage</a>
          </div>
        `;
      }, 1500);
    });
  }

  // 8. Contact Form submission validation & feedback
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';

      setTimeout(() => {
        const formContainer = contactForm.parentElement;
        formContainer.innerHTML = `
          <div class="submission-success" style="padding: 40px 10px;">
            <div class="success-icon"><i class="far fa-check-circle"></i></div>
            <h3 class="text-gradient" style="font-size: 28px; margin-bottom: 15px;">Message Sent Successfully!</h3>
            <p style="color: var(--text-secondary); margin-bottom: 30px;">
              Thank you for reaching out to Siltawe. We have received your query, and our customer relations specialist will get back to you shortly.
            </p>
            <a href="../" class="btn-premium"><i class="fas fa-home"></i> Back to Homepage</a>
          </div>
        `;
      }, 1500);
    });
  }

  // 9. FAQ Accordion Toggles
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');
    if (header && body) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherBody = otherItem.querySelector('.faq-body');
          if (otherBody) otherBody.style.maxHeight = null;
        });

        if (!isActive) {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    }
  });
});
