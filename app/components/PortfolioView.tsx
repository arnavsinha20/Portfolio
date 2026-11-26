"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProjectCategory = "All" | "AI & ML" | "Systems & Security" | "Full-Stack";

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  imageSrc: string;
  description: string;
  stack: string[];
  githubUrl: string;
  accent: string;
}

interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

interface EducationItem {
  school: string;
  degree: string;
  period: string;
  metric: string;
  location: string;
  highlight?: boolean;
}

const EMAIL_ADDRESS = "arnavsinha1980@gmail.com";
const PHONE_NUMBER = "+91 8789352761";
const PHONE_HREF = "tel:+918789352761";
const RESUME_PATH = "/resume.pdf";
const RESUME_DOWNLOAD_NAME = "Arnav_Sinha_Resume.pdf";
const CERTIFICATE_PATH = "/certificate.jpeg";

const COMPOSE_EMAIL_LINK = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
  "Portfolio Inquiry — Arnav Sinha"
)}&body=${encodeURIComponent(
  "Hi Arnav,\n\nI reviewed your portfolio and would like to connect regarding an opportunity."
)}`;

const NAV_ITEMS = [
  { id: "about", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Capabilities" },
  { id: "education", label: "Credentials" },
  { id: "contact", label: "Contact" }
];

const HERO_METRICS = [
  {
    value: "8.32",
    suffix: "/ 10",
    label: "Cumulative GPA",
    detail: "B.Tech CSE · PES University"
  },
  {
    value: "2 Months",
    suffix: "",
    label: "Research Internship",
    detail: "NIT Patna · Remote Sensing GenAI"
  },
  {
    value: "Top 20",
    suffix: "",
    label: "Batch Coding Rank",
    detail: "Best Coder · PES University"
  }
];

const INTERNSHIP_TAGS = [
  "LISS-3 & LISS-4 Imagery",
  "CVAT Polygon Annotation",
  "Generative AI Augmentation",
  "LULC Segmentation Patches",
  "Dataset Engineering"
];

const PROJECTS: ProjectItem[] = [
  {
    id: "neuro-fit",
    index: "01",
    title: "Neuro-Fit: Hybrid Edge-Cloud Biomechanical AI Trainer",
    category: "AI & ML",
    imageSrc: "/neuro-fit.jpg",
    description:
      "Real-time AI fitness coaching platform combining computer vision, 3D pose tracking, fatigue detection, and safety-grounded RAG to deliver corrective workout cues and voice feedback.",
    stack: ["Python", "OpenCV", "RAG", "LangChain", "3D Pose"],
    githubUrl: "https://github.com/arnavsinha20/NeuroFit-GenAI-Project",
    accent: "edge-cloud"
  },
  {
    id: "gtzan-music",
    index: "02",
    title: "GTZAN Music Genre Classification",
    category: "AI & ML",
    imageSrc: "/gtzan-music.jpg",
    description:
      "End-to-end audio classification pipeline using MFCCs and mel-spectrograms with Attention-CRNN, SpecAugment, Mixup, multi-model ensembling, Grad-CAM explainability, and a Gradio interface.",
    stack: ["Deep Learning", "Attention-CRNN", "Grad-CAM", "Gradio"],
    githubUrl:
      "https://github.com/arnavsinha20/Robust-Music-Genre-Recognition-Synergistic-Spectro-Temporal-Attention-Multi-Model-Ensembling",
    accent: "audio"
  },
  {
    id: "honeytrap-firewall",
    index: "03",
    title: "Honeytrap Firewall",
    category: "Systems & Security",
    imageSrc: "/honeytrap-firewall.jpg",
    description:
      "Python honeypot firewall designed to intercept, inspect, and log suspicious network traffic with stealth port handling and TLS inspection to surface unauthorized connection behavior.",
    stack: ["Python", "Linux", "Sockets", "TLS Inspection"],
    githubUrl: "https://github.com/arnavsinha20/Honey-Trap-Firewall",
    accent: "security"
  },
  {
    id: "hardware-comparison",
    index: "04",
    title: "Hardware Comparison Platform",
    category: "Full-Stack",
    imageSrc: "/hardware-comparison.jpg",
    description:
      "React-based full-stack web application for comparing modern graphics cards and processors side by side, backed by curated MongoDB component schemas and RESTful APIs.",
    stack: ["React", "Node.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/arnavsinha20/Hardware-Comparison-Platform",
    accent: "web"
  }
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "AI, ML & Computer Vision",
    subtitle: "Applied research & model pipelines",
    items: [
      "Python",
      "Machine Learning",
      "Generative AI",
      "RAG",
      "LangChain",
      "Prompt Engineering",
      "OpenCV",
      "CVAT",
      "Pandas",
      "NumPy"
    ]
  },
  {
    title: "Full-Stack & Data Engineering",
    subtitle: "Web applications & persistence layers",
    items: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "REST APIs",
      "MongoDB",
      "MySQL",
      "Redis"
    ]
  },
  {
    title: "Systems, Cloud & Infrastructure",
    subtitle: "Concurrency, containers & networking",
    items: [
      "C++",
      "C",
      "Docker",
      "Kubernetes",
      "System Design",
      "Distributed Systems",
      "Linux Networking"
    ]
  },
  {
    title: "Core CS & Engineering Workflow",
    subtitle: "Foundations & delivery tooling",
    items: [
      "OOP",
      "Operating Systems",
      "Computer Networks",
      "Git",
      "GitHub",
      "Postman"
    ]
  }
];

const EDUCATION: EducationItem[] = [
  {
    school: "PES University, Bengaluru",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2023 – 2027",
    metric: "CGPA 8.32 / 10",
    location: "Bengaluru, India",
    highlight: true
  },
  {
    school: "St. Karen's High School, Gola Road",
    degree: "Class XII — Senior Secondary",
    period: "2023",
    metric: "85.65%",
    location: "Patna, India"
  },
  {
    school: "Army Public School",
    degree: "Class X — Secondary",
    period: "2021",
    metric: "96.6%",
    location: "Bengdubi, India"
  }
];

const COURSEWORK = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "Computer Networks",
  "Database Systems",
  "Compiler Design",
  "Object-Oriented Analysis & Design",
  "Big Data & Analytics"
];

const ACHIEVEMENTS = [
  {
    title: "Distinction Award ×5",
    detail: "Consistent academic merit across Semesters 1, 3, 4, 5 & 6"
  },
  {
    title: "Best Coder — Top 20 of the Batch",
    detail: "Ranked among top algorithmic problem solvers at PES University"
  },
  {
    title: "Head of Mathematics Domain — Shunya",
    detail: "Led domain initiatives, problem curation, and technical sessions"
  },
  {
    title: "PwC Advisory Launchpad Program",
    detail: "Completed Cloud CEDA_CE enterprise engineering track"
  },
  {
    title: "Member — IEEE SIGHT",
    detail: "Special Interest Group on Humanitarian Technology"
  },
  {
    title: "Hackathons & Minor Certifications",
    detail:
      "Hackathon organization & participation; Full Stack & Cyber Security minors"
  }
];

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Systems & Security",
  "Full-Stack"
];

export default function PortfolioView() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);
  const [isCertificateZoomed, setIsCertificateZoomed] =
    useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);

      const offset = 190;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    const targets = document.querySelectorAll("[data-reveal]");
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCertificateOpen(false);
        setIsCertificateZoomed(false);
        setIsResumeOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (isCertificateOpen || isResumeOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCertificateOpen, isResumeOpen]);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToastMessage(`${label} copied: ${value}`);
      window.setTimeout(() => {
        setToastMessage((prev) =>
          prev === `${label} copied: ${value}` ? null : prev
        );
      }, 2400);
    } catch {
      setToastMessage(null);
    }
  };

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="portfolio-root">
      {/* Scroll progress indicator */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle architectural background */}
      <div className="bg-grid" aria-hidden="true" />
      <div className="aurora aurora-teal" aria-hidden="true" />
      <div className="aurora aurora-azure" aria-hidden="true" />

      {/* Floating Glass Navbar */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand-mark" aria-label="Arnav Sinha home">
            <span className="brand-monogram">AS</span>
            <span className="brand-text">
              <strong>Arnav Sinha</strong>
              <span>Software &amp; AI/ML</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${
                  activeSection === item.id ? "is-active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={RESUME_PATH}
              download={RESUME_DOWNLOAD_NAME}
              className="nav-resume-btn"
            >
              <DownloadIcon />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className={`hamburger ${mobileMenuOpen ? "is-open" : ""}`} />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${
                  activeSection === item.id ? "is-active" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mobile-drawer-actions">
              <a
                href={RESUME_PATH}
                download={RESUME_DOWNLOAD_NAME}
                className="btn btn-primary btn-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <DownloadIcon />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="page-shell" id="top">
        {/* HERO SECTION */}
        <section className="hero-panel glass-panel" data-reveal>
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-meta-bar">
                <span className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>Available for SWE &amp; AI/ML Roles</span>
                </span>
                <span className="meta-divider" aria-hidden="true">
                  ·
                </span>
                <span className="hero-affiliation">
                  B.Tech CS &apos;27, PES University
                </span>
              </div>

              <div className="hero-identity">
                <h1 className="hero-title">Arnav Sinha</h1>
                <p className="hero-role-line">
                  Software Engineer &amp;{" "}
                  <span className="accent-underline">
                    Generative AI Researcher
                  </span>
                </p>
              </div>

              <p className="hero-lede">
                Computer Science undergraduate (<strong>CGPA 8.32 / 10</strong>)
                and former{" "}
                <strong>Student Research Intern at NIT Patna</strong>, where I
                worked on ISRO-associated satellite imagery and Generative AI
                dataset engineering. Focused on building dependable full-stack
                applications, computer vision pipelines, and resilient systems.
              </p>

              <div className="hero-cta-row">
                <a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  className="btn btn-primary"
                >
                  <DownloadIcon />
                  <span>Download Resume (PDF)</span>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsResumeOpen(true)}
                >
                  <DocumentIcon />
                  <span>Preview Resume</span>
                </button>
                <a href="#experience" className="btn btn-ghost">
                  <span>NIT Patna Research</span>
                  <ArrowRightIcon />
                </a>
              </div>

              <div className="hero-quick-links">
                <a
                  href="https://github.com/arnavsinha20"
                  target="_blank"
                  rel="noreferrer"
                  className="mini-social"
                >
                  <GitHubIcon />
                  <span>github.com/arnavsinha20</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/arnavsinha20/"
                  target="_blank"
                  rel="noreferrer"
                  className="mini-social"
                >
                  <LinkedInIcon />
                  <span>linkedin.com/in/arnavsinha20</span>
                </a>
                <button
                  type="button"
                  className="mini-social mini-social-btn"
                  onClick={() => handleCopy("Email", EMAIL_ADDRESS)}
                >
                  <MailIcon />
                  <span>{EMAIL_ADDRESS}</span>
                </button>
              </div>
            </div>

            <aside className="hero-profile-card" aria-label="Profile overview">
              <div className="portrait-stage">
                <div className="portrait-frame">
                  <Image
                    src="/profile.jpg"
                    alt="Arnav Sinha"
                    width={280}
                    height={340}
                    priority
                    className="portrait-img"
                  />
                  <div className="portrait-vignette" aria-hidden="true" />
                </div>

                <div className="portrait-badge">
                  <span className="verified-dot" aria-hidden="true" />
                  <span>NIT Patna &apos;26 Research Intern</span>
                </div>
              </div>

              <div className="profile-telemetry">
                <div className="telemetry-row">
                  <span className="telemetry-key">Location</span>
                  <span className="telemetry-val">Bengaluru, India</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">Program</span>
                  <span className="telemetry-val">B.Tech CSE (2023–2027)</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">Standing</span>
                  <span className="telemetry-val telemetry-accent">
                    CGPA 8.32 / 10
                  </span>
                </div>
              </div>
            </aside>
          </div>

          <div className="metrics-strip">
            {HERO_METRICS.map((metric) => (
              <div className="metric-card" key={metric.label}>
                <div className="metric-value">
                  {metric.value}
                  {metric.suffix && (
                    <span className="metric-suffix">{metric.suffix}</span>
                  )}
                </div>
                <div className="metric-label">{metric.label}</div>
                <div className="metric-detail">{metric.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* OVERVIEW / ABOUT SECTION */}
        <section className="glass-panel section-block" id="about" data-reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Overview</p>
              <h2>From applied research to production engineering</h2>
            </div>
            <span className="section-tag">Full-Stack · GenAI · Systems</span>
          </div>

          <div className="about-bento">
            <div className="about-narrative">
              <p>
                I approach software engineering with a balance of{" "}
                <strong>systems rigor</strong> and{" "}
                <strong>applied AI research</strong>. Whether designing
                annotated satellite imagery workflows for Land Use and Land
                Cover classification at NIT Patna or architecting full-stack web
                and network security applications, I prioritize reproducible
                pipelines, clean architecture, and measurable outcomes.
              </p>
            </div>

            <div className="focus-grid">
              <div className="focus-card">
                <span className="focus-kicker">Applied AI &amp; Vision</span>
                <h3>Remote Sensing &amp; GenAI</h3>
                <p>
                  LISS-3/4 preprocessing, CVAT polygon annotation, generative
                  augmentation, and deep learning segmentation datasets.
                </p>
              </div>
              <div className="focus-card">
                <span className="focus-kicker">Software Architecture</span>
                <h3>Full-Stack &amp; Security</h3>
                <p>
                  React &amp; Node.js web platforms, MongoDB/Redis persistence,
                  and Python socket-level threat inspection tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE + CERTIFICATE PROOF */}
        <section
          className="glass-panel section-block experience-highlight"
          id="experience"
          data-reveal
        >
          <div className="section-head">
            <div>
              <p className="eyebrow">Research &amp; Experience</p>
              <h2>Student Research Intern — NIT Patna</h2>
            </div>
            <span className="duration-badge">
              June 2026 – July 2026 · 2 Months
            </span>
          </div>

          <div className="experience-grid">
            <div className="experience-details">
              <div className="exp-header">
                <span className="exp-org-pill">
                  National Institute of Technology Patna · Department of ECE
                </span>
                <h3 className="exp-role">
                  Student Research Intern — Generative AI
                </h3>
                <p className="exp-meta">
                  Patna, India · Supervised by Dr. Subodh Srivastava ·
                  ISRO-Associated Research
                </p>
              </div>

              <div className="project-title-callout">
                <span className="callout-label">Project Title</span>
                <p className="callout-title">
                  <em>
                    &ldquo;Generative AI: Creation of New LULC Annotated Dataset
                    from Available Dataset.&rdquo;
                  </em>
                </p>
              </div>

              <p className="exp-description">
                Worked as a Student Research Intern at NIT Patna on a project
                titled{" "}
                <em>
                  &ldquo;Generative AI: Creation of New LULC Annotated Dataset
                  from Available Dataset.&rdquo;
                </em>{" "}
                Worked with LISS-3 and LISS-4 satellite imagery, performing image
                preprocessing, annotation, and dataset preparation for Land Use
                and Land Cover (LULC) classification. Utilized CVAT for
                polygon-based annotation of land cover categories such as water
                bodies, vegetation, built-up areas, and background. Explored
                Generative AI techniques for augmenting satellite imagery and
                enhancing dataset diversity, followed by preparing image patches
                for downstream machine learning and deep learning-based
                segmentation tasks.
              </p>

              <div className="tag-cluster">
                {INTERNSHIP_TAGS.map((tag) => (
                  <span className="tech-pill tech-pill-accent" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <aside
              className="certificate-card"
              aria-label="Internship certificate proof"
            >
              <div className="certificate-card-head">
                <span className="verified-badge">
                  <CheckBadgeIcon />
                  <span>Verified Credential</span>
                </span>
                <span className="cert-ref">Ref. ECE/BI/INT/231/26</span>
              </div>

              <button
                type="button"
                className="certificate-preview-btn"
                onClick={() => setIsCertificateOpen(true)}
                aria-label="Inspect full internship certificate"
              >
                <div className="certificate-thumb-wrap">
                  <Image
                    src={CERTIFICATE_PATH}
                    alt="NIT Patna Certificate of Internship awarded to Arnav Sinha"
                    fill
                    sizes="(max-width: 960px) 100vw, 420px"
                    className="certificate-thumb"
                  />
                  <div className="certificate-overlay">
                    <span className="zoom-pill">
                      <ExpandIcon />
                      <span>Inspect Certificate</span>
                    </span>
                  </div>
                </div>
              </button>

              <div className="certificate-meta-box">
                <div>
                  <strong>Certificate of Internship</strong>
                  <p>
                    Issued 20 Nov 2026 · Dept. of ECE, NIT Patna (01/06/2026 –
                    30/07/2026)
                  </p>
                </div>
                <div className="certificate-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setIsCertificateOpen(true)}
                  >
                    <ExpandIcon />
                    <span>View Full</span>
                  </button>
                  <a
                    href={CERTIFICATE_PATH}
                    download="NIT_Patna_Certificate_Arnav_Sinha.jpeg"
                    className="btn btn-ghost btn-sm"
                  >
                    <DownloadIcon />
                    <span>Save Copy</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section
          className="glass-panel section-block"
          id="projects"
          data-reveal
        >
          <div className="section-head section-head-wrap">
            <div>
              <p className="eyebrow">Projects</p>
              <h2>Selected Builds &amp; Implementations</h2>
            </div>

            <div
              className="filter-tabs"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-tab ${
                    selectedCategory === category ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className={`project-media project-${project.accent}`}>
                  <Image
                    src={project.imageSrc}
                    alt={project.title}
                    fill
                    sizes="(max-width: 920px) 100vw, 50vw"
                    className="project-image"
                  />
                  <div className="project-media-scrim" />
                  <div className="project-badges-top">
                    <span className="project-index">{project.index}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                </div>

                <div className="project-body">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-title-link"
                  >
                    <h3>{project.title}</h3>
                  </a>
                  <p>{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span className="tech-pill" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-github-btn"
                    >
                      <GitHubIcon />
                      <span>View Repository</span>
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CAPABILITIES / SKILLS MATRIX */}
        <section className="glass-panel section-block" id="skills" data-reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Technical Capabilities</p>
              <h2>Languages, Frameworks &amp; Infrastructure</h2>
            </div>
            <span className="section-tag">Core Stack</span>
          </div>

          <div className="skills-bento">
            {SKILL_GROUPS.map((group) => (
              <div className="skill-group-card" key={group.title}>
                <div className="skill-group-head">
                  <h3>{group.title}</h3>
                  <span>{group.subtitle}</span>
                </div>
                <div className="skill-pills">
                  {group.items.map((skill) => (
                    <span className="skill-pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & CREDENTIALS */}
        <section className="two-col-bento" id="education" data-reveal>
          <section className="glass-panel section-block">
            <div className="section-head">
              <div>
                <p className="eyebrow">Education</p>
                <h2>Academic Background</h2>
              </div>
            </div>

            <div className="edu-timeline">
              {EDUCATION.map((item) => (
                <article
                  className={`edu-item ${item.highlight ? "is-featured" : ""}`}
                  key={item.school}
                >
                  <div className="edu-marker" aria-hidden="true">
                    <span className="edu-dot" />
                  </div>
                  <div className="edu-content">
                    <div className="edu-top">
                      <h3>{item.school}</h3>
                      <span className="edu-metric">{item.metric}</span>
                    </div>
                    <p className="edu-degree">{item.degree}</p>
                    <div className="edu-meta">
                      <span>{item.period}</span>
                      <span>·</span>
                      <span>{item.location}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="coursework-box">
              <span className="coursework-label">Relevant Coursework</span>
              <div className="coursework-list">
                {COURSEWORK.map((course) => (
                  <span className="coursework-pill" key={course}>
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="glass-panel section-block">
            <div className="section-head">
              <div>
                <p className="eyebrow">Leadership &amp; Honors</p>
                <h2>Recognition &amp; Roles</h2>
              </div>
            </div>

            <div className="achievements-grid">
              {ACHIEVEMENTS.map((item) => (
                <div className="achievement-card" key={item.title}>
                  <span className="achievement-bullet" aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>

        {/* RESUME & CONTACT HUB */}
        <footer
          className="glass-panel section-block contact-hub"
          id="contact"
          data-reveal
        >
          <div className="contact-hub-grid">
            <div className="contact-left">
              <p className="eyebrow">Contact</p>
              <h2>Open to Software Engineering &amp; AI/ML Opportunities</h2>
              <p className="contact-subtitle">
                Available for internships and engineering roles starting 2027.
                Reach out directly via email or phone, or download my full
                resume for review.
              </p>

              <div className="contact-actions-grid">
                <a href={COMPOSE_EMAIL_LINK} className="contact-tile">
                  <span className="contact-tile-icon">
                    <MailIcon />
                  </span>
                  <span className="contact-tile-text">
                    <strong>Send Email</strong>
                    <span>{EMAIL_ADDRESS}</span>
                  </span>
                </a>

                <button
                  type="button"
                  className="contact-tile contact-tile-btn"
                  onClick={() => handleCopy("Email", EMAIL_ADDRESS)}
                >
                  <span className="contact-tile-icon">
                    <CopyIcon />
                  </span>
                  <span className="contact-tile-text">
                    <strong>Copy Email Address</strong>
                    <span>{EMAIL_ADDRESS}</span>
                  </span>
                </button>

                <a href={PHONE_HREF} className="contact-tile">
                  <span className="contact-tile-icon">
                    <PhoneIcon />
                  </span>
                  <span className="contact-tile-text">
                    <strong>Direct Phone</strong>
                    <span>{PHONE_NUMBER}</span>
                  </span>
                </a>

                <button
                  type="button"
                  className="contact-tile contact-tile-btn"
                  onClick={() => handleCopy("Phone", PHONE_NUMBER)}
                >
                  <span className="contact-tile-icon">
                    <CopyIcon />
                  </span>
                  <span className="contact-tile-text">
                    <strong>Copy Phone Number</strong>
                    <span>{PHONE_NUMBER}</span>
                  </span>
                </button>

                <a
                  href="https://www.linkedin.com/in/arnavsinha20/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-tile"
                >
                  <span className="contact-tile-icon">
                    <LinkedInIcon />
                  </span>
                  <span className="contact-tile-text">
                    <strong>LinkedIn</strong>
                    <span>/in/arnavsinha20</span>
                  </span>
                </a>

                <a
                  href="https://github.com/arnavsinha20"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-tile"
                >
                  <span className="contact-tile-icon">
                    <GitHubIcon />
                  </span>
                  <span className="contact-tile-text">
                    <strong>GitHub</strong>
                    <span>@arnavsinha20</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="resume-vault-card">
              <div className="resume-vault-badge">
                <DocumentIcon />
                <span>Curriculum Vitae · PDF</span>
              </div>
              <h3>Arnav Sinha — Resume</h3>
              <p>
                Complete academic and technical summary including PES
                University (CGPA 8.32/10), NIT Patna Generative AI Research
                Internship, and engineered systems.
              </p>

              <div className="resume-vault-meta">
                <span>Arnav_Sinha_Resume.pdf</span>
                <span>1 Page · Updated 2026</span>
              </div>

              <div className="resume-vault-actions">
                <a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  className="btn btn-primary btn-full"
                >
                  <DownloadIcon />
                  <span>Download Resume (PDF)</span>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-full"
                  onClick={() => setIsResumeOpen(true)}
                >
                  <ExpandIcon />
                  <span>Preview Document</span>
                </button>
              </div>
            </div>
          </div>

          <div className="footer-bar">
            <span>
              © {new Date().getFullYear()} Arnav Sinha · Bengaluru, India
            </span>
            <a href="#top" className="back-to-top">
              Back to top ↑
            </a>
          </div>
        </footer>
      </main>

      {/* FLOATING TOAST */}
      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckBadgeIcon />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* CERTIFICATE LIGHTBOX MODAL */}
      {isCertificateOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="NIT Patna Internship Certificate"
          onClick={() => {
            setIsCertificateOpen(false);
            setIsCertificateZoomed(false);
          }}
        >
          <div
            className="modal-dialog modal-dialog-cert"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">Verified Internship Credential</p>
                <h3>
                  NIT Patna — Certificate of Internship (Ref: ECE/BI/INT/231/26)
                </h3>
              </div>
              <div className="modal-toolbar">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setIsCertificateZoomed((z) => !z)}
                >
                  {isCertificateZoomed ? "Reset Zoom" : "Zoom In"}
                </button>
                <a
                  href={CERTIFICATE_PATH}
                  download="NIT_Patna_Certificate_Arnav_Sinha.jpeg"
                  className="btn btn-primary btn-sm"
                >
                  <DownloadIcon />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => {
                    setIsCertificateOpen(false);
                    setIsCertificateZoomed(false);
                  }}
                  aria-label="Close certificate preview"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="modal-cert-stage">
              <div
                className={`modal-cert-frame ${
                  isCertificateZoomed ? "is-zoomed" : ""
                }`}
                onClick={() => setIsCertificateZoomed((z) => !z)}
                title="Click to toggle zoom"
              >
                <Image
                  src={CERTIFICATE_PATH}
                  alt="Certificate of Internship from National Institute of Technology Patna"
                  width={1600}
                  height={1100}
                  className="modal-cert-img"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RESUME PDF PREVIEW MODAL */}
      {isResumeOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          onClick={() => setIsResumeOpen(false)}
        >
          <div
            className="modal-dialog modal-dialog-pdf"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">Document Preview</p>
                <h3>Arnav_Sinha_Resume.pdf</h3>
              </div>
              <div className="modal-toolbar">
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  Open in New Tab
                </a>
                <a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  className="btn btn-primary btn-sm"
                >
                  <DownloadIcon />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close resume preview"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="modal-pdf-stage">
              <iframe
                src={`${RESUME_PATH}#view=FitH`}
                title="Arnav Sinha Resume PDF"
                className="modal-pdf-frame"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M18 6 6 18M6 6l12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M12 3v11m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 13h8M8 17h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M5 12h14m0 0-5-5m5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="m9 12 2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3M5 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg icon-fill">
      <path d="M6.94 6.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 9.4h3.08V20H3.4V9.4Zm5.18 0h2.95v1.45h.04c.41-.78 1.43-1.6 2.96-1.6 3.17 0 3.75 2.09 3.75 4.8V20h-3.07v-4.82c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.84 1.25-1.84 2.54V20H8.58V9.4Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg icon-fill">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.57v-2.02c-3.34.73-4.04-1.4-4.04-1.4-.55-1.4-1.35-1.77-1.35-1.77-1.1-.75.08-.73.08-.73 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.84 1.31 3.53 1 .11-.79.42-1.32.76-1.62-2.67-.31-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.31-.54-1.55.12-3.23 0 0 1.01-.32 3.3 1.24a11.4 11.4 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.68.24 2.92.12 3.23.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.08.81 2.18v3.23c0 .31.21.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path
        d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm5 14h.01"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
