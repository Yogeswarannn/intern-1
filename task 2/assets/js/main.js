/* ==========================================================================
   PORTFOLIO INTERACTIVE LOGIC (TASK 2)
   Responsive Drawer Navigation, Accessible Theme Toggle, Filters & Forms
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize current year in footer copyright
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 1. ACCESSIBLE LIGHT/DARK THEME SWITCHER
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Detect theme preference: LocalStorage -> System preferences -> Default dark
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    
    const userPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    return userPrefersLight ? 'light' : 'dark';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update theme toggle button appearance & screen-reader label
    if (themeToggleBtn) {
      if (theme === 'light') {
        themeToggleBtn.innerHTML = '🌙'; // Icon for switching to dark mode
        themeToggleBtn.setAttribute('aria-label', 'Switch to dark theme');
      } else {
        themeToggleBtn.innerHTML = '☀️'; // Icon for switching to light mode
        themeToggleBtn.setAttribute('aria-label', 'Switch to light theme');
      }
    }
  };

  // Set initial theme
  setTheme(getPreferredTheme());

  // Attach click listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 2. ACCESSIBLE RESPONSIVE NAVIGATION DRAWER
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  
  if (menuToggle && mainNav) {
    const navLinks = mainNav.querySelectorAll('a');
    
    // Find all focusable elements inside the navigation drawer for focus trapping
    const focusableElements = [menuToggle, ...Array.from(navLinks)];
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const openMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'true');
      mainNav.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('active');
      document.body.style.overflow = '';
      menuToggle.focus(); // Return focus to the toggle button
    };

    const toggleMenu = () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu() : openMenu();
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking navigation drawer items
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          closeMenu();
        }
      });
    });

    // Handle ESC key to close drawer
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });

    // Keyboard focus trap inside mobile drawer
    mainNav.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        if (!isOpen) return;

        if (e.shiftKey) { // Tab Backward (Shift + Tab)
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else { // Tab Forward
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
    });

    // Close menu drawer if browser window resizes past mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. INTERACTIVE PROJECTS FILTER & ACCESSIBLE LIVE REGION
  // --------------------------------------------------------------------------
  const filterBar = document.querySelector('.filter-bar');
  const projectsGrid = document.getElementById('projects-grid');
  
  if (filterBar && projectsGrid) {
    const filterButtons = filterBar.querySelectorAll('.filter-btn');
    const projectCards = projectsGrid.querySelectorAll('.project-card');

    // Create an accessible screen-reader live region inside the page if not present
    let liveRegion = document.getElementById('filter-live-region');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'filter-live-region';
      liveRegion.className = 'sr-only';
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      document.body.appendChild(liveRegion);
    }

    filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const category = btn.getAttribute('data-filter');

        // Toggle button states
        filterButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');

        let visibleCount = 0;

        projectCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          if (category === 'all' || cardCategory === category) {
            card.style.display = '';
            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });

        // Announce filter results to Screen Readers
        const categoryLabel = btn.textContent.trim();
        liveRegion.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'} under the ${categoryLabel} category.`;
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. CONTACT FORM ACCESSIBLE VALIDATION
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    const firstNameInp = document.getElementById('first-name');
    const emailInp = document.getElementById('email');
    const messageInp = document.getElementById('message');

    const showFieldError = (inputEl, errorElId) => {
      const errorEl = document.getElementById(errorElId);
      if (errorEl) {
        errorEl.classList.add('visible');
      }
      inputEl.setAttribute('aria-invalid', 'true');
    };

    const clearFieldError = (inputEl, errorElId) => {
      const errorEl = document.getElementById(errorElId);
      if (errorEl) {
        errorEl.classList.remove('visible');
      }
      inputEl.setAttribute('aria-invalid', 'false');
    };

    // Real-time validation on blur
    if (firstNameInp) {
      firstNameInp.addEventListener('blur', () => {
        firstNameInp.value.trim() 
          ? clearFieldError(firstNameInp, 'first-name-error') 
          : showFieldError(firstNameInp, 'first-name-error');
      });
    }

    if (emailInp) {
      emailInp.addEventListener('blur', () => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        emailPattern.test(emailInp.value.trim())
          ? clearFieldError(emailInp, 'email-error')
          : showFieldError(emailInp, 'email-error');
      });
    }

    if (messageInp) {
      messageInp.addEventListener('blur', () => {
        messageInp.value.trim()
          ? clearFieldError(messageInp, 'message-error')
          : showFieldError(messageInp, 'message-error');
      });
    }

    // Submit validation
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      let firstInvalidElement = null;

      // Validate First Name
      if (!firstNameInp.value.trim()) {
        showFieldError(firstNameInp, 'first-name-error');
        isFormValid = false;
        if (!firstInvalidElement) firstInvalidElement = firstNameInp;
      } else {
        clearFieldError(firstNameInp, 'first-name-error');
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInp.value.trim())) {
        showFieldError(emailInp, 'email-error');
        isFormValid = false;
        if (!firstInvalidElement) firstInvalidElement = emailInp;
      } else {
        clearFieldError(emailInp, 'email-error');
      }

      // Validate Message
      if (!messageInp.value.trim()) {
        showFieldError(messageInp, 'message-error');
        isFormValid = false;
        if (!firstInvalidElement) firstInvalidElement = messageInp;
      } else {
        clearFieldError(messageInp, 'message-error');
      }

      if (!isFormValid) {
        // Update alert block at top of form for global validation warning
        formStatus.className = 'error-msg';
        formStatus.innerHTML = '<span aria-hidden="true">⚠️</span> Please correct the errors in the highlighted fields below before submitting.';
        formStatus.style.display = 'block';

        // Accessibility focus management: shift focus to first invalid control
        if (firstInvalidElement) {
          firstInvalidElement.focus();
        }
        return;
      }

      // Form is valid: simulate submission
      const submitBtn = contactForm.querySelector('.btn-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Message...';
      }

      // Mimic server latency
      setTimeout(() => {
        formStatus.className = 'success';
        formStatus.innerHTML = '<span aria-hidden="true">✓</span> Thank you! Your message has been sent successfully. I will get back to you shortly.';
        formStatus.style.display = 'block';
        
        contactForm.reset();
        
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }

        // Focus the status region to announce success immediately to assistive techs
        formStatus.setAttribute('tabindex', '-1');
        formStatus.focus();
      }, 1500);
    });
  }
});
