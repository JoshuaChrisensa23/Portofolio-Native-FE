class CompJobExp extends HTMLElement {
  constructor() {
    super();
    this.jobs = [
      {
        role: "Front-End & Degisn UI/UX Intern",
        company: "IT Support IBI Kesatuan Bogor",
        period: "2025 - Now",
        description:
          "Developing web-apps and maintaining the website of IBI Kesatuan Bogor",
        bullets: [
          "Developed 1 website for profile company of a unit in IBI Kesatuan Bogor",
          "Update, and create a some few sesign pages for the web-apps of IBI Kesatuan Bogor in Figma",
          "Maintain 3 website and update some features and pages",
        ],
      },
      {
        role: "Assistant Lecture of Technology Information Department",
        company: "IBI Kesatuan Bogor",
        period: "2024 - Now",
        description:
          "Assisted in maintaining and updating legacy codebases to modern JS standards.",
        bullets: [
          "Assisted in teaching Computer Networking for Information System Department",
          "Assisted in teaching Computer Organization and Architecture for Information System Department",
          "Assisted in teaching Mobile Programming for Information System Department",
          "Assisted in teaching Algorithm and Data Structure for Information System Department",
          "Assisted in teaching Introduction to Informatics for Information System Department",
        ],
      },
    ];
  }

  async connectedCallback() {
    await this.render();
    this.animateContent();
  }

  async render() {
    this.className = "block max-w-7xl mx-auto px-6 py-6";
    try {
      const response = await fetch(
        new URL("./comp-job-exp.html", import.meta.url),
      );
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load timeline template", err);
      this.innerHTML = `<div class="text-red-500">Error loading timeline template</div>`;
      return;
    }

    const itemsContainer = this.querySelector("#timeline-items");
    if (itemsContainer) {
      itemsContainer.innerHTML = this.jobs
        .map(
          (job, idx) => `
        <div class="timeline-item relative pl-8 pb-12 last:pb-0 group">
          <!-- Vertical timeline dot -->
          <div class="timeline-dot absolute left-0 top-1.5 h-4 w-4 rounded-full bg-[#f0f2fb] dark:bg-[#07081c] border-2 border-brand-primary group-hover:border-brand-blue group-hover:scale-125 transition-all duration-300 z-10"></div>
          
          <!-- Job Card -->
          <div class="timeline-card bg-[#f8f9fe]/50 dark:bg-brand-deep/20 border border-brand-pastel/30 dark:border-brand-pastel/10 rounded-2xl p-6 space-y-4 shadow-lg hover:border-brand-pastel/50 dark:hover:border-brand-pastel/30 hover:bg-[#f3f4fa] dark:hover:bg-brand-deep/30 transition-all duration-300">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 class="text-sm font-bold text-brand-deep dark:text-brand-light group-hover:text-brand-primary dark:group-hover:text-brand-blue transition-colors duration-300">${job.role}</h4>
                <p class="text-xs text-brand-primary dark:text-brand-pastel font-semibold mt-0.5">${job.company}</p>
              </div>
              <div class="px-2.5 py-1 text-[9px] font-bold text-brand-primary dark:text-brand-pastel bg-brand-primary/10 dark:bg-brand-deep/40 border border-brand-primary/20 dark:border-brand-pastel/20 rounded-md self-start sm:self-center">
                ${job.period}
              </div>
            </div>
            
            <p class="text-xs text-brand-deep/80 dark:text-brand-light/90 leading-relaxed">${job.description}</p>
            
            <ul class="space-y-1.5 pt-2 border-t border-brand-pastel/30 dark:border-brand-pastel/10">
              ${job.bullets
                .map(
                  (bullet) => `
                <li class="flex items-start gap-2 text-xs text-brand-primary dark:text-brand-pastel">
                  <span class="text-brand-primary dark:text-brand-blue mt-1 select-none">•</span>
                  <span>${bullet}</span>
                </li>
              `,
                )
                .join("")}
            </ul>
          </div>
        </div>
      `,
        )
        .join("");
    }
  }

  animateContent() {
    // Animate the central vertical line growing
    const line = this.querySelector("#timeline-line");
    anime({
      targets: line,
      scaleY: [0, 1],
      duration: 1000,
      easing: "easeOutExpo",
    });

    // Stagger timeline cards slide-in
    anime({
      targets: ".timeline-card",
      opacity: [0, 1],
      translateX: [-30, 0],
      delay: anime.stagger(200, { start: 300 }),
      duration: 800,
      easing: "easeOutExpo",
    });

    // Stagger timeline dots scale-up
    anime({
      targets: ".timeline-dot",
      opacity: [0, 1],
      scale: [0, 1],
      delay: anime.stagger(200, { start: 200 }),
      duration: 600,
      easing: "easeOutBack",
    });
  }
}

customElements.define("comp-job-exp", CompJobExp);
