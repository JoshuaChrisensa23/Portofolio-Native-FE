class CompAbout extends HTMLElement {
  constructor() {
    super();
  }

  async connectedCallback() {
    await this.render();
    this.animateContent();
  }

  async render() {
    this.className = "block max-w-7xl mx-auto px-6 py-6";
    try {
      const response = await fetch(new URL('./comp-about.html', import.meta.url));
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load about template", err);
      this.innerHTML = `<div class="text-red-500">Error loading about template</div>`;
    }
  }

  animateContent() {
    // Fade in blocks
    anime({
      targets: '.lg\\:col-span-8, .lg\\:col-span-4',
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(150),
      duration: 800,
      easing: 'easeOutExpo'
    });

    // Stagger stats cards entry
    anime({
      targets: '.stat-card',
      opacity: [0, 1],
      scale: [0.9, 1],
      delay: anime.stagger(100, { start: 400 }),
      duration: 600,
      easing: 'easeOutBack'
    });

    // Animate stats counter numbers
    const counters = this.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const obj = { value: 0 };
      anime({
        targets: obj,
        value: target,
        round: 1,
        easing: 'easeOutExpo',
        duration: 1500,
        delay: 600,
        update: () => {
          counter.innerHTML = obj.value;
        }
      });
    });
  }
}

customElements.define('comp-about', CompAbout);
