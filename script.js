/*
 * Portfolio content is kept here so it is straightforward to update later.
 * To add a resume, copy the PDF to assets/resume.pdf and set resumeUrl below.
 */
const portfolio = {
  name: "Mahim Mehta",
  role: "MCA STUDENT · SOFTWARE DEVELOPMENT",
  headline: "Learning, building, and growing through software.",
  tagline: "MCA student at PES University, focused on continuous learning and a strong foundation in core technical concepts.",
  about: "I’m Mahim Mehta, an MCA student at PES University with an interest in software development, continuous learning, and engaging with the technology community. I’m building a strong foundation in core technical concepts through study and projects.",
  highlights: ["Software development", "Continuous learning", "Core technical concepts", "Technology community"],
  contactCopy: "I’m interested in software development, learning from new challenges, and connecting with the technology community. Let’s build something useful together.",
  email: "mahim.mehta2025@gmail.com",
  location: "Bengaluru, Karnataka, India",
  photoUrl: "profile-photo.jpg",
  resumeUrl: "",
  socials: [
    { key: "github", label: "GitHub", url: "https://github.com/MahimMehta05" },
    { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mahim-mehta-060577381/" },
    { key: "leetcode", label: "LeetCode", url: "https://leetcode.com/u/MahimMehta05/" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/mr_jainlike/" }
  ],
  projects: [
    {
      title: "Assignment Submission Tracker",
      kind: "Python · CLI",
      description: "A command-line app for posting assignments, recording student submissions, grading them, and viewing status reports.",
      technologies: ["Python", "Standard Library", "Unit Tests"],
      url: "https://github.com/MahimMehta05/NXTAssignment",
      action: "View on GitHub"
    },
    {
      title: "Git & GitHub Demo",
      kind: "Learning project",
      description: "A small demonstration repository for a Git and GitHub class.",
      technologies: ["Git", "GitHub"],
      url: "https://github.com/MahimMehta05/delta-demo",
      action: "View on GitHub"
    },
    {
      title: "Habit Tracker",
      kind: "Python project",
      description: "A Python project for tracking habits.",
      technologies: ["Python"],
      url: "https://github.com/MahimMehta05/habit-tracker",
      action: "View on GitHub"
    },
    {
      title: "Sound Relay App",
      kind: "Fork · C#",
      description: "A forked project for sharing Windows PC audio with remote browser listeners or multiple local playback devices.",
      technologies: ["C#", "Windows Audio"],
      url: "https://github.com/MahimMehta05/sound-relay-app",
      action: "View repository"
    }
  ],
  education: [
    {
      status: "In progress · Expected 2028",
      degree: "Master of Computer Applications (MCA)",
      institution: "PES University"
    },
    {
      status: "Completed",
      degree: "B.Sc. Computer Science",
      institution: "GGTU"
    }
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function setTextBindings() {
  $$('[data-bind="name"]').forEach((element) => { element.textContent = portfolio.name; });
  $$('[data-bind="role"]').forEach((element) => { element.textContent = portfolio.role; });
  $$('[data-bind="headline"]').forEach((element) => { element.textContent = portfolio.headline; });
  $$('[data-bind="tagline"]').forEach((element) => { element.textContent = portfolio.tagline; });
  $$('[data-bind="about"]').forEach((element) => { element.textContent = portfolio.about; });
  $$('[data-bind="contact-copy"]').forEach((element) => { element.textContent = portfolio.contactCopy; });
  $$('[data-bind="location"]').forEach((element) => { element.textContent = portfolio.location; });
  $$('[data-bind="email"]').forEach((element) => { element.textContent = portfolio.email; });

  const [firstName, ...rest] = portfolio.name.split(" ");
  $('[data-name-first]').textContent = firstName;
  $('[data-name-last]').textContent = rest.join(" ");
  $('[data-footer-name]').textContent = firstName.toUpperCase();
  document.title = `${portfolio.name} | Software Developer`;
  $("meta[name='description']").content = portfolio.tagline;
  $("#current-year").textContent = String(new Date().getFullYear());
  const emailLink = $(`[data-email-link]`);
  emailLink.href = `mailto:${portfolio.email}`;
  if (portfolio.photoUrl) {
    document.documentElement.style.setProperty("--profile-photo", `url(\"${portfolio.photoUrl}\")`);
  }
}

function renderHighlights() {
  const list = $("#highlights-list");
  portfolio.highlights.forEach((highlight) => {
    const item = document.createElement("li");
    item.textContent = highlight;
    list.append(item);
  });
}

function renderSocials() {
  const menuSocials = $("#menu-socials");
  const contactSocials = $("#contact-socials");
  portfolio.socials.forEach((social) => {
    const menuLink = document.createElement("a");
    menuLink.href = social.url;
    menuLink.textContent = social.label;
    menuLink.target = "_blank";
    menuLink.rel = "noreferrer";
    menuSocials.append(menuLink);

    const contactLink = menuLink.cloneNode(true);
    contactSocials.append(contactLink);
  });
}

function renderProjects() {
  const grid = $("#project-grid");
  portfolio.projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const meta = document.createElement("div");
    meta.className = "project-meta";
    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const kind = document.createElement("span");
    kind.className = "project-kind";
    kind.textContent = project.kind;
    meta.append(number, kind);

    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;
    const technologies = document.createElement("ul");
    technologies.className = "tech-list";
    project.technologies.forEach((technology) => {
      const item = document.createElement("li");
      item.textContent = technology;
      technologies.append(item);
    });
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.innerHTML = `<span>${project.action}</span><span aria-hidden="true">↗</span>`;
    card.append(meta, title, description, technologies, link);
    grid.append(card);
  });
}

function renderEducation() {
  const list = $("#education-list");
  portfolio.education.forEach((education) => {
    const row = document.createElement("article");
    row.className = "education-item";
    const status = document.createElement("span");
    status.className = "education-status";
    status.textContent = education.status;
    const degree = document.createElement("h3");
    degree.textContent = education.degree;
    const institution = document.createElement("p");
    institution.textContent = education.institution;
    row.append(status, degree, institution);
    list.append(row);
  });
}

function setupTooltips() {
  const sectionNames = new Map($$("main section[id]").map((section) => [section.id, section.querySelector("h1, h2")?.textContent.trim() || section.id]));
  const tooltipFor = (element) => {
    if (element.matches(".menu-toggle")) return element.getAttribute("aria-expanded") === "true" ? "Close the navigation menu" : "Open the navigation menu";
    if (element.matches(".menu-close")) return "Close the navigation menu";
    if (element.matches(".theme-toggle")) return `Switch to ${element.getAttribute("aria-pressed") === "true" ? "light" : "dark"} theme`;
    if (element.matches(".form-submit")) return "Open your email app with this message ready to send";
    if (element.matches("[data-email-link]")) return "Open an email to Mahim";
    if (element.matches(".resume-link")) return "Download Mahim’s resume";
    if (element.matches(".project-link")) return `Open the ${element.closest(".project-card")?.querySelector("h3")?.textContent || "project"} repository`;
    if (element.matches(".menu-panel a")) return `Jump to ${sectionNames.get(element.hash.slice(1)) || element.textContent.trim()}`;
    if (element.matches("[target='_blank']")) {
      const label = (element.getAttribute("aria-label") || element.textContent.replace(/↗|→/g, "").trim()).replace(/^open\s+/i, "");
      return `Open ${label || "profile"} in a new tab`;
    }
    if (element.matches(".brand, [data-footer-name]")) return "Return to the top of the page";
    if (element.hash === "#main") return "Skip to page content";
    if (element.hash && sectionNames.has(element.hash.slice(1))) return `Jump to ${sectionNames.get(element.hash.slice(1))}`;
    return element.getAttribute("aria-label") || element.textContent.replace(/↗|→/g, "").trim() || "Open this option";
  };
  const addTooltip = (element) => {
    const hint = tooltipFor(element);
    element.dataset.tooltip = hint;
    element.title = hint;
  };
  $$("a, button").forEach(addTooltip);
}

function setupMenu() {
  const menu = $("#site-menu");
  const toggle = $(".menu-toggle");
  const close = $(".menu-close");
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Close navigation menu" : "Open navigation menu";
    toggle.dataset.tooltip = open ? "Close the navigation menu" : "Open the navigation menu";
    toggle.title = toggle.dataset.tooltip;
    close.dataset.tooltip = "Close the navigation menu";
    close.title = close.dataset.tooltip;
    document.body.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  close.addEventListener("click", () => setOpen(false));
  $$(".menu-panel a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setOpen(false); });
}

function setupTheme() {
  const button = $(".theme-toggle");
  const icon = $(".theme-icon");
  const label = $(".theme-label");
  const saved = localStorage.getItem("mahim-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const updateLabel = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    button.setAttribute("aria-pressed", String(dark));
    label.textContent = dark ? "Switch to light theme" : "Switch to dark theme";
    button.dataset.tooltip = label.textContent;
    button.title = label.textContent;
    icon.textContent = dark ? "☼" : "☾";
  };
  updateLabel();
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("mahim-theme", next);
    updateLabel();
  });
}

function setupHeader() {
  const header = $(".site-header");
  const update = () => header.classList.toggle("scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function drawHeatmap(target, contributions) {
  const end = new Date();
  end.setHours(0, 0, 0, 0);
  const start = new Date(end);
  start.setDate(start.getDate() - 364);
  const counts = new Map(contributions.map((item) => [item.date, item.count]));
  const firstCell = new Date(start);
  firstCell.setDate(firstCell.getDate() - firstCell.getDay());
  const cells = [];
  for (let date = new Date(firstCell); date <= end; date.setDate(date.getDate() + 1)) {
    const day = new Date(date);
    const key = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
    const count = counts.get(key) || 0;
    const cell = document.createElement("span");
    cell.className = "heat-cell";
    cell.dataset.level = String(count === 0 ? 0 : Math.min(4, Math.ceil(count / 3)));
    cell.title = `${count} contribution${count === 1 ? "" : "s"} on ${day.toLocaleDateString()}`;
    cell.setAttribute("aria-hidden", "true");
    cells.push(cell);
  }
  target.replaceChildren(...cells);
}

async function loadGithubActivity() {
  const heatmap = $("#github-heatmap");
  const note = $("#github-note");
  try {
    const response = await fetch("https://github-contributions-api.jogruber.de/v4/MahimMehta05?y=last", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Contribution service unavailable");
    const data = await response.json();
    if (!Array.isArray(data.contributions)) throw new Error("Contribution data unavailable");
    drawHeatmap(heatmap, data.contributions);
    const total = data.contributions.reduce((sum, day) => sum + (Number(day.count) || 0), 0);
    $("#github-total").textContent = total.toLocaleString();
    note.textContent = `${total.toLocaleString()} contributions in the last 12 months`;
  } catch {
    note.textContent = "Contribution chart unavailable right now. Open GitHub for the latest activity.";
  }
}

function setupResume() {
  if (!portfolio.resumeUrl) return;
  const resume = $(".resume-link");
  resume.href = portfolio.resumeUrl;
  resume.hidden = false;
}

function setupContactForm() {
  $("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const subject = `Portfolio message from ${values.get("name")}`;
    const body = `Name: ${values.get("name")}\nEmail: ${values.get("email")}\n\n${values.get("message")}`;
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

setTextBindings();
renderHighlights();
renderSocials();
renderProjects();
renderEducation();
setupMenu();
setupTheme();
setupHeader();
setupResume();
setupContactForm();
setupTooltips();
loadGithubActivity();
