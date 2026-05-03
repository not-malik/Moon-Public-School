const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-navigation');
const submenuParents = document.querySelectorAll('.main-navigation .has-submenu > a');
const scrollTopButton = document.querySelector('.scroll-top');
const desktopMenuLinks = document.querySelectorAll('.main-navigation .menu > li > a');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

submenuParents.forEach((link) => {
  link.addEventListener('click', (event) => {
    const parent = link.parentElement;
    const isMobile = window.matchMedia('(max-width: 980px)').matches;
    const hasOpenSubmenu = parent && parent.classList.contains('submenu-open');

    if (!parent || !parent.classList.contains('has-submenu') || !isMobile) {
      return;
    }

    if (!hasOpenSubmenu) {
      event.preventDefault();
      parent.parentElement?.querySelectorAll(':scope > .has-submenu.submenu-open').forEach((sibling) => {
        if (sibling !== parent) {
          sibling.classList.remove('submenu-open');
        }
      });
      parent.classList.add('submenu-open');
      return;
    }

    const href = link.getAttribute('href') || '';
    if (href === '#' || href.trim() === '') {
      event.preventDefault();
      parent.classList.remove('submenu-open');
    }
  });
});

if (desktopMenuLinks.length) {
  const path = window.location.pathname.split('/').pop() || 'home.html';
  desktopMenuLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const page = href.split('#')[0];
    if (!page) {
      return;
    }
    if (page === path || (path === '' && page === 'home.html')) {
      link.classList.add('active-link');
    }
  });
}

const slider = document.querySelector('[data-slider]');

if (slider) {
  const slides = Array.from(slider.querySelectorAll('.slide'));
  const dotsContainer = slider.querySelector('[data-dots]');
  const prevBtn = slider.querySelector('[data-prev]');
  const nextBtn = slider.querySelector('[data-next]');
  let activeIndex = 0;
  let autoPlayTimer = null;

  const goToSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === activeIndex);
    });

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('button');
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === activeIndex);
      });
    }
  };

  const buildDots = () => {
    if (!dotsContainer) {
      return;
    }

    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(index);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  };

  const startAutoplay = () => {
    window.clearInterval(autoPlayTimer);
    autoPlayTimer = window.setInterval(() => {
      goToSlide(activeIndex + 1);
    }, 6000);
  };

  const restartAutoplay = () => {
    window.clearInterval(autoPlayTimer);
    startAutoplay();
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(activeIndex - 1);
      restartAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(activeIndex + 1);
      restartAutoplay();
    });
  }

  slider.addEventListener('mouseenter', () => {
    window.clearInterval(autoPlayTimer);
  });

  slider.addEventListener('mouseleave', () => {
    startAutoplay();
  });

  buildDots();
  goToSlide(0);
  startAutoplay();
}

if (scrollTopButton) {
  const toggleScrollButton = () => {
    const shouldShow = window.scrollY > 400;
    scrollTopButton.classList.toggle('show', shouldShow);
  };

  toggleScrollButton();
  window.addEventListener('scroll', toggleScrollButton);

  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
