/**
 * ==========================================================================
 * PORTFOLIO CONFIGURATION — Edit your details here
 * Leave any URL or metrics string empty ("") to hide it automatically.
 * ==========================================================================
 */
const PORTFOLIO_CONFIG = {
  profile: {
    name: "Mubin Syed Muhammed",
    role: "AI & Machine Learning Engineer",
    location: "Kochi, Kerala, India",
    email: "mubinsyedmuhammed8@gmail.com",
    github: "https://github.com/mubinsyedmuhammed",
    linkedin: "https://www.linkedin.com/in/mubin-syed-muhammed-8889772a3",
    leetcode: "https://leetcode.com/u/Mubin123",
    // Place your PDF at assets/resume.pdf, then set resumeAvailable to true.
    resumePath: "assets/resume.pdf",
    resumeAvailable: true
  },

  projects: [
    // ---- Professional / Company Experience Projects ----
    {
      id: "healthcare-discharge",
      scope: "professional",
      company: "Datamate Infosolution",
      period: "Nov 2024 – Sep 2025",
      category: "NLP · Healthcare AI",
      title: "AI-Powered Healthcare Discharge Summary Generation",
      summary: "Automated pipeline converting unstructured clinical notes into structured discharge summaries using NLP and API-driven generation.",
      problem: "Clinicians spend substantial time synthesizing fragmented admission notes, diagnoses, and treatment logs into consistent discharge documentation.",
      solution: "Designed an AI-assisted text processing workflow that ingests raw clinical notes, organizes relevant clinical context, and outputs structured summary sections via a Python backend API.",
      contribution: "Built the Python processing pipeline, prompt/text structuring logic, and API integration layer connecting clinical text inputs to generated discharge summaries.",
      technologies: ["Python", "NLP", "REST APIs", "OpenAI API", "FastAPI"],
      concepts: ["Text Preprocessing", "Information Structuring", "Attention Mechanisms", "Language Generation"],
      metrics: "", // Add verified evaluation metrics here when available
      image: "assets/images/project-healthcare.svg",
      imageAlt: "Pipeline diagram showing unstructured clinical notes processed through an NLP attention matrix into a structured discharge summary",
      githubUrl: "", // Private/internal company work unless a public repo exists
      demoUrl: ""
    },
    {
      id: "resume-parsing",
      scope: "professional",
      company: "Datamate Infosolution",
      period: "Nov 2024 – Sep 2025",
      category: "OCR · Semantic NLP",
      title: "Intelligent Resume Parsing & Candidate Ranking",
      summary: "Document extraction and semantic similarity system that parses resumes and ranks candidate fit against job descriptions.",
      problem: "Manual resume screening across varied PDF layouts is slow and relies heavily on brittle keyword matching that misses conceptually relevant skills.",
      solution: "Combined OCR text extraction, structured entity parsing, and dense vector embeddings to represent both candidate profiles and job requirements in a shared semantic space for ranked matching.",
      contribution: "Implemented document extraction, field structuring, embedding generation, and cosine-similarity ranking logic.",
      technologies: ["Python", "OCR", "NLP", "Embeddings", "Pandas"],
      concepts: ["Information Extraction", "Vector Embeddings", "Cosine Similarity", "Ranking Functions"],
      metrics: "", // Add verified evaluation metrics here when available
      image: "assets/images/project-resume.svg",
      imageAlt: "Diagram of OCR document layout blocks mapped into a vector embedding space showing cosine similarity angle theta",
      githubUrl: "",
      demoUrl: ""
    },
    {
      id: "semantic-search",
      scope: "professional",
      company: "Datamate Infosolution",
      period: "Nov 2024 – Sep 2025",
      category: "Information Retrieval · NLP",
      title: "Semantic Search System",
      summary: "Embedding-based retrieval engine enabling meaning-aware search across text collections beyond exact keyword overlap.",
      problem: "Lexical keyword search fails to retrieve relevant documents when user queries use synonyms, phrasing variations, or implicit domain terms.",
      solution: "Encoded documents and queries into dense vector representations and ranked results by nearest-neighbor vector similarity.",
      contribution: "Built text chunking, embedding indexing, similarity computation, and top-k retrieval workflow.",
      technologies: ["Python", "NLP", "Embeddings", "NumPy", "REST APIs"],
      concepts: ["Representation Learning", "Inner Product & Cosine Similarity", "k-NN Retrieval", "Vector Spaces"],
      metrics: "", // Add verified retrieval metrics here when available
      image: "assets/images/project-semantic-search.svg",
      imageAlt: "2D embedding cluster map showing a query vector connected to nearest neighbors alongside top-k similarity bars",
      githubUrl: "",
      demoUrl: ""
    },

    // ---- Personal & Open-Source Projects ----
    {
      id: "object-detection",
      scope: "personal",
      company: "",
      period: "Personal Project",
      category: "Computer Vision · Deep Learning",
      title: "Computer Vision Object Detection",
      summary: "Deep learning inference pipeline for localizing and classifying objects inside image frames with structured bounding-box output.",
      problem: "Identifying and localizing multiple objects reliably inside raw image data requires automated spatial feature extraction and confidence filtering.",
      solution: "Implemented an image preprocessing and deep learning object detection workflow that runs model inference and visualizes predicted class bounding boxes.",
      contribution: "Prepared image preprocessing routines, configured model inference execution, and integrated bounding-box visualization for detected objects.",
      technologies: ["Python", "Deep Learning", "OpenCV", "NumPy"],
      concepts: ["Convolutional Networks", "Bounding Box Regression", "Intersection over Union (IoU)", "Model Inference"],
      metrics: "", // Add verified evaluation metrics here when available
      image: "assets/images/project-cv.svg",
      imageAlt: "Computer vision frame with bounding boxes, IoU overlap guide, and a 3x3 convolution kernel diagram",
      githubUrl: "https://github.com/mubinsyedmuhammed/object-detection",
      demoUrl: ""
    },
    {
      id: "house-price-prediction",
      scope: "personal",
      company: "",
      period: "Personal Project",
      category: "Data Science · Regression",
      title: "House Price Prediction",
      summary: "End-to-end exploratory data analysis, feature engineering, and regression modelling workflow for property valuation.",
      problem: "Property prices depend on interacting numerical and categorical features with skewness, missing values, and non-linear relationships.",
      solution: "Performed structured EDA, cleaned and engineered predictive features, trained regression models with Scikit-learn, and evaluated residual behavior.",
      contribution: "Executed the complete data exploration, preprocessing, feature engineering, model training, and evaluation pipeline.",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
      concepts: ["Linear & Regularized Regression", "Feature Scaling", "Residual Analysis", "Cross-Validation"],
      metrics: "", // Add verified evaluation metrics here when available
      image: "assets/images/project-house-price.svg",
      imageAlt: "Regression scatter plot with fitted trend line, confidence band, and vertical residual segments",
      githubUrl: "https://github.com/mubinsyedmuhammed/House_price_kaggle",
      demoUrl: ""
    },
    {
      id: "amazon-alexa",
      scope: "personal",
      company: "",
      period: "Personal Project",
      category: "NLP · Sentiment Analysis",
      title: "Amazon Alexa Review Analysis",
      summary: "Natural language processing and classification workflow exploring customer feedback and sentiment patterns for Amazon Alexa reviews.",
      problem: "Extracting structured insights from unstructured customer product reviews requires cleaning raw text and modelling sentiment reliably.",
      solution: "Built a Python text preprocessing, exploratory analysis, and supervised classification pipeline to evaluate sentiment signals from review data.",
      contribution: "Implemented data exploration, text preprocessing, feature representation, and model evaluation published on GitHub.",
      technologies: ["Python", "NLP", "Scikit-learn", "Pandas"],
      concepts: ["Text Preprocessing", "Vectorization", "Binary Classification", "Model Evaluation"],
      metrics: "", // Add verified evaluation metrics here when available
      image: "assets/images/project-alexa.svg",
      imageAlt: "NLP review sentiment classification diagram showing waveform tokens mapped to a sigmoid probability curve",
      githubUrl: "https://github.com/mubinsyedmuhammed/amazon_alexa",
      demoUrl: ""
    }
  ],

  additionalCredentials: [
    {
      issuer: "Scaler",
      title: "Scaler Verified Certificate", // Edit to your exact course/event title
      description: "Verified online credential hosted on Scaler Moonshot.",
      url: "https://moonshot.scaler.com/s/sl/DqmDcmQhie"
    },
    {
      issuer: "TestDome",
      title: "TestDome Verified Assessment", // Edit to your exact assessment subject
      description: "Verified technical skills certificate hosted on TestDome.",
      url: "https://www.testdome.com/certificates/e8c3f9e0d8e24f24bed39da9b93aa535"
    }
  ],

  experience: [
    {
      role: "Software Engineer — R&D",
      organization: "Datamate Infosolution",
      orgUrl: "", // Optional company URL
      period: "Nov 2024 – Sep 2025",
      points: [
        "Built Python-based AI applications and machine learning integrations for software workflows.",
        "Worked on NLP, document processing, and data-driven backend APIs.",
        "Supported statistical analysis and applied problem-solving across R&D initiatives."
      ]
    },
    {
      role: "Machine Learning Bootcamp",
      organization: "Brototype",
      orgUrl: "", // Optional organization URL
      period: "July 2023 - Oct 2024",
      points: [
        "Focused on core machine learning, deep learning, and data science workflows.",
        "Built practical AI projects covering preprocessing, modelling, and evaluation."
      ]
    },
    
  ],

  education: {
    degree: "Bachelor of Science in Mathematics",
    institution: "Maharaja’s College",
    period: "2018 – 2021",
    note: "Built a rigorous foundation in linear algebra, calculus, probability, statistics, and abstract reasoning — supporting ongoing work in machine learning, modelling, and intelligent software systems."
  }
};

