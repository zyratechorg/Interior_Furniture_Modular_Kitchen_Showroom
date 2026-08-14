document.addEventListener('DOMContentLoaded', () => {
  // --- INITS & DOM REFERENCES ---
  const html = document.documentElement;
  
  // Theme Toggle Elements
  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  
  // RTL Toggle Elements
  const rtlToggles = document.querySelectorAll('.rtl-toggle-btn');
  
  // Drawer Elements
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  const drawer = document.querySelector('.drawer');
  const backdrop = document.querySelector('.backdrop');
  
  // Testimonial Carousel Elements
  const testimonialTrack = document.querySelector('.testimonial-track');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const dotsContainer = document.querySelector('.carousel-dots');
  
  // Material Visualizer Elements
  const visualizerTabs = document.querySelectorAll('.visualizer-tab');
  const visualizerOptionGroups = document.querySelectorAll('.visualizer-options');
  const visualizerOptions = document.querySelectorAll('.visualizer-option');
  const visualizerImgs = document.querySelectorAll('.visualizer-img');

  // --- 1. THEME CONTROLLER (Step 6) ---
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      html.setAttribute('data-theme', 'dark');
      updateThemeIcons('dark');
    } else {
      html.setAttribute('data-theme', 'light');
      updateThemeIcons('light');
    }
  };

  const updateThemeIcons = (theme) => {
    themeToggles.forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.className = 'ph ph-sun';
        } else {
          icon.className = 'ph ph-moon';
        }
      }
    });
  };

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });

  initTheme();

  // --- 2. RTL CONTROLLER (Step 5) ---
  const initRTL = () => {
    const savedRTL = localStorage.getItem('rtl') === 'true';
    if (savedRTL) {
      html.setAttribute('dir', 'rtl');
      html.classList.add('rtl');
    } else {
      html.setAttribute('dir', 'ltr');
      html.classList.remove('rtl');
    }
  };

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isRTL = html.getAttribute('dir') === 'rtl';
      const newRTL = !isRTL;
      
      if (newRTL) {
        html.setAttribute('dir', 'rtl');
        html.classList.add('rtl');
        localStorage.setItem('rtl', 'true');
      } else {
        html.setAttribute('dir', 'ltr');
        html.classList.remove('rtl');
        localStorage.setItem('rtl', 'false');
      }
      
      // If we are currently showing a slide-show, reset positioning
      if (testimonialTrack) {
        currentSlideIdx = 0;
        updateCarousel();
      }
    });
  });

  initRTL();

  // --- 3. DRAWER CONTROLLER (Step 4) ---
  const openDrawer = () => {
    if (drawer && backdrop) {
      drawer.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent main scroll
    }
  };

  const closeDrawer = () => {
    if (drawer && backdrop) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openDrawer);
  }
  
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }
  
  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }

  // --- 4. TESTIMONIAL CAROUSEL SLIDER ---
  let currentSlideIdx = 0;
  
  const initCarousel = () => {
    if (!testimonialTrack || testimonialSlides.length === 0) return;
    
    // Create Dots dynamically
    testimonialSlides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        currentSlideIdx = idx;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    });

    updateCarousel();
  };

  const updateCarousel = () => {
    if (!testimonialTrack) return;
    
    // Remove active styles from all
    testimonialSlides.forEach((slide, idx) => {
      slide.classList.remove('active');
      slide.style.display = 'none';
    });

    // Make target slide block active
    const activeSlide = testimonialSlides[currentSlideIdx];
    if (activeSlide) {
      activeSlide.classList.add('active');
      activeSlide.style.display = 'flex';
    }

    // Update dot states
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, idx) => {
      if (idx === currentSlideIdx) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentSlideIdx > 0) {
        currentSlideIdx--;
      } else {
        currentSlideIdx = testimonialSlides.length - 1;
      }
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentSlideIdx < testimonialSlides.length - 1) {
        currentSlideIdx++;
      } else {
        currentSlideIdx = 0;
      }
      updateCarousel();
    });
  }

  initCarousel();

  // --- 5. INTERACTIVE MATERIAL VISUALIZER (Home 2) ---
  if (visualizerTabs.length > 0) {
    visualizerTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.category;
        
        visualizerTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        visualizerOptionGroups.forEach(group => {
          if (group.id === `${category}-options`) {
            group.classList.add('active');
          } else {
            group.classList.remove('active');
          }
        });
      });
    });

    visualizerOptions.forEach(option => {
      option.addEventListener('click', () => {
        const targetImageId = option.dataset.img;
        const parentGroup = option.closest('.visualizer-options');
        
        // Remove active from sibling options
        parentGroup.querySelectorAll('.visualizer-option').forEach(opt => {
          opt.classList.remove('active');
        });
        option.classList.add('active');
        
        // Swap Image
        visualizerImgs.forEach(img => {
          if (img.id === targetImageId) {
            img.classList.add('active');
          } else {
            img.classList.remove('active');
          }
        });
      });
    });
  }

  // --- 6. SCROLL REVEAL ANIMATION (Step 11) ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger initial check

  // Add animated class to hero after load
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    setTimeout(() => {
      heroEl.classList.add('hero-animated');
    }, 100);
  }

  // --- 7. FORM VALIDATION (Step 12) ---
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const showInputSuccess = (input) => {
    input.classList.remove('error');
    input.classList.add('success');
  };

  const showInputError = (input) => {
    input.classList.remove('success');
    input.classList.add('error');
  };

  const validateField = (input) => {
    const val = input.value.trim();
    const type = input.type;
    const required = input.hasAttribute('required');

    if (required && val === '') {
      showInputError(input);
      return false;
    }

    if (type === 'email' && val !== '') {
      if (!emailRegex.test(val)) {
        showInputError(input);
        return false;
      }
    }

    if (input.id === 'password' || input.id === 'confirm-password') {
      if (val.length < 8) {
        showInputError(input);
        return false;
      }
      
      const confirmPwd = document.getElementById('confirm-password');
      const pwd = document.getElementById('password');
      if (confirmPwd && pwd && confirmPwd.value.trim() !== pwd.value.trim()) {
        showInputError(confirmPwd);
        return false;
      } else if (confirmPwd && pwd) {
        showInputSuccess(pwd);
        showInputSuccess(confirmPwd);
        return true;
      }
    }

    if (type === 'checkbox' && required) {
      if (!input.checked) {
        showInputError(input);
        return false;
      }
    }

    showInputSuccess(input);
    return true;
  };

  // Attach dynamic listener check on blur
  const allForms = document.querySelectorAll('form');
  allForms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error') || input.classList.contains('success')) {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isFormValid = true;
      
      inputs.forEach(input => {
        const fieldValid = validateField(input);
        if (!fieldValid) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        // Trigger Toast notifications on submission instead of reloading
        triggerToastNotification();
        form.reset();
        inputs.forEach(input => {
          input.classList.remove('success');
          input.classList.remove('error');
        });
      }
    });
  });

  // Refined Toast System
  const triggerToastNotification = () => {
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    
    // Check RTL direction
    const isRtl = html.getAttribute('dir') === 'rtl';
    const msgText = isRtl 
      ? 'تم إرسال طلبك بنجاح! سنتواصل معك قريبًا.' 
      : 'Your request was successfully submitted! We will contact you shortly.';
      
    toast.innerHTML = `<i class="ph ph-circle-wavy-check" style="font-size: 1.5rem; color: var(--color-success);"></i> <span>${msgText}</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('show');
    }, 100);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4000);
  };
});
