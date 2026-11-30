import {
  PROFILE,
  ABOUT_ME,
  SKILLS,
  SAI_CONTRIBUTIONS,
  PROJECTS,
  EDUCATION_AND_ACHIEVEMENTS,
} from "./data.js";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderAbout() {
  const container = document.getElementById("about-content");
  if (!container) return;

  const paragraphsHtml = ABOUT_ME.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  const highlightsHtml = ABOUT_ME.highlights
    .map(
      (item) => `
        <div class="highlight-item">
          <span class="highlight-label">${escapeHtml(item.label)}</span>
          <span class="highlight-value">${escapeHtml(item.value)}</span>
        </div>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="about-grid">
      <div class="card about-body">${paragraphsHtml}</div>
      <div class="about-highlights">${highlightsHtml}</div>
    </div>
  `;
}

function renderSkills() {
  const container = document.getElementById("skills-content");
  if (!container) return;

  container.innerHTML = `
    <div class="skills-grid">
      ${SKILLS.map(
        (group) => `
          <article class="card skill-card">
            <h3>${escapeHtml(group.category)}</h3>
            <p class="skill-card-desc">${escapeHtml(group.description)}</p>
            <ul class="tag-list">
              ${group.items
                .map((skill) => `<li class="tag">${escapeHtml(skill)}</li>`)
                .join("")}
            </ul>
          </article>
        `
      ).join("")}
    </div>
  `;
}

function renderPullRequests(filterText = "") {
  const grid = document.getElementById("pr-grid");
  const countEl = document.getElementById("pr-count");
  if (!grid || !countEl) return;

  const query = filterText.trim().toLowerCase();
  const filtered = SAI_CONTRIBUTIONS.pullRequests.filter((pr) => {
    if (!query) return true;
    const haystack = [
      pr.taskId,
      `#${pr.prNumber}`,
      pr.title,
      pr.summary,
      ...pr.files,
      ...pr.concepts,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  countEl.textContent = `Showing ${filtered.length} of ${SAI_CONTRIBUTIONS.pullRequests.length} verified pull requests`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="card" style="grid-column: 1 / -1;">
        <p class="pr-summary">No pull requests match "${escapeHtml(filterText)}".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (pr) => `
        <article class="card pr-card">
          <div class="pr-top">
            <div class="pr-ids">
              <span class="task-badge mono">${escapeHtml(pr.taskId)}</span>
              <span class="pr-number mono">PR #${escapeHtml(pr.prNumber)}</span>
            </div>
            <span class="status-badge">${escapeHtml(pr.status)}</span>
          </div>

          <h3 class="pr-title">${escapeHtml(pr.title)}</h3>
          <p class="pr-summary">${escapeHtml(pr.summary)}</p>

          <div class="pr-files" aria-label="Modified files">
            ${pr.files
              .map((f) => `<code class="file-chip">${escapeHtml(f)}</code>`)
              .join("")}
          </div>

          <ul class="tag-list" aria-label="Technologies and concepts">
            ${pr.concepts
              .map((c) => `<li class="tag tag-neutral">${escapeHtml(c)}</li>`)
              .join("")}
          </ul>

          <div class="pr-footer">
            <span class="pr-date">Submitted: ${escapeHtml(pr.date)}</span>
            <a
              class="btn btn-secondary btn-sm"
              href="${escapeHtml(pr.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              View PR #${escapeHtml(pr.prNumber)} on GitHub &rarr;
            </a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderContributionsSection() {
  const banner = document.getElementById("repo-banner");
  const noteEl = document.getElementById("pr-checklist-note");
  const searchInput = document.getElementById("pr-search");

  if (banner) {
    banner.innerHTML = `
      <div class="repo-meta">
        <div>
          <strong>Upstream:</strong>
          <a href="${escapeHtml(SAI_CONTRIBUTIONS.upstreamRepo.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(SAI_CONTRIBUTIONS.upstreamRepo.name)}
          </a>
        </div>
        <div>
          <strong>Fork:</strong>
          <a href="${escapeHtml(SAI_CONTRIBUTIONS.forkRepo.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(SAI_CONTRIBUTIONS.forkRepo.name)}
          </a>
        </div>
      </div>
      <a
        class="btn btn-primary btn-sm"
        href="${escapeHtml(SAI_CONTRIBUTIONS.upstreamRepo.url)}/pulls?q=is%3Apr+author%3A${escapeHtml(PROFILE.githubUsername)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        All PRs on GitHub &rarr;
      </a>
    `;
  }

  if (noteEl) {
    noteEl.textContent = SAI_CONTRIBUTIONS.checklistNote;
  }

  renderPullRequests("");

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      renderPullRequests(event.target.value);
    });
  }
}

function renderProjects() {
  const container = document.getElementById("projects-content");
  if (!container) return;

  container.innerHTML = `
    <div class="projects-grid">
      ${PROJECTS.map((project) => {
        const githubAction = project.githubUrl
          ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">View on GitHub &rarr;</a>`
          : `<span class="placeholder-box">${escapeHtml(project.githubPlaceholder)}</span>`;

        const liveAction = project.liveUrl
          ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo &rarr;</a>`
          : project.livePlaceholder
          ? `<span class="placeholder-box">${escapeHtml(project.livePlaceholder)}</span>`
          : "";

        return `
          <article class="card project-card">
            <div>
              <span class="project-category">${escapeHtml(project.category)}</span>
              <h3>${escapeHtml(project.name)}</h3>
            </div>
            <p class="project-desc">${escapeHtml(project.description)}</p>
            <ul class="feature-list">
              ${project.features
                .map((feat) => `<li>${escapeHtml(feat)}</li>`)
                .join("")}
            </ul>
            <ul class="tag-list" aria-label="Technologies used">
              ${project.technologies
                .map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`)
                .join("")}
            </ul>
            <div class="project-links">
              ${githubAction}
              ${liveAction}
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderEducationAndAchievements() {
  const container = document.getElementById("education-content");
  if (!container) return;

  const eduCards = EDUCATION_AND_ACHIEVEMENTS.education
    .map(
      (edu) => `
        <article class="card edu-card">
          <h3>Education</h3>
          <div class="edu-meta">
            <strong>${escapeHtml(edu.title)}</strong>
            <span class="placeholder-box">${escapeHtml(edu.institution)}</span>
            <span class="placeholder-box">${escapeHtml(edu.degree)}</span>
            <span class="placeholder-box">${escapeHtml(edu.period)}</span>
          </div>
          <ul class="feature-list">
            ${edu.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");

  const achItems = EDUCATION_AND_ACHIEVEMENTS.achievements
    .map(
      (ach) => `
        <div class="ach-item">
          <h4>${escapeHtml(ach.title)}</h4>
          <p>${escapeHtml(ach.description)}</p>
        </div>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="edu-grid">
      ${eduCards}
      <article class="card ach-card">
        <h3>Achievements &amp; Coursework Milestones</h3>
        <div class="ach-list">${achItems}</div>
      </article>
    </div>
  `;
}

function renderContact() {
  const infoContainer = document.getElementById("contact-info");
  if (infoContainer) {
    const emailHtml = PROFILE.emailIsPlaceholder
      ? `<span class="placeholder-box">${escapeHtml(PROFILE.email)}</span>`
      : `<a href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a>`;

    const linkedinHtml = PROFILE.linkedinUrl
      ? `<a href="${escapeHtml(PROFILE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(PROFILE.linkedinUrl)}</a>`
      : `<span class="placeholder-box">${escapeHtml(PROFILE.linkedinLabel)}</span>`;

    infoContainer.innerHTML = `
      <p class="project-desc">
        I'm open to connecting about software development, Python, artificial intelligence, and collaborative student projects.
      </p>
      <div class="contact-list">
        <div class="contact-row">
          <span class="contact-label">Name</span>
          <span>${escapeHtml(PROFILE.name)}</span>
        </div>
        <div class="contact-row">
          <span class="contact-label">GitHub</span>
          <a href="${escapeHtml(PROFILE.githubUrl)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(PROFILE.githubUrl)}
          </a>
        </div>
        <div class="contact-row">
          <span class="contact-label">Email</span>
          ${emailHtml}
        </div>
        <div class="contact-row">
          <span class="contact-label">LinkedIn</span>
          ${linkedinHtml}
        </div>
      </div>
    `;
  }

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements["name"].value.trim();
      const email = form.elements["email"].value.trim();
      const message = form.elements["message"].value.trim();

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in your name, email, and message.";
        return;
      }

      if (!PROFILE.emailIsPlaceholder && PROFILE.email) {
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`
        );
        window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
        feedback.textContent = "Opening your email client to send the message.";
      } else {
        feedback.textContent = `Thanks, ${name}! Your message has been validated. Add your email address in js/data.js to enable direct mailto delivery, or reach out via GitHub.`;
      }
      form.reset();
    });
  }
}

function setupNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const navList = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-links a");

  if (toggle && navList) {
    toggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener("DOMContentLoaded", () => {
  renderAbout();
  renderSkills();
  renderContributionsSection();
  renderProjects();
  renderEducationAndAchievements();
  renderContact();
  setupNavigation();
});