/* ==========================================================================
   DOM Initialization
   ========================================================================== */
document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  hydrateProfile();
  renderProjects();
  renderExperience();
  renderEducation();
  renderAdditionalCredentials();
  renderContact();
  setupResumeLinks();
  setupNavigation();
  setupScrollReveal();
  setupModals();
  initHeroSurface();
  initGradientDescent();

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

/* ==========================================================================
   Profile & Link Hydration (hides unavailable links automatically)
   ========================================================================== */
function hydrateProfile() {
  const { name, role, github, linkedin, leetcode } = PORTFOLIO_CONFIG.profile;
  const nameEl = document.getElementById("hero-name");
  const roleEl = document.getElementById("hero-role");
  if (nameEl) nameEl.textContent = name;
  if (roleEl) roleEl.textContent = role;

  const socialMap = { github, linkedin, leetcode };
  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.getAttribute("data-social");
    const url = socialMap[key];
    if (url && url.trim()) {
      el.setAttribute("href", url);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  const footerSocials = document.getElementById("footer-socials");
  if (footerSocials) {
    footerSocials.innerHTML = "";
    [
      { label: "GitHub", url: github },
      { label: "LinkedIn", url: linkedin },
      { label: "LeetCode", url: leetcode }
    ].forEach((item) => {
      if (!item.url) return;
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.label;
      footerSocials.appendChild(a);
    });
  }
}

function setupResumeLinks() {
  const { resumePath, resumeAvailable } = PORTFOLIO_CONFIG.profile;
  const resumeLinks = document.querySelectorAll("[data-resume-link]");

  resumeLinks.forEach((link) => {
    if (resumeAvailable && resumePath) {
      link.setAttribute("href", resumePath);
      link.setAttribute("download", "");
    } else {
      link.setAttribute("href", "#resume");
      link.removeAttribute("target");
      link.addEventListener("click", (e) => {
        e.preventDefault();
        openModal("resume-notice", link);
      });
    }
  });
}

/* ==========================================================================
   Render Projects
   ========================================================================== */
function createTagList(items) {
  const ul = document.createElement("ul");
  ul.className = "project-tags";
  items.slice(0, 4).forEach((text) => {
    const li = document.createElement("li");
    li.className = "tag";
    li.textContent = text;
    ul.appendChild(li);
  });
  return ul;
}

function createProjectCard(project, compact = false) {
  const article = document.createElement("article");
  article.className = compact ? "project-card project-card--compact reveal" : "project-card reveal";

  const media = document.createElement("div");
  media.className = "project-media";
  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;
  img.width = 640;
  img.height = 360;
  img.loading = "lazy";
  media.appendChild(img);

  const body = document.createElement("div");
  body.className = "project-body";

  const topRow = document.createElement("div");
  topRow.className = "project-top-row";

  const category = document.createElement("p");
  category.className = "project-category";
  category.textContent = project.category;

  const badge = document.createElement("span");
  badge.className = project.scope === "professional"
    ? "project-scope-badge project-scope-badge--pro"
    : "project-scope-badge project-scope-badge--personal";
  badge.textContent = project.scope === "professional"
    ? (project.company || "Company")
    : "Personal";

  topRow.append(category, badge);

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.className = "project-summary";
  summary.textContent = project.summary;

  const footer = document.createElement("div");
  footer.className = "project-footer";

  const detailBtn = document.createElement("button");
  detailBtn.type = "button";
  detailBtn.className = "project-detail-btn";
  detailBtn.textContent = "Case Study →";
  detailBtn.setAttribute("aria-haspopup", "dialog");
  detailBtn.addEventListener("click", () => openProjectModal(project, detailBtn));

  footer.appendChild(detailBtn);

  if (project.githubUrl || project.demoUrl) {
    const ext = document.createElement("div");
    ext.className = "project-external-links";
    if (project.githubUrl) {
      const gh = document.createElement("a");
      gh.href = project.githubUrl;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.textContent = "GitHub ↗";
      ext.appendChild(gh);
    }
    if (project.demoUrl) {
      const demo = document.createElement("a");
      demo.href = project.demoUrl;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.textContent = "Live";
      ext.appendChild(demo);
    }
    footer.appendChild(ext);
  }

  body.append(topRow, title, summary, createTagList(project.technologies), footer);
  article.append(media, body);
  return article;
}

function renderProjects() {
  const proContainer = document.getElementById("projects-professional");
  const personalContainer = document.getElementById("projects-personal");
  if (!proContainer || !personalContainer) return;

  proContainer.innerHTML = "";
  personalContainer.innerHTML = "";

  PORTFOLIO_CONFIG.projects.forEach((project) => {
    const card = createProjectCard(project, false);
    if (project.scope === "professional") {
      proContainer.appendChild(card);
    } else {
      personalContainer.appendChild(card);
    }
  });
}

function renderAdditionalCredentials() {
  const container = document.getElementById("additional-credentials");
  if (!container || !Array.isArray(PORTFOLIO_CONFIG.additionalCredentials)) return;
  container.innerHTML = "";

  PORTFOLIO_CONFIG.additionalCredentials.forEach((cred) => {
    const card = document.createElement("article");
    card.className = "ext-cred-card";

    const top = document.createElement("div");
    top.className = "ext-cred-top";

    const issuer = document.createElement("span");
    issuer.className = "cred-pill";
    issuer.textContent = cred.issuer;

    const status = document.createElement("span");
    status.className = "mono-muted";
    status.textContent = "Verified Link";

    top.append(issuer, status);

    const title = document.createElement("h4");
    title.className = "ext-cred-title";
    title.textContent = cred.title;

    const desc = document.createElement("p");
    desc.className = "ext-cred-desc";
    desc.textContent = cred.description;

    const link = document.createElement("a");
    link.href = cred.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "btn btn-sm btn-outline ext-cred-link";
    link.textContent = "Verify Credential ↗";

    card.append(top, title, desc, link);
    container.appendChild(card);
  });
}

/* ==========================================================================
   Render Experience & Education
   ========================================================================== */
function renderExperience() {
  const container = document.getElementById("experience-timeline");
  if (!container) return;
  container.innerHTML = "";

  PORTFOLIO_CONFIG.experience.forEach((item) => {
    const article = document.createElement("article");
    article.className = "timeline-item reveal";

    const header = document.createElement("div");
    header.className = "timeline-header";

    const role = document.createElement("h3");
    role.className = "timeline-role";
    role.textContent = item.role;

    const period = document.createElement("span");
    period.className = "timeline-period";
    period.textContent = item.period;
    header.append(role, period);

    const org = document.createElement("p");
    org.className = "timeline-org";
    if (item.orgUrl) {
      const a = document.createElement("a");
      a.href = item.orgUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.organization;
      org.appendChild(a);
    } else {
      org.textContent = item.organization;
    }

    const list = document.createElement("ul");
    list.className = "timeline-list";
    item.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      list.appendChild(li);
    });

    article.append(header, org, list);
    container.appendChild(article);
  });
}

