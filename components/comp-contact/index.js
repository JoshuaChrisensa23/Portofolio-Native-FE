class CompContact extends HTMLElement {
  constructor() {
    super();
  }

  async connectedCallback() {
    await this.render();
    this.setupForm();
    this.animateContent();
  }

  async render() {
    this.className = "block max-w-7xl mx-auto px-6 py-6";
    try {
      const response = await fetch(new URL('./comp-contact.html', import.meta.url));
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load contact template", err);
      this.innerHTML = `<div class="text-red-500">Error loading contact template</div>`;
    }
  }

  setupForm() {
    const form = this.querySelector('#contact-form');
    const container = this.querySelector('#contact-container');
    const successState = this.querySelector('#success-state');
    const resetBtn = this.querySelector('#reset-btn');
    const submitBtn = this.querySelector('#submit-btn');
    const btnText = this.querySelector('.btn-text');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulate API submit animation
      btnText.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        // Hide form contents, reveal success state
        successState.classList.remove('hidden');
        
        // Animate success screen using anime.js
        anime({
          targets: successState,
          opacity: [0, 1],
          duration: 400,
          easing: 'easeOutQuad'
        });

        anime({
          targets: '.success-icon',
          scale: [0.5, 1],
          opacity: [0, 1],
          duration: 600,
          easing: 'easeOutBack',
          delay: 100
        });

        anime({
          targets: '#success-state h3, #success-state p, #reset-btn',
          translateY: [20, 0],
          opacity: [0, 1],
          delay: anime.stagger(100, { start: 200 }),
          duration: 500,
          easing: 'easeOutQuad'
        });

        // Reset submit button state
        btnText.textContent = "Send Message";
        submitBtn.disabled = false;
        form.reset();
      }, 1000);
    });

    resetBtn.addEventListener('click', () => {
      // Transition back
      anime({
        targets: successState,
        opacity: [1, 0],
        duration: 350,
        easing: 'easeOutQuad',
        complete: () => {
          successState.classList.add('hidden');
        }
      });
    });
  }

  animateContent() {
    anime({
      targets: '#contact-info-container, #contact-container',
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(150),
      duration: 800,
      easing: 'easeOutExpo'
    });

    anime({
      targets: '.contact-card',
      opacity: [0, 1],
      translateX: [-20, 0],
      delay: anime.stagger(100, { start: 300 }),
      duration: 600,
      easing: 'easeOutQuad'
    });

    anime({
      targets: '.form-group',
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(100, { start: 300 }),
      duration: 600,
      easing: 'easeOutQuad'
    });
  }
}

customElements.define('comp-contact', CompContact);
