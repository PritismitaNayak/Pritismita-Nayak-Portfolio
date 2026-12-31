import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Layers3, Server, BriefcaseBusiness, GraduationCap,
  Download, ExternalLink, MapPin, Terminal, Sparkles
} from "lucide-react";

const profile = {
  name: "Pritismita Nayak",
  role: "Full Stack .NET Developer",
  location: "India",
  email: "nayakpritismita2000@gmail.com",
  linkedin: "https://www.linkedin.com/in/pritismitanayak",
  github: "https://github.com/your-github-username",
  resume: "/Pritismita_Nayak_Resume_13_11_2026.pdf"
};

const skills = [
  { title: "Backend", icon: Server, items: ["C#", "ASP.NET Core", ".NET Web API", "MVC", "Entity Framework Core", "LINQ"] },
  { title: "Frontend", icon: Layers3, items: ["React", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bootstrap"] },
  { title: "Database", icon: Database, items: ["SQL Server", "SAP HANA", "T-SQL", "Stored Procedures"] },
  { title: "Tools & Practices", icon: Code2, items: ["Git", "Docker", "REST APIs", "WebSocket", "Linux", "CI/CD", "Agile / SDLC"] }
];

const projects = [
  {
    number: "01",
    name: "CaterEase",
    type: "Full-stack application",
    description: "A catering and event management application concept for managing services, bookings and operational workflows through a modern web experience.",
    stack: ["React / Angular", "ASP.NET Core", "SQL Server", "Docker"],
    note: "Personal project",
    link: ""
  },
  {
    number: "02",
    name: "Asset Management System",
    type: "Enterprise workflow application",
    description: "An asset lifecycle workflow covering assignment, receiving, ownership tracking and role-based access across organizational levels.",
    stack: ["C#", ".NET", "SQL Server", "Stored Procedures"],
    note: "Professional experience — details generalized",
    link: ""
  },
  {
    number: "03",
    name: "Legal Case Management",
    type: "Workflow & document management",
    description: "A role-based case workflow with approval stages, document handling, validations and department-level routing.",
    stack: ["ASP.NET Core MVC", "C#", "SQL Server", "JavaScript"],
    note: "Professional experience — details generalized",
    link: ""
  }
];

const experience = [
  {
    role: "Software Engineer",
    company: "Oasys Tech Solutions Pvt. Ltd.",
    period: "Apr 2024 — Present",
    description: [
      "Developing and maintaining web applications using the .NET ecosystem.",
      "Building backend functionality, REST APIs, database operations and business workflows.",
      "Working with SQL Server, Entity Framework Core, stored procedures and frontend integrations.",
      "Collaborating on debugging, validation, enhancements and end-to-end feature delivery."
    ]
  }
];

function SectionHeading({ eyebrow, title, children }) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
    {children && <p>{children}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">P</span><span>pritismita<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href={profile.resume} download>Resume <Download size={14}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="availability"><span className="pulse" /> OPEN TO THE RIGHT OPPORTUNITY</div>
            <p className="hero-intro">Hello, I'm</p>
            <h1>Pritismita<br/><span>Nayak.</span></h1>
            <h2 className="hero-role">Full Stack .NET Developer</h2>
            <p className="hero-description">I build practical, reliable web applications — from backend APIs and database design to clean, responsive user interfaces.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="#contact">Let's connect <ArrowDownRight size={17}/></a>
            </div>
            <div className="hero-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="visual-grid" />
            <div className="code-window">
              <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>developer.cs</span><Terminal size={14}/></div>
              <div className="code-body">
                <div><span className="line-no">01</span><span className="code-purple">public class</span> <span className="code-green">Developer</span></div>
                <div><span className="line-no">02</span>{"{"}</div>
                <div><span className="line-no">03</span>  <span className="code-purple">public string</span> Name =&gt;</div>
                <div><span className="line-no">04</span>    <span className="code-orange">"Pritismita Nayak"</span>;</div>
                <div><span className="line-no">05</span>  <span className="code-purple">public string</span> Focus =&gt;</div>
                <div><span className="line-no">06</span>    <span className="code-orange">".NET & Full Stack"</span>;</div>
                <div><span className="line-no">07</span>  <span className="code-purple">public bool</span> KeepLearning =&gt;</div>
                <div><span className="line-no">08</span>    <span className="code-blue">true</span>;</div>
                <div><span className="line-no">09</span>{"}"}</div>
                <div className="cursor-line"><span className="line-no">10</span><span className="cursor"/></div>
              </div>
              <div className="window-footer"><span><span className="status-dot"/> C#</span><span>UTF-8</span><span>Ready to build</span></div>
            </div>
            <div className="floating-chip chip-one"><Code2 size={15}/> Clean code</div>
            <div className="floating-chip chip-two"><Sparkles size={15}/> Always learning</div>
          </motion.div>
          <a className="scroll-hint" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me." />
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">I enjoy turning complex requirements into <span>useful digital solutions.</span></p></div>
            <div className="about-text">
              <p>I'm a software engineer with <strong>2.7+ years of professional experience</strong>, focused on backend development with C#, ASP.NET Core and SQL Server, along with modern frontend technologies.</p>
              <p>I enjoy understanding how systems work end to end — designing APIs, implementing business logic, working with databases and creating interfaces that make everyday tasks easier.</p>
              <p>I'm continuously strengthening my skills in full-stack development, system design, cloud technologies and clean software practices.</p>
              <div className="location-line"><MapPin size={15}/> Based in India <span className="separator">·</span> Open to suitable opportunities</div>
            </div>
          </div>
          <div className="stats-strip">
            <div><strong>2.7+</strong><span>Years of experience</span></div>
            <div><strong>.NET</strong><span>Primary backend stack</span></div>
            <div><strong>Full stack</strong><span>Backend to frontend</span></div>
            <div><strong>Always</strong><span>Learning & improving</span></div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with." >
            A practical toolkit for building, integrating and maintaining web applications.
          </SectionHeading>
          <div className="skills-grid">
            {skills.map((group, index) => {
              const Icon = group.icon;
              return <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="card-index">0{index + 1}</span></div>
                <h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.article>
            })}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've been building." />
          <div className="timeline">
            {experience.map((job, i) => <article className="timeline-item" key={job.company}>
              <div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div>
              <div className="timeline-content">
                <div className="experience-top"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="period">{job.period}</span></div>
                <ul>{job.description.map(line => <li key={line}>{line}</li>)}</ul>
              </div>
            </article>)}
          </div>
          <p className="privacy-note">Project and employer information is intentionally kept high-level. Add only details and screenshots that you are authorized to share.</p>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="04 / SELECTED WORK" title="Things I've worked on." >
            A selection of application work that reflects my interest in solving real workflow and business problems.
          </SectionHeading>
          <div className="projects-list">
            {projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-meta">{project.type}<span className="meta-dot"/> {project.note}</div>
                <h3>{project.name}</h3><p>{project.description}</p>
                <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-link">{project.link ? <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight/></a> : <span className="private-label">Details on request</span>}</div>
            </motion.article>)}
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionHeading eyebrow="05 / EDUCATION" title="Learning is a foundation." />
          <div className="education-grid">
            <article className="education-card"><div className="education-icon"><GraduationCap/></div><div><span className="eyebrow">POSTGRADUATE</span><h3>Master of Computer Applications</h3><p>SOA University / ITER</p><span className="education-date">2022 — 2024 <b>·</b> CGPA 8.3</span></div></article>
            <article className="education-card"><div className="education-icon"><GraduationCap/></div><div><span className="eyebrow">UNDERGRADUATE</span><h3>Bachelor of Science — Mathematics</h3><p>Vinayak Degree College</p><span className="education-date">2018 — 2021 <b>·</b> CGPA 7.67</span></div></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">06 / GET IN TOUCH</span>
            <h2>Have a good opportunity<br/>or an interesting idea?</h2>
            <p>I'd be happy to connect, talk about software engineering, or explore the right next opportunity.</p>
            <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=Let's%20connect`}>Say hello <ArrowUpRight size={17}/></a>
            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a>
              <a href={`mailto:${profile.email}`}><Mail size={17}/> Email <ExternalLink size={13}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P</span><span>pritismita<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} Pritismita Nayak</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

export default App;