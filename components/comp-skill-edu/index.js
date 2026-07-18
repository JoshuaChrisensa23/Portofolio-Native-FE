class CompSkillEdu extends HTMLElement {
  constructor() {
    super();
    this.skills = [
      { name: "React / Next.js", category: "Frontend" },
      { name: "React Native", category: "Frontend" },
      { name: "Vue.js", category: "Frontend" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "Anime.js", category: "Styling" },
      { name: "Node.js", category: "Backend" },
      { name: "Express.js", category: "Backend" },
      { name: "PostgreSQL", category: "Backend" },
      { name: "MySQL", category: "Backend" },
      { name: "Git & Version Control", category: "DevOps" },
      { name: "Static Deploy", category: "DevOps" },
    ];

    this.education = [
      {
        degree: "Bachelor of Technology Information",
        school: "Institute Business and Information Kesatuan",
        period: "2023 - Now",
      },
      {
        degree: "Student of DKV Major",
        school: "SMK Grafika Mardi Yuana Bogor",
        period: "2020 - 2023",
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
        new URL("./comp-skill-edu.html", import.meta.url),
      );
      this.innerHTML = await response.text();
    } catch (err) {
      console.error("Failed to load skills-edu template", err);
      this.innerHTML = `<div class="text-red-500">Error loading skills template</div>`;
      return;
    }

    const skillsContainer = this.querySelector("#skills-container");
    const eduContainer = this.querySelector("#education-container");

    if (skillsContainer) {
      const categories = [...new Set(this.skills.map((s) => s.category))];
      let skillsHTML = "";

      categories.forEach((category) => {
        skillsHTML += `
          <div class="space-y-4">
            <h3 class="text-xs font-bold text-brand-primary dark:text-brand-pastel uppercase tracking-widest border-l-2 border-brand-primary pl-3">${category}</h3>
            <div class="space-y-3">
              ${this.skills
                .filter((s) => s.category === category)
                .map(
                  (skill) => `
                <div class="skill-item bg-[#f8f9fe]/50 dark:bg-brand-deep/20 border border-brand-pastel/30 dark:border-brand-pastel/10 rounded-xl p-4 space-y-2">
                  <div class="flex items-center justify-between text-xs font-bold text-brand-deep dark:text-brand-light">
                    <span>${skill.name}</span>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        `;
      });
      skillsContainer.innerHTML = skillsHTML;
    }

    if (eduContainer) {
      eduContainer.innerHTML = this.education
        .map(
          (edu) => `
        <div class="edu-card relative bg-[#f8f9fe]/50 dark:bg-brand-deep/20 border border-brand-pastel/30 dark:border-brand-pastel/10 rounded-2xl p-6 space-y-3 shadow-lg">
          <div class="absolute top-6 right-6 px-2.5 py-1 text-[9px] font-bold text-brand-primary dark:text-brand-pastel bg-brand-primary/10 dark:bg-brand-deep/40 border border-brand-primary/20 dark:border-brand-pastel/20 rounded-md">
            ${edu.period}
          </div>
          <h4 class="text-sm font-bold text-brand-deep dark:text-brand-light pr-20">${edu.degree}</h4>
          <p class="text-xs text-brand-primary dark:text-brand-pastel font-semibold">${edu.school}</p>
        </div>
      `,
        )
        .join("");
    }
  }

  animateContent() {
    // Fade in layout columns
    anime({
      targets: ".lg\\:col-span-7, .lg\\:col-span-5",
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(150),
      duration: 800,
      easing: "easeOutExpo",
    });

    // Animate skill percentage counters
    const percentEls = this.querySelectorAll(".skill-percent");
    percentEls.forEach((el) => {
      const target = parseInt(el.getAttribute("data-target"), 10);
      const obj = { value: 0 };
      anime({
        targets: obj,
        value: target,
        round: 1,
        easing: "easeOutExpo",
        duration: 1200,
        delay: 400,
        update: () => {
          el.innerHTML = `${obj.value}%`;
        },
      });
    });

    // Staggered entry for education cards
    anime({
      targets: ".edu-card",
      opacity: [0, 1],
      translateX: [30, 0],
      delay: anime.stagger(150, { start: 500 }),
      duration: 800,
      easing: "easeOutBack",
    });
  }
}

customElements.define("comp-skill-edu", CompSkillEdu);
