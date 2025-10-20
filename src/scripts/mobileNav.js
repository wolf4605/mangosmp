/**
 * Mobile Navigation Handler
 * Handles the mobile menu toggle functionality
 */

export function initMobileNav() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const body = document.body;

  const openMenu = () => {
    navMenu?.classList.add('active');
    navToggle?.classList.add('active');
    body.classList.add('menu-open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    navMenu?.classList.remove('active');
    navToggle?.classList.remove('active');
    body.classList.remove('menu-open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  };

  // Toggle mobile menu
  navToggle?.addEventListener('click', () => {
    const willOpen = !navMenu?.classList.contains('active');
    if (willOpen) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu?.contains(e.target) && 
        !navToggle?.contains(e.target) && 
        navMenu?.classList.contains('active')) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
      closeMenu();
    }
  });

  // Close on resize/orientation change to reset state
  let resizeTimeout;
  const handleResize = () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      // If switching between mobile/desktop, ensure body scroll is restored
      if (window.innerWidth > 992) {
        closeMenu();
      }
    }, 100);
  };
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', handleResize);
}