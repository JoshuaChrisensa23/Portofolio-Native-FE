class CompLoadingScreen extends HTMLElement {
  constructor() {
    super();
  }

  async connectedCallback() {
    // Lock body scroll immediately during loading
    document.body.style.overflow = 'hidden';
    await this.render();
    this.startLoadingProgress();
  }

  async render() {
    try {
      const response = await fetch(new URL('./comp-loading-screen.html', import.meta.url));
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load loading screen template", err);
      // Fallback in case template fails to load
      this.innerHTML = `
        <div id="loading-screen" class="fixed inset-0 z-[9999] flex items-center justify-center bg-[#07081c] text-white">
          Loading...
        </div>
      `;
    }
  }

  startLoadingProgress() {
    const percentEl = this.querySelector('#loading-percent');
    const progressBar = this.querySelector('#loading-progress-bar');
    const container = this.querySelector('#loading-screen');
    const ring = this.querySelector('#spinner-ring');

    if (!percentEl || !progressBar) {
      // Fallback cleanup if elements are missing
      setTimeout(() => {
        document.body.style.overflow = '';
        this.remove();
      }, 5500);
      return;
    }

    const progressObj = { value: 0 };

    // Animate spinner ring rotation speed or scale slightly
    if (ring) {
      anime({
        targets: ring,
        rotate: '360deg',
        loop: true,
        duration: 1000,
        easing: 'linear'
      });
    }

    // Animate Title and Subtitle entrance
    anime({
      targets: '#loading-title, #loading-subtitle',
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(150),
      duration: 800,
      easing: 'easeOutQuad'
    });

    // Main progress bar loading animation (5.5 seconds)
    anime({
      targets: progressObj,
      value: 100,
      round: 1,
      duration: 5500,
      easing: 'easeInOutQuad',
      update: () => {
        percentEl.textContent = `${progressObj.value}%`;
        progressBar.style.width = `${progressObj.value}%`;
      },
      complete: () => {
        // Exit Animation
        anime({
          targets: container,
          opacity: [1, 0],
          translateY: [0, '-100%'],
          duration: 1000,
          easing: 'easeInOutExpo',
          complete: () => {
            // Unlock scrolling and destroy element
            document.body.style.overflow = '';
            this.remove();
          }
        });
      }
    });
  }
}

customElements.define('comp-loading-screen', CompLoadingScreen);
