class MicroNavbar extends HTMLElement {
  constructor() {
    super();
  }

  async connectedCallback() {
    await this.render();
    this.setupActiveState();
    this.setupAnimations();
    
    // Listen to hash changes to update active state
    this._hashHandler = () => this.updateActiveLink();
    window.addEventListener('hashchange', this._hashHandler);

    // Watch for size/layout changes (e.g., Tailwind loading, window resizing)
    const linksContainer = this.querySelector('.nav-link')?.parentElement;
    if (linksContainer) {
      this._resizeObserver = new ResizeObserver(() => {
        this.updateActiveLink(true); // update position instantly on resize
      });
      this._resizeObserver.observe(linksContainer);
    }

    // Recalculate once Google Fonts are fully loaded and rendered
    if (document.fonts) {
      document.fonts.ready.then(() => {
        this.updateActiveLink(true);
      });
    }

    // Set up scroll tracking observer after layout rendering is complete
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      this.setupScrollObserver();
    } else {
      this._domReadyHandler = () => this.setupScrollObserver();
      window.addEventListener('DOMContentLoaded', this._domReadyHandler);
    }
  }

  disconnectedCallback() {
    if (this._hashHandler) {
      window.removeEventListener('hashchange', this._hashHandler);
    }
    if (this._domReadyHandler) {
      window.removeEventListener('DOMContentLoaded', this._domReadyHandler);
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
    }
    if (this._observer) {
      this._observer.disconnect();
    }
  }

  async render() {
    this.className = "block sticky top-0 z-50 w-full px-6 py-4";
    try {
      const response = await fetch(new URL('./micro-navbar.html', import.meta.url));
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load navbar template", err);
      this.innerHTML = `<nav class="text-red-500">Error loading navbar template</nav>`;
      return;
    }

    // Hook up theme toggle
    const themeToggleBtn = this.querySelector('#theme-toggle');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      });
    }

    // Hook up mobile menu toggle
    const btn = this.querySelector('#mobile-menu-btn');
    const menu = this.querySelector('#mobile-menu');
    if (btn && menu) {
      btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        if (!menu.classList.contains('hidden')) {
          anime({
            targets: '#mobile-menu a',
            opacity: [0, 1],
            translateY: [-10, 0],
            delay: anime.stagger(50),
            duration: 300,
            easing: 'easeOutQuad'
          });
        }
      });
    }

    // Close mobile menu on clicking any link
    const mobileLinks = this.querySelectorAll('#mobile-menu a');
    if (mobileLinks && menu) {
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
          menu.classList.add('hidden');
        });
      });
    }
  }

  setupActiveState() {
    this.updateActiveLink();
  }

  setupScrollObserver() {
    const sections = ['about', 'skills', 'experience', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section is in the middle-top area of screen
      threshold: 0
    };

    this._observer = new IntersectionObserver((entries) => {
      // Don't update hash-based links if programmatically scrolling or if user is clicking
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.updateActiveLink(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(sec => this._observer.observe(sec));
  }

  updateActiveLink(activeRoute = null, instant = false) {
    let route = activeRoute;
    if (typeof activeRoute === 'boolean') {
      instant = activeRoute;
      route = null;
    }

    if (!route) {
      const hash = window.location.hash || '#about';
      route = hash.replace('#', '') || 'about';
      // Normalize router subpaths if they exist
      if (route.startsWith('/')) {
        route = route.replace('/', '');
      }
    }
    
    // Desktop updates
    const links = this.querySelectorAll('.nav-link');
    const indicator = this.querySelector('#nav-indicator');
    
    let activeLink = null;
    links.forEach(link => {
      const linkRoute = link.getAttribute('data-route');
      if (linkRoute === route) {
        link.classList.remove('text-brand-primary', 'dark:text-brand-pastel');
        link.classList.add('text-brand-deep', 'dark:text-white');
        activeLink = link;
      } else {
        link.classList.remove('text-brand-deep', 'dark:text-white');
        link.classList.add('text-brand-primary', 'dark:text-brand-pastel');
      }
    });

    if (activeLink && indicator) {
      const parentRect = activeLink.parentElement.getBoundingClientRect();
      const rect = activeLink.getBoundingClientRect();
      
      // Only proceed if elements have dimensions (are laid out in DOM)
      if (parentRect.width > 0 && rect.width > 0) {
        const leftPos = rect.left - parentRect.left;
        const widthVal = rect.width;
        
        indicator.style.opacity = '1';
        
        if (instant) {
          indicator.style.left = `${leftPos}px`;
          indicator.style.width = `${widthVal}px`;
        } else {
          // Remove previous active animations to prevent queue build-up
          anime.remove(indicator);
          
          // Animate active state indicator using anime.js
          anime({
            targets: indicator,
            left: leftPos,
            width: widthVal,
            duration: 300,
            easing: 'easeOutQuart'
          });
        }
      }
    }

    // Mobile updates
    const mobileLinks = this.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      const href = link.getAttribute('href');
      const hrefRoute = href ? href.replace('#', '') : '';
      if (hrefRoute === route) {
        link.classList.add('text-brand-deep', 'dark:text-white', 'bg-brand-light/50', 'dark:bg-brand-deep/30', 'border-l-2', 'border-brand-primary');
        link.classList.remove('text-brand-primary', 'dark:text-brand-pastel');
      } else {
        link.classList.remove('text-brand-deep', 'dark:text-white', 'bg-brand-light/50', 'dark:bg-brand-deep/30', 'border-l-2', 'border-brand-primary');
        link.classList.add('text-brand-primary', 'dark:text-brand-pastel');
      }
    });
  }

  setupAnimations() {
    // Nav slide down on page load
    anime({
      targets: 'nav',
      translateY: [-50, 0],
      opacity: [0, 1],
      duration: 800,
      easing: 'easeOutExpo',
      delay: 100
    });
  }
}

customElements.define('micro-navbar', MicroNavbar);
