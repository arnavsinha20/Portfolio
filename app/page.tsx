import Image from "next/image";

const emailAddress = "arnavsinha1980@gmail.com";
const composeEmailLink = `mailto:${emailAddress}?subject=${encodeURIComponent("Portfolio Inquiry")}&body=${encodeURIComponent("Hi Arnav,\n\nI wanted to get in touch regarding your portfolio.")}`;

const skills = [
  "Python",
  "C",
  "C++",
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Git",
  "GitHub",
  "REST APIs"
];

const projects = [
  {
    title: "Neuro-Fit: Hybrid Edge-Cloud Biomechanical AI Trainer",
    imageSrc: "/neuro-fit.jpg",
    description:
      "Real-time AI fitness coaching platform combining computer vision, 3D pose tracking, fatigue detection, and safety-grounded RAG to give corrective workout cues.",
    accent: "edge-cloud",
    githubUrl: "https://github.com/arnavsinha20/NeuroFit-GenAI-Project"
  },
  {
    title: "GTZAN Music Genre Classification",
    imageSrc: "/gtzan-music.jpg",
    description:
      "End-to-end genre classification pipeline using MFCCs and mel-spectrograms with Attention-CRNN, SpecAugment, Mixup, ensemble methods, Grad-CAM, and a Gradio demo.",
    accent: "audio",
    githubUrl: "https://github.com/arnavsinha20/Robust-Music-Genre-Recognition-Synergistic-Spectro-Temporal-Attention-Multi-Model-Ensembling"
  },
  {
    title: "Honeytrap Firewall",
    imageSrc: "/honeytrap-firewall.jpg",
    description:
      "Python honeypot firewall that intercepts, analyzes, and logs suspicious traffic with stealth port handling and TLS interception to uncover attacker behavior.",
    accent: "security",
    githubUrl: "https://github.com/arnavsinha20/Honey-Trap-Firewall"
  },
  {
    title: "Hardware Comparison Platform",
    imageSrc: "/hardware-comparison.jpg",
    description:
      "React-based application for comparing graphics cards and processors with curated MongoDB-backed data and an interactive full-stack experience.",
    accent: "web",
    githubUrl: "https://github.com/arnavsinha20/Hardware-Comparison-Platform"
  }
];

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arnavsinha20/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 6.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 9.4h3.08V20H3.4V9.4Zm5.18 0h2.95v1.45h.04c.41-.78 1.43-1.6 2.96-1.6 3.17 0 3.75 2.09 3.75 4.8V20h-3.07v-4.82c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.84 1.25-1.84 2.54V20H8.58V9.4Z" />
      </svg>
    )
  },
  {
    label: "GitHub",
    href: "https://github.com/arnavsinha20",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.57v-2.02c-3.34.73-4.04-1.4-4.04-1.4-.55-1.4-1.35-1.77-1.35-1.77-1.1-.75.08-.73.08-.73 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.84 1.31 3.53 1 .11-.79.42-1.32.76-1.62-2.67-.31-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.31-.54-1.55.12-3.23 0 0 1.01-.32 3.3 1.24a11.4 11.4 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.68.24 2.92.12 3.23.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.08.81 2.18v3.23c0 .31.21.69.83.57A12 12 0 0 0 12 .5Z" />
      </svg>
    )
  },
  {
    label: "Gmail",
    href: composeEmailLink,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16a2 2 0 0 1 2 2v10H2V8a2 2 0 0 1 2-2Zm16 2-8 5-8-5v10h16V8Zm-8 3.5L4.5 6.6A2 2 0 0 1 6 6h12a2 2 0 0 1 1.5.6L12 11.5Z" />
      </svg>
    )
  },
  {
    label: "Mobile",
    href: "tel:8789352761",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm0 3v14h10V5H7Zm4.5 12a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z" />
      </svg>
    )
  }
];

const education = [
  {
    school: "PES University, Bengaluru",
    detail: "B.Tech in Computer Science",
    meta: "2023 - 2027 | CGPA 8.25"
  },
  {
    school: "St. Karen's High School, Gola Road, Patna",
    detail: "Class 12",
    meta: "85.65%"
  },
  {
    school: "Army Public School",
    detail: "Class 10",
    meta: "96.6%"
  }
];

const highlights = [
  "Best coder in the top 20 of the batch",
  "Distinction Award x4",
  "Hackathon participation and conduction",
  "Minor certifications in Full Stack and Cyber Security"
];

const activities = ["Head of Mathematics Domain, Shunya", "Member, IEEE SIGHT"];

export default function Home() {
  return (
    <main className="page-shell">
      
      <div className="page-glow page-glow-left" />
      <div className="page-glow page-glow-right" />

      <section className="hero panel">
        <nav className="topbar" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Computer Science Undergraduate</p>
            <div className="name-row">
              <h1>Arnav Sinha</h1>
            </div>
            <p className="lede">
              I build practical full-stack and AI-driven products with a focus on
              software engineering, data-driven systems, and real-world problem
              solving.
            </p>

            <dl className="quick-facts">
              <div>
                <dt>Location</dt>
                <dd>Bengaluru, India</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href="tel:8789352761">8789352761</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${emailAddress}`}>{emailAddress}</a></dd>
              </div>
            </dl>
          </div>

          <aside className="profile-card" aria-label="Profile image">
            <div className="profile-frame">
              <Image
                className="profile-image"
                src="/profile.jpg"
                alt="Arnav Sinha"
                width={240}
                height={300}
                priority
              />
            </div>
          </aside>
        </div>
      </section>

      <section className="panel section" id="about">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Focused on building useful, dependable software</h2>
        </div>
        <div className="about-grid">
          <p>
            Motivated Computer Science undergraduate with hands-on experience in
            software engineering, full-stack web development, data engineering,
            and analytics. Passionate about building scalable, efficient, and
            user-focused solutions while continuing to learn emerging technologies.
          </p>
          <div className="about-card">
            <h3>Currently</h3>
            <p>Looking for internship opportunities and open to software roles.</p>
          </div>
        </div>
      </section>

      <section className="panel section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Languages, frameworks, and tools</h2>
        </div>
        <div className="chip-grid">
          {skills.map((skill) => (
            <span className="chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="panel section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2>Selected work from the resume</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className={`project-media project-${project.accent}`}>
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  fill
                  sizes="(max-width: 920px) 100vw, 50vw"
                  className="project-image"
                />
              </div>
              <div className="project-content">
                <a className="project-title-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                  <h3>{project.title}</h3>
                </a>
                <p>{project.description}</p>
                <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                  View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="columns">
        <section className="panel section" id="education">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>Academic background</h2>
          </div>
          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item" key={item.school}>
                <div className="timeline-dot" />
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.detail}</p>
                  <span>{item.meta}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel section">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Work status</h2>
          </div>
          <div className="status-card">
            <strong>0 years of work experience</strong>
            <p>Currently seeking internships and entry-level opportunities.</p>
          </div>
          <div className="subsection">
            <h3>Position of Responsibility</h3>
            <ul>
              {activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          </div>
          <div className="subsection">
            <h3>Achievements</h3>
            <ul>
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </section>
      </section>

      <footer className="panel section contact-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Reach out</h2>
        </div>
        <p className="contact-copy">
          For internship opportunities or project discussions, use the links below.
        </p>
        <div className="contact-links">
          {contactLinks.map((item) => (
            <a className="contact-link" href={item.href} key={item.label} target={item.label === "Gmail" || item.label === "Mobile" ? undefined : "_blank"} rel={item.label === "Gmail" || item.label === "Mobile" ? undefined : "noreferrer"}>
              <span className="contact-icon">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}