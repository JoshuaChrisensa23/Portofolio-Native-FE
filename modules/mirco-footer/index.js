class MicroFooter extends HTMLElement {
  constructor() {
    super();
  }

  async connectedCallback() {
    await this.render();
    this.setupAnimations();
  }

  async render() {
    this.className = "block max-w-7xl mx-auto px-6 py-8 mt-12 border-t border-brand-pastel/30 dark:border-brand-pastel/15";
    try {
      const response = await fetch(new URL('./micro-footer.html', import.meta.url));
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load footer template", err);
      this.innerHTML = `<div class="text-red-500">Error loading footer template</div>`;
    }
  }

  setupAnimations() {
    // Add hover scale animations to social icons using anime.js
    const icons = this.querySelectorAll('.social-icon');
    icons.forEach(icon => {
      icon.addEventListener('mouseenter', () => {
        anime({
          targets: icon,
          scale: 1.1,
          rotate: '5deg',
          duration: 300,
          easing: 'easeOutBack'
        });
      });
      
      icon.addEventListener('mouseleave', () => {
        anime({
          targets: icon,
          scale: 1.0,
          rotate: '0deg',
          duration: 300,
          easing: 'easeOutBack'
        });
      });
    });
  }
}

customElements.define('micro-footer', MicroFooter);