function renderEducation() {
  const card = document.getElementById("education-card");
  if (!card) return;
  const { degree, institution, period, note } = PORTFOLIO_CONFIG.education;

  card.innerHTML = "";
  const degreeEl = document.createElement("h3");
  degreeEl.className = "edu-degree";
  degreeEl.textContent = degree;

  const schoolEl = document.createElement("p");
  schoolEl.className = "edu-school";
  schoolEl.textContent = institution;

  const periodEl = document.createElement("p");
  periodEl.className = "edu-period";
  periodEl.textContent = period;

  const noteEl = document.createElement("p");
  noteEl.className = "edu-note";
  noteEl.textContent = note;

  card.append(degreeEl, schoolEl, periodEl, noteEl);
}

/* ==========================================================================
   Render Contact Meta
   ========================================================================== */
function renderContact() {
  const { email, github, linkedin, location } = PORTFOLIO_CONFIG.profile;
  const emailBtn = document.getElementById("contact-email-btn");
  if (emailBtn && email) {
    emailBtn.href = `mailto:${email}`;
  } else if (emailBtn) {
    emailBtn.hidden = true;
  }

  const meta = document.getElementById("contact-meta");
  if (!meta) return;
  meta.innerHTML = "";

  const rows = [
    { label: "Email", value: email, href: email ? `mailto:${email}` : "" },
    { label: "Location", value: location, href: "" },
    { label: "GitHub", value: github ? github.replace(/^https?:\/\//, "") : "", href: github },
    { label: "LinkedIn", value: linkedin ? "linkedin.com/in/mubin-syed-muhammed" : "", href: linkedin }
  ];

  rows.forEach((row) => {
    if (!row.value) return;
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = row.label;
    const dd = document.createElement("dd");
    if (row.href) {
      const a = document.createElement("a");
      a.href = row.href;
      if (row.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.textContent = row.value;
      dd.appendChild(a);
    } else {
      dd.textContent = row.value;
    }
    wrap.append(dt, dd);
    meta.appendChild(wrap);
  });
}

/* ==========================================================================
   Navigation & Active Section Highlighting
   ========================================================================== */
function setupNavigation() {
  const toggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  // Highlight active section on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links .nav-link");
  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   Scroll Reveal
   ========================================================================== */
function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Accessible Modals
   ========================================================================== */
let activeModalId = null;
let lastTriggerEl = null;

function openModal(id, triggerEl) {
  const backdrop = document.getElementById(id);
  if (!backdrop) return;
  activeModalId = id;
  lastTriggerEl = triggerEl || document.activeElement;
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = backdrop.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeActiveModal() {
  if (!activeModalId) return;
  const backdrop = document.getElementById(activeModalId);
  if (backdrop) backdrop.hidden = true;
  document.body.style.overflow = "";
  activeModalId = null;
  if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
    lastTriggerEl.focus();
  }
}

function openProjectModal(project, triggerEl) {
  document.getElementById("modal-image").src = project.image;
  document.getElementById("modal-image").alt = project.imageAlt;
  document.getElementById("modal-category").textContent = project.category;
  const scopeEl = document.getElementById("modal-scope");
  if (scopeEl) {
    scopeEl.className = project.scope === "professional"
      ? "project-scope-badge project-scope-badge--pro"
      : "project-scope-badge project-scope-badge--personal";
    scopeEl.textContent = project.scope === "professional"
      ? `Company Project · ${project.company}${project.period ? " (" + project.period + ")" : ""}`
      : "Personal Project · Independent";
  }
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-problem").textContent = project.problem;
  document.getElementById("modal-solution").textContent = project.solution;
  document.getElementById("modal-contribution").textContent = project.contribution;

  const metricsWrap = document.getElementById("modal-metrics-wrap");
  if (project.metrics && project.metrics.trim()) {
    document.getElementById("modal-metrics").textContent = project.metrics;
    metricsWrap.hidden = false;
  } else {
    metricsWrap.hidden = true;
  }

  const techList = document.getElementById("modal-tech");
  techList.innerHTML = "";
  project.technologies.forEach((t) => {
    const li = document.createElement("li");
    li.className = "tag";
    li.textContent = t;
    techList.appendChild(li);
  });

  const conceptList = document.getElementById("modal-concepts");
  conceptList.innerHTML = "";
  project.concepts.forEach((c) => {
    const li = document.createElement("li");
    li.className = "tag";
    li.textContent = c;
    conceptList.appendChild(li);
  });

  const linksWrap = document.getElementById("modal-links");
  linksWrap.innerHTML = "";
  if (project.githubUrl) {
    const gh = document.createElement("a");
    gh.href = project.githubUrl;
    gh.target = "_blank";
    gh.rel = "noopener noreferrer";
    gh.className = "btn btn-sm btn-primary";
    gh.textContent = "View GitHub Repository";
    linksWrap.appendChild(gh);
  }
  if (project.demoUrl) {
    const demo = document.createElement("a");
    demo.href = project.demoUrl;
    demo.target = "_blank";
    demo.rel = "noopener noreferrer";
    demo.className = "btn btn-sm btn-secondary";
    demo.textContent = "Open Live Demo";
    linksWrap.appendChild(demo);
  }

  openModal("project-modal", triggerEl);
}

function setupModals() {
  ["project-modal", "resume-notice"].forEach((id) => {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeActiveModal();
    });
    const closeBtn = backdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeActiveModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModalId) {
      closeActiveModal();
    }
  });
}

/* ==========================================================================
   Hero Visualization: 3D Parametric Gaussian Wave Wireframe Surface
   Low CPU, transparent background, reduced-motion aware, viewport paused.
   ========================================================================== */
function initHeroSurface() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = window.innerWidth < 640;

  let width = 560;
  let height = 440;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    width = rect.width;
    height = rect.width * (440 / 560);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", () => {
    resize();
    if (prefersReduced) draw(0);
  });

  const gridCount = isSmallScreen ? 18 : 26;
  const range = 3.2;

  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;

  canvas.addEventListener("pointermove", (e) => {
    if (prefersReduced) return;
    const rect = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  canvas.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
  });

  function surfaceZ(x, y, t) {
    const r2 = x * x + y * y;
    const r = Math.sqrt(r2);
    const gaussian = Math.exp(-r2 / 5.2);
    return 1.38 * gaussian * Math.cos(1.65 * r - t) + 0.22 * Math.sin(1.1 * x + 0.35 * t) * Math.cos(1.1 * y);
  }

  function project(x, y, z, yaw, pitch) {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const x1 = x * cosY - y * sinY;
    const y1 = x * sinY + y * cosY;

    const y2 = y1 * cosP - z * sinP;
    const z2 = y1 * sinP + z * cosP;

    const dist = 7.4;
    const scale = (Math.min(width, height) * 0.78) / (dist + y2);

    return {
      sx: width / 2 + x1 * scale,
      sy: height / 2 - z2 * scale + height * 0.04,
      depth: y2,
      z
    };
  }

  function colorForHeight(z, alpha) {
    const norm = Math.max(0, Math.min(1, (z + 0.85) / 2.2));
    // Interpolate #60A5FA (96, 165, 250) -> #A78BFA (167, 139, 250)
    const r = Math.round(96 + (167 - 96) * norm);
    const g = Math.round(165 + (139 - 165) * norm);
    const b = 250;
    return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);

    smoothX += (pointerX - smoothX) * 0.04;
    smoothY += (pointerY - smoothY) * 0.04;

    const yaw = 0.62 + Math.sin(t * 0.18) * 0.16 + smoothX * 0.22;
    const pitch = 0.68 + smoothY * 0.12;

    const points = [];
    for (let i = 0; i <= gridCount; i++) {
      const row = [];
      const u = (i / gridCount) * 2 - 1;
      const x = u * range;
      for (let j = 0; j <= gridCount; j++) {
        const v = (j / gridCount) * 2 - 1;
        const y = v * range;
        const z = surfaceZ(x, y, t);
        row.push(project(x, y, z, yaw, pitch));
      }
      points.push(row);
    }

    ctx.lineWidth = isSmallScreen ? 0.8 : 0.95;

    // Draw U lines
    for (let i = 0; i <= gridCount; i++) {
      for (let j = 0; j < gridCount; j++) {
        const p1 = points[i][j];
        const p2 = points[i][j + 1];
        const avgZ = (p1.z + p2.z) * 0.5;
        const avgDepth = (p1.depth + p2.depth) * 0.5;
        const depthFade = Math.max(0.14, Math.min(0.85, 0.72 - avgDepth * 0.12));
        ctx.strokeStyle = colorForHeight(avgZ, depthFade * 0.72);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }
    }

    // Draw V lines
    for (let j = 0; j <= gridCount; j++) {
      for (let i = 0; i < gridCount; i++) {
        const p1 = points[i][j];
        const p2 = points[i + 1][j];
        const avgZ = (p1.z + p2.z) * 0.5;
        const avgDepth = (p1.depth + p2.depth) * 0.5;
        const depthFade = Math.max(0.14, Math.min(0.85, 0.72 - avgDepth * 0.12));
        ctx.strokeStyle = colorForHeight(avgZ, depthFade * 0.65);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }
    }

    // Subtle accent nodes near peaks
    for (let i = 2; i < gridCount; i += 4) {
      for (let j = 2; j < gridCount; j += 4) {
        const p = points[i][j];
        if (p.z > 0.45) {
          ctx.fillStyle = "rgba(241, 245, 249, 0.65)";
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  if (prefersReduced) {
    draw(0.4);
    return;
  }

  let rafId = null;
  let isVisible = true;
  let phase = 0;
  let lastTime = performance.now();

  function tick(now) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    phase += dt * 0.65;
    draw(phase);
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (rafId === null && isVisible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  start();
}

/* ==========================================================================
   Beyond the Model: Interactive Gradient Descent Contour Explorer
   L(x, y) = 0.6 * x^2 + 2.4 * y^2 + 0.35 * sin(1.3 * x) * cos(1.3 * y)
   ========================================================================== */
function initGradientDescent() {
  const canvas = document.getElementById("gd-canvas");
  const lrInput = document.getElementById("gd-lr");
  const lrValue = document.getElementById("gd-lr-value");
  const statusEl = document.getElementById("gd-status");
  const stepsEl = document.getElementById("gd-steps");
  const lossEl = document.getElementById("gd-loss");
  const gradEl = document.getElementById("gd-grad");
  const replayBtn = document.getElementById("gd-replay");
  const resetBtn = document.getElementById("gd-reset");

  if (!canvas || !lrInput) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const width = 520;
  const height = 290;
  const xMin = -3.2;
  const xMax = 3.2;
  const yMin = -1.85;
  const yMax = 1.85;

  const defaultStart = { x: -2.45, y: 1.25 };
  let start = { ...defaultStart };
  let path = [];
  let visibleSteps = 0;
  let timerId = null;

  function loss(x, y) {
    return 0.6 * x * x + 2.4 * y * y + 0.35 * Math.sin(1.3 * x) * Math.cos(1.3 * y);
  }

  function grad(x, y) {
    const dx = 1.2 * x + 0.35 * 1.3 * Math.cos(1.3 * x) * Math.cos(1.3 * y);
    const dy = 4.8 * y - 0.35 * 1.3 * Math.sin(1.3 * x) * Math.sin(1.3 * y);
    return { dx, dy };
  }

  // Pre-render contour background to an offscreen canvas for instant redraws
  const bgCanvas = document.createElement("canvas");
  bgCanvas.width = width;
  bgCanvas.height = height;
  const bgCtx = bgCanvas.getContext("2d");

  (function buildContourBackground() {
    const img = bgCtx.createImageData(width, height);
    for (let py = 0; py < height; py++) {
      const y = yMax - (py / height) * (yMax - yMin);
      for (let px = 0; px < width; px++) {
        const x = xMin + (px / width) * (xMax - xMin);
        const val = loss(x, y);
        const norm = Math.min(1, Math.max(0, val / 12));

        // Base dark surface tinted subtly blue-violet
        let r = 8 + norm * 16;
        let g = 13 + norm * 22;
        let b = 24 + norm * 42;

        // Crisp subtle contour lines
        const band = Math.abs((val * 1.15) - Math.round(val * 1.15));
        if (band < 0.045) {
          r += 26;
          g += 42;
          b += 68;
        }

        const idx = (py * width + px) * 4;
        img.data[idx] = Math.min(255, r);
        img.data[idx + 1] = Math.min(255, g);
        img.data[idx + 2] = Math.min(255, b);
        img.data[idx + 3] = 255;
      }
    }
    bgCtx.putImageData(img, 0, 0);

    // Subtle origin crosshair
    const ox = ((0 - xMin) / (xMax - xMin)) * width;
    const oy = ((yMax - 0) / (yMax - yMin)) * height;
    bgCtx.strokeStyle = "rgba(166, 178, 197, 0.25)";
    bgCtx.lineWidth = 1;
    bgCtx.setLineDash([3, 4]);
    bgCtx.beginPath();
    bgCtx.moveTo(ox, 0);
    bgCtx.lineTo(ox, height);
    bgCtx.moveTo(0, oy);
    bgCtx.lineTo(width, oy);
    bgCtx.stroke();
    bgCtx.setLineDash([]);

    // Mark approximate global minimum near (0, 0)
    bgCtx.fillStyle = "rgba(167, 139, 250, 0.9)";
    bgCtx.beginPath();
    bgCtx.arc(ox, oy, 3.5, 0, Math.PI * 2);
    bgCtx.fill();
  })();

  function toPx(x, y) {
    return {
      px: ((x - xMin) / (xMax - xMin)) * width,
      py: ((yMax - y) / (yMax - yMin)) * height
    };
  }

  function computePath(lr) {
    const pts = [{ x: start.x, y: start.y }];
    let x = start.x;
    let y = start.y;
    let regime = "Converging";
    const maxSteps = 45;
    let signFlips = 0;
    let prevDy = 0;

    for (let i = 0; i < maxSteps; i++) {
      const { dx, dy } = grad(x, y);
      const norm = Math.hypot(dx, dy);
      if (i > 0 && dy * prevDy < 0) signFlips++;
      prevDy = dy;

      if (norm < 0.02) {
        regime = "Converging";
        break;
      }

      x -= lr * dx;
      y -= lr * dy;
      pts.push({ x, y });

      if (Math.hypot(x, y) > 12 || !Number.isFinite(x) || !Number.isFinite(y)) {
        regime = "Diverging";
        break;
      }
    }

    if (regime !== "Diverging") {
      const last = pts[pts.length - 1];
      const gLast = grad(last.x, last.y);
      const gNorm = Math.hypot(gLast.dx, gLast.dy);
      if (signFlips >= 4 && gNorm > 0.08) {
        regime = "Oscillating";
      } else if (gNorm > 0.5) {
        regime = "Slow Convergence";
      }
    }

    return { pts, regime };
  }

  function renderFrame(regime) {
    ctx.drawImage(bgCanvas, 0, 0);
    const count = Math.min(visibleSteps, path.length);
    if (count < 1) return;

    // Path line
    ctx.strokeStyle = regime === "Diverging" ? "#FCA5A5" : "#60A5FA";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const { px, py } = toPx(path[i].x, path[i].y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Intermediate nodes
    for (let i = 0; i < count - 1; i++) {
      const { px, py } = toPx(path[i].x, path[i].y);
      ctx.fillStyle = i === 0 ? "#F1F5F9" : "rgba(96, 165, 250, 0.78)";
      ctx.beginPath();
      ctx.arc(px, py, i === 0 ? 4.5 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Active head node
    const head = path[count - 1];
    const hp = toPx(head.x, head.y);
    ctx.fillStyle = regime === "Diverging" ? "#F87171" : "#A78BFA";
    ctx.strokeStyle = "#F1F5F9";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hp.px, hp.py, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const g = grad(head.x, head.y);
    stepsEl.textContent = String(count - 1);
    lossEl.textContent = Number.isFinite(loss(head.x, head.y)) ? loss(head.x, head.y).toFixed(3) : "∞";
    gradEl.textContent = Number.isFinite(Math.hypot(g.dx, g.dy)) ? Math.hypot(g.dx, g.dy).toFixed(3) : "∞";
  }

  function runSimulation(animate = true) {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }

    const lr = parseFloat(lrInput.value);
    lrValue.textContent = lr.toFixed(2);
    const result = computePath(lr);
    path = result.pts;

    statusEl.textContent = result.regime;
    statusEl.className = "gd-status";
    if (result.regime === "Oscillating") statusEl.classList.add("is-oscillating");
    if (result.regime === "Diverging") statusEl.classList.add("is-diverging");

    if (!animate || prefersReduced) {
      visibleSteps = path.length;
      renderFrame(result.regime);
      return;
    }

    visibleSteps = 1;
    renderFrame(result.regime);
    timerId = setInterval(() => {
      visibleSteps++;
      renderFrame(result.regime);
      if (visibleSteps >= path.length) {
        clearInterval(timerId);
        timerId = null;
      }
    }, 55);
  }

  lrInput.addEventListener("input", () => runSimulation(false));
  replayBtn.addEventListener("click", () => runSimulation(true));
  resetBtn.addEventListener("click", () => {
    start = { ...defaultStart };
    runSimulation(true);
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    start = {
      x: xMin + nx * (xMax - xMin),
      y: yMax - ny * (yMax - yMin)
    };
    runSimulation(true);
  });

  runSimulation(false);
}

/* ==========================================================================
   Certificate Lightbox Modal Support
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const certModal = document.getElementById("cert-modal");
  if (!certModal) return;

  const certImg = document.getElementById("cert-modal-img");
  const certTitle = document.getElementById("cert-modal-title");
  const closeBtn = document.getElementById("cert-modal-close");

  document.querySelectorAll("[data-cert-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      certImg.src = btn.getAttribute("data-cert-src");
      certImg.alt = btn.getAttribute("data-cert-alt") || "";
      certTitle.textContent = btn.getAttribute("data-cert-title") || "Certificate";
      openModal("cert-modal", btn);
    });
  });

  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeActiveModal();
  });
  if (closeBtn) closeBtn.addEventListener("click", closeActiveModal);
});
