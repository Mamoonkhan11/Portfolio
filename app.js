/**
 * ============================================================================
 * Portfolio Interactive Controller
 * Hydrates UI from window.PORTFOLIO_DATA and drives filters, modal, scroll-spy,
 * clipboard copy, and form interactions with zero external JS dependencies.
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA is missing. Ensure portfolio-data.js loads before app.js.");
    return;
  }

  const ICONS = {
    layers: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
    zap: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>`,
    cpu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`
  };

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = el("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  async function copyEmailToClipboard() {
    const email = data.profile.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "absolute";
        tmp.style.left = "-9999px";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  /* ------------------------------------------------------------------------
     Hydrate Sections from PORTFOLIO_DATA
     ------------------------------------------------------------------------ */

  function hydrateProfile() {
    const p = data.profile;
    document.title = `${p.fullName} — ${p.role}`;

    el("brand-mark").textContent = p.brandMark;
    el("brand-name").textContent = p.fullName;
    el("hero-location").textContent = p.location;
    el("hero-work-auth").textContent = p.workAuth;
    el("hero-core-focus").textContent = p.coreFocus;
    el("hero-availability").textContent = p.availability;
    el("hero-role").textContent = p.role;
    el("hero-name").textContent = p.fullName;
    el("hero-tagline").textContent = p.tagline;
    el("hero-email-text").textContent = p.email;
    el("hero-stack-pills").innerHTML = data.skills.tags
      .slice(0, 8)
      .map((tag) => `<span class="stack-pill">${escapeHtml(tag)}</span>`)
      .join("");

    el("about-img").src = p.images.about;
    el("experience-img").src = p.images.experience;
    el("education-img").src = p.images.education;
    el("contact-img").src = p.images.contact;
    el("quote-bg-layer").style.backgroundImage = `url('${p.images.quoteBg}')`;

    el("hero-github").href = p.links.github;
    el("hero-linkedin").href = p.links.linkedin;

    el("contact-location").textContent = p.location;
    el("contact-auth").textContent = p.workAuth;
    el("contact-email-label").textContent = p.email;
    el("contact-github").href = p.links.github;
    el("contact-linkedin").href = p.links.linkedin;

    el("footer-mark").textContent = p.brandMark;
    el("footer-name").textContent = p.fullName;
    el("footer-year").textContent = new Date().getFullYear();
  }

  function hydrateStats() {
    const container = el("hero-stats");
    container.innerHTML = data.heroStats
      .map(
        (stat) => `
      <div class="stat-cell">
        <span class="stat-value">${escapeHtml(stat.value)}</span>
        <span class="stat-label">${escapeHtml(stat.label)}</span>
      </div>`
      )
      .join("");
  }

  function hydrateAboutAndSkills() {
    const { about, skills } = data;
    el("about-eyebrow").textContent = about.eyebrow;
    el("about-title").textContent = about.title;
    el("about-subtitle").textContent = about.subtitle;

    el("about-paragraphs").innerHTML = about.paragraphs
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");

    el("about-highlights").innerHTML = about.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    el("skills-title").textContent = skills.title;
    el("skills-subtitle").textContent = skills.subtitle;

    el("skill-bars").innerHTML = skills.bars
      .map(
        (bar) => `
      <div class="skill-bar-item">
        <div class="skill-bar-head">
          <span>${escapeHtml(bar.name)}</span>
          <span>${Number(bar.level)}%</span>
        </div>
        <span class="skill-bar-detail">${escapeHtml(bar.detail)}</span>
        <div class="skill-track" role="progressbar" aria-valuenow="${Number(bar.level)}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(bar.name)}">
          <div class="skill-fill" data-level="${Number(bar.level)}"></div>
        </div>
      </div>`
      )
      .join("");

    el("skill-tags").innerHTML = skills.tags
      .map((tag) => `<span class="stack-pill">${escapeHtml(tag)}</span>`)
      .join("");
  }

  function hydrateCapabilities() {
    el("capabilities-grid").innerHTML = data.capabilities
      .map(
        (cap) => `
      <article class="capability-card" data-theme="${escapeHtml(cap.theme)}">
        <div class="capability-icon">${ICONS[cap.icon] || ICONS.layers}</div>
        <h3>${escapeHtml(cap.title)}</h3>
        <p>${escapeHtml(cap.description)}</p>
      </article>`
      )
      .join("");
  }

  function projectAccentTheme(hex) {
    if (hex === "#E3AE57") return "amber";
    if (hex === "#E9724C") return "terracotta";
    return "obsidian";
  }

  function renderProjects(filter = "All") {
    const grid = el("projects-grid");
    const items =
      filter === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map((project) => {
        const theme = projectAccentTheme(project.accent);
        const metricsHtml = project.metrics
          .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
          .join("");
        const stackHtml = project.stack
          .slice(0, 5)
          .map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`)
          .join("");
        const liveLinkHtml = project.liveUrl
          ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.liveLabel || "Registry")}</a>`
          : "";

        return `
        <article class="project-card">
          <div class="project-visual" data-accent="${theme}">
            <div class="project-top-meta">
              <span>${escapeHtml(project.category)} · ${escapeHtml(project.year)}</span>
              ${project.featured ? '<span class="project-featured-tag">Featured</span>' : ""}
            </div>
            <div class="project-visual-headline">${escapeHtml(project.title)}</div>
            ${project.subtitle ? `<div class="project-visual-sub">${escapeHtml(project.subtitle)}</div>` : ""}
          </div>

          <div class="project-body">
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-metrics">${metricsHtml}</div>
            <div class="stack-pills">${stackHtml}</div>
            <div class="project-actions">
              <button type="button" class="btn-case-study" data-project-id="${escapeHtml(project.id)}">
                <span>Read Architecture</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <div class="project-ext-links">
                ${liveLinkHtml}
                <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.repoLabel || "GitHub")}</a>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function hydrateExperienceAndEducation() {
    el("experience-list").innerHTML = data.experiences
      .map(
        (exp) => `
      <article class="timeline-item">
        <div class="timeline-head">
          <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
          <span class="timeline-period">${escapeHtml(exp.period)}</span>
        </div>
        <p class="timeline-org">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</p>
        <p class="timeline-summary">${escapeHtml(exp.summary)}</p>
        <ul class="timeline-bullets">
          ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");

    el("education-list").innerHTML = data.education
      .map(
        (edu) => `
      <article class="timeline-item">
        <div class="timeline-head">
          <h3 class="timeline-role">${escapeHtml(edu.degree)}</h3>
          <span class="timeline-period">${escapeHtml(edu.period)}</span>
        </div>
        <p class="timeline-org">${escapeHtml(edu.institution)}</p>
        <p class="timeline-summary">${escapeHtml(edu.detail)}</p>
      </article>`
      )
      .join("");

    el("certifications-list").innerHTML = data.certifications
      .map((cert) => `<li>${escapeHtml(cert)}</li>`)
      .join("");

    el("endorsement-quote").textContent = `"${data.endorsement.quote}"`;
    const authorEl = el("endorsement-author");
    authorEl.textContent = data.endorsement.author;
    if (data.endorsement.authorUrl && authorEl.tagName === "A") {
      authorEl.href = data.endorsement.authorUrl;
    }
    el("endorsement-title").textContent = data.endorsement.title;
  }

  /* ------------------------------------------------------------------------
     Interactive Behavior: Filters, Modal, Scroll-Spy, Form
     ------------------------------------------------------------------------ */

  let lastTrigger = null;

  function openCaseStudy(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastTrigger = document.activeElement;
    el("modal-meta").textContent = `${project.category} · ${project.year}`;
    el("modal-title").textContent = project.title;
    el("modal-subtitle").textContent = project.subtitle || "";
    el("modal-metrics").innerHTML = project.metrics
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join("");
    el("modal-problem").textContent = project.caseStudy.problem;
    el("modal-architecture").textContent = project.caseStudy.architecture;
    el("modal-impact").innerHTML = project.caseStudy.impact
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    el("modal-stack").innerHTML = project.stack
      .map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`)
      .join("");
    const modalLive = el("modal-live");
    if (project.liveUrl) {
      modalLive.href = project.liveUrl;
      modalLive.textContent = project.liveLabel || "Live Registry";
      modalLive.hidden = false;
    } else {
      modalLive.hidden = true;
    }
    const modalRepo = el("modal-repo");
    modalRepo.href = project.repoUrl;
    modalRepo.textContent = project.repoLabel || "GitHub";

    const modal = el("case-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    el("modal-close").focus();
  }

  function closeCaseStudy() {
    const modal = el("case-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function setupInteractions() {
    // Filter pills
    el("project-filters").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;
      document
        .querySelectorAll("#project-filters .filter-pill")
        .forEach((pill) => pill.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.filter);
    });

    // Open case study modal via event delegation
    el("projects-grid").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-project-id]");
      if (!btn) return;
      openCaseStudy(btn.dataset.projectId);
    });

    el("modal-close").addEventListener("click", closeCaseStudy);
    el("case-modal").addEventListener("click", (event) => {
      if (event.target === el("case-modal")) {
        closeCaseStudy();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeCaseStudy();
        const drawer = el("mobile-drawer");
        if (!drawer.hidden) {
          drawer.hidden = true;
          el("nav-toggle").setAttribute("aria-expanded", "false");
        }
      }
    });

    // Copy email buttons
    ["nav-copy-email", "hero-copy-email", "contact-copy-email"].forEach((id) => {
      const btn = el(id);
      if (btn) btn.addEventListener("click", copyEmailToClipboard);
    });

    // Mobile drawer
    const navToggle = el("nav-toggle");
    const mobileDrawer = el("mobile-drawer");
    navToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      navToggle.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileDrawer.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        mobileDrawer.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    // Sticky header & scroll-spy
    const header = el("site-header");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sectionIds = navLinks.map((a) => a.getAttribute("href").slice(1));
    const sections = sectionIds.map((id) => el(id)).filter(Boolean);

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      const marker = window.scrollY + 140;
      let activeId = "";
      for (const sec of sections) {
        if (sec.offsetTop <= marker) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Contact form submission with validation & mailto draft fallback
    const form = el("contact-form");
    const status = el("form-status");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = el("contact-name").value.trim();
      const email = el("contact-email").value.trim();
      const topic = el("contact-topic").value;
      const message = el("contact-message").value.trim();

      if (!name || !email || !message || !email.includes("@")) {
        status.textContent = "Please fill in your name, a valid email, and a message.";
        showToast("Please complete all required fields.");
        return;
      }

      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nInquiry: ${topic}\n\n${message}`
      );
      status.textContent = "Opening your email client with the drafted message…";
      showToast("Message drafted! Opening your email client.");
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      form.reset();
    });
  }

  function setupObservers() {
    const reveals = document.querySelectorAll(".reveal");
    const skillFills = document.querySelectorAll(".skill-fill");

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((node) => node.classList.add("is-visible"));
      skillFills.forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((node) => revealObserver.observe(node));

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = `${bar.dataset.level}%`;
            observer.unobserve(bar);
          }
        });
      },
      { threshold: 0.25 }
    );
    skillFills.forEach((bar) => skillObserver.observe(bar));
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  hydrateProfile();
  hydrateStats();
  hydrateAboutAndSkills();
  hydrateCapabilities();
  renderProjects("All");
  hydrateExperienceAndEducation();
  setupInteractions();
  setupObservers();
})();
