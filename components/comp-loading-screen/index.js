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
    const wifiDot = this.querySelector('#wifi-dot');
    const wifiInner = this.querySelector('#wifi-wave-inner');
    const wifiMiddle = this.querySelector('#wifi-wave-middle');
    const wifiOuter = this.querySelector('#wifi-wave-outer');
    const subtitleEl = this.querySelector('#loading-subtitle');
    const statusTextEl = this.querySelector('#loading-status-text');

    if (!percentEl || !progressBar) {
      // Fallback cleanup if elements are missing
      setTimeout(() => {
        document.body.style.overflow = '';
        this.remove();
      }, 5500);
      return;
    }

    const progressObj = { value: 0 };

    // Animate WiFi icon waves radiating outward
    let wifiTimeline;
    if (wifiDot && wifiInner && wifiMiddle && wifiOuter) {
      wifiTimeline = anime.timeline({
        loop: true,
        easing: 'linear'
      });

      wifiTimeline
        .add({
          targets: wifiDot,
          opacity: [0.3, 1],
          duration: 250
        })
        .add({
          targets: wifiInner,
          opacity: [0.3, 1],
          duration: 250
        }, '-=100')
        .add({
          targets: wifiMiddle,
          opacity: [0.3, 1],
          duration: 250
        }, '-=100')
        .add({
          targets: wifiOuter,
          opacity: [0.3, 1],
          duration: 250
        }, '-=100')
        .add({
          targets: [wifiDot, wifiInner, wifiMiddle, wifiOuter],
          opacity: 0.3,
          duration: 400,
          delay: 200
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
        const val = progressObj.value;
        percentEl.textContent = `${val}%`;
        progressBar.style.width = `${val}%`;

        // Update statuses dynamically
        if (subtitleEl) {
          if (val < 25) {
            subtitleEl.textContent = "Searching connection...";
          } else if (val < 50) {
            subtitleEl.textContent = "Connecting to 'Joshua-Net-5G'...";
          } else if (val < 75) {
            subtitleEl.textContent = "Verifying security keys...";
          } else if (val < 100) {
            subtitleEl.textContent = "Obtaining IP address...";
          } else {
            subtitleEl.textContent = "Connected!";
          }
        }

        if (statusTextEl) {
          if (val < 100) {
            statusTextEl.textContent = "CONNECTING";
          } else {
            statusTextEl.textContent = "ONLINE";
            statusTextEl.classList.remove('text-brand-pastel');
            statusTextEl.classList.add('text-green-400');
          }
        }
      },
      complete: () => {
        // Stop the scanning loop
        if (wifiTimeline) {
          wifiTimeline.pause();
        }

        // Set all wifi parts to fully active and change color
        if (wifiDot) {
          wifiDot.classList.remove('text-brand-primary');
          wifiDot.classList.add('text-green-400');
        }
        [wifiInner, wifiMiddle, wifiOuter].forEach(el => {
          if (el) {
            el.classList.remove('text-brand-pastel');
            el.classList.add('text-green-400');
          }
        });

        anime({
          targets: [wifiDot, wifiInner, wifiMiddle, wifiOuter],
          opacity: 1,
          duration: 300,
          easing: 'easeOutQuad',
          complete: () => {
            // Exit Animation
            setTimeout(() => {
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
            }, 600);
          }
        });
      }
    });
  }
}

customElements.define('comp-loading-screen', CompLoadingScreen);
