import { useEffect, useRef, useState, useMemo } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Grid,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Pause,
  Play,
  Search,
  Sparkles,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { projects, categories } from "./data/projects.js";

// Custom High-Fidelity Technology Brand Icons
function BrandIcon({ name }) {
  switch (name) {
    case "HTML":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4z" fill="#E34F26" />
          <path d="M12 3.8v16.4l4.9-1.5L18.2 3.8H12z" fill="#EF652A" />
          <path d="M8.2 7.2h7.6l-.2 2.4H8.4l.2 2.4h6.8l-.5 5.5-2.9.8-2.9-.8-.2-2.1H7.1l.3 3.9 4.6 1.3 4.6-1.3.6-7.3H6.7l-.2-2.4h8.9l.2-2.4H7.9l.3-2.5z" fill="#fff" />
        </svg>
      );
    case "CSS":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4z" fill="#1572B6" />
          <path d="M12 3.8v16.4l4.9-1.5L18.2 3.8H12z" fill="#33A9DC" />
          <path d="M8.2 7.2h7.6l-.2 2.4H8.4l.2 2.4h6.8l-.5 5.5-2.9.8-2.9-.8-.2-2.1H7.1l.3 3.9 4.6 1.3 4.6-1.3.6-7.3H6.7l-.2-2.4h8.9l.2-2.4H7.9l.3-2.5z" fill="#fff" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path d="M7 17.5c1 .6 2 .9 3 .9 1.6 0 2.5-.8 2.5-2.1V9h-2.1v7.2c0 .7-.4 1.1-1.2 1.1-.6 0-1.2-.2-1.7-.5l-.5 1.7zm7.5-1.2c.8.6 1.8 1 2.9 1 1.2 0 1.9-.6 1.9-1.5 0-.9-.7-1.3-2-1.8-1.7-.6-2.8-1.5-2.8-3.1 0-1.7 1.4-3 3.5-3 1.1 0 2 .3 2.7.7l-.6 1.8c-.6-.4-1.3-.7-2.1-.7-1 0-1.6.5-1.6 1.2 0 .8.6 1.2 1.9 1.7 1.8.7 2.9 1.6 2.9 3.2 0 1.9-1.5 3.2-3.8 3.2-1.3 0-2.4-.4-3.3-.9l.5-1.8z" fill="#000" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#61DAFB" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M11.9 2c-3.1 0-2.9 1.3-2.9 1.3l.1 1.4h3v.4H6.7S4 4.8 4 8c0 3.1 1.8 3.3 1.8 3.3l1-.1v-1.5s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V4.5S13.6 2 11.9 2zm-1.1 1.1c.4 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.2-.6.6-.6z" fill="#387EB8" />
          <path d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3l-.1-1.4h-3v-.4h5.4s2.7.3 2.7-2.9c0-3.1-1.8-3.3-1.8-3.3l-1 .1v1.5s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v1.7s-.2 2.5 1.5 2.5zm1.1-1.1c-.4 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.2.6-.6.6z" fill="#FFE052" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M12 2l9 5.2v10.6l-9 5.2-9-5.2V7.2L12 2z" fill="#539E43" />
          <path d="M12 6.5l5.5 3.2v6.4L12 19.3 6.5 16.1V9.7L12 6.5z" fill="#68A063" />
          <path d="M12 10.2a2 2 0 100 4 2 2 0 000-4z" fill="#fff" />
        </svg>
      );
    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.3)" />
          <path d="M8 8l8 8M16 8l-8 8" stroke="#ff8a3d" />
        </svg>
      );
    case "REST APIs":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00B4D8" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M12 2.5C12 2.5 6 7.5 6 13.5c0 4.2 3.1 7.2 6 8 2.9-.8 6-3.8 6-8 0-6-6-11-6-11z" fill="#47A248" />
          <path d="M12 2.5v19c-.3 0-.6-.1-.9-.2V4c.3-.6.6-1.1.9-1.5z" fill="#3FA037" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#4479A1" strokeWidth="1.8" strokeLinecap="round">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#4479A1" fillOpacity="0.2" />
          <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
        </svg>
      );
    case "SQLite":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#003B57" strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#003B57" fillOpacity="0.25" stroke="#38BDF8" />
          <path d="M7 9h10M7 12h10M7 15h6" stroke="#38BDF8" strokeLinecap="round" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M21.7 10.9L13.1 2.3a1.5 1.5 0 00-2.1 0L9.4 3.9l2.7 2.7a1.8 1.8 0 012.3 2.3l2.6 2.6a1.8 1.8 0 11-1.1 1.1l-2.4-2.4v5.3a1.8 1.8 0 11-1.5 0V9.9a1.8 1.8 0 01-1-2.4L8.2 4.7 2.3 10.6a1.5 1.5 0 000 2.1l8.6 8.6c.6.6 1.5.6 2.1 0l8.7-8.7c.6-.6.6-1.5 0-2.1z" fill="#F05032" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M17.5 2.3l-8.7 8.2-4.1-3.2L2 9.1l3.8 3.5L2 16.1l2.7 1.8 4.1-3.2 8.7 8.2 4.5-2.2V4.5l-4.5-2.2zm0 4.8v10.8l-5.6-4.9 5.6-5.9z" fill="#007ACC" />
        </svg>
      );
    case "AI-assisted coding tools":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#FFA500" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 2l2.4 6.8L21 12l-6.6 3.2L12 22l-2.4-6.8L3 12l6.6-3.2L12 2z" fill="#FFA500" fillOpacity="0.2" />
        </svg>
      );
    case "UI/UX design":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#A259FF" strokeWidth="1.8" strokeLinecap="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "Logo design":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#FF7262" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      );
    case "Visual layout and responsive design":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    default:
      return <Sparkles size={20} strokeWidth={2} color="#ff8a3d" />;
  }
}

// 5 Categorized Skill Groups
const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", tag: "Semantic Markup · HTML5" },
      { name: "CSS", tag: "Modern Layouts · Flex/Grid" },
      { name: "JavaScript", tag: "ES6+ · DOM · Async Logic" },
      { name: "React", tag: "Components · Hooks · SPA" },
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      { name: "Python", tag: "Scripting · Automation · Logic" },
      { name: "Node.js", tag: "Server Runtimes · Modules" },
      { name: "Express.js", tag: "REST Endpoints · Routing" },
      { name: "REST APIs", tag: "API Consumption · JSON" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", tag: "Document Stores · NoSQL" },
      { name: "MySQL", tag: "Relational Queries · SQL" },
      { name: "SQLite", tag: "Embedded Local Storage" },
    ],
  },
  {
    category: "Tools & workflow",
    skills: [
      { name: "Git", tag: "Version Control · Branching" },
      { name: "GitHub", tag: "Collaboration · Repositories" },
      { name: "VS Code", tag: "Modern IDE · Extensions" },
      { name: "AI-assisted coding tools", tag: "Rapid Prototyping · Debugging" },
    ],
  },
  {
    category: "Creative & design",
    skills: [
      { name: "UI/UX design", tag: "Wireframing · User Flow" },
      { name: "Logo design", tag: "Visual Identity · Marks" },
      { name: "Visual layout and responsive design", tag: "Fluid Grids · Mobile-First" },
    ],
  },
];


function Navbar({ currentView, onNavigate }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  const handleNavClick = (view, anchor = null) => (e) => {
    e.preventDefault();
    closeMenu();
    onNavigate(view, anchor);
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a
          className="wordmark"
          href="#home"
          onClick={handleNavClick("home", "home")}
        >
          {/* User's custom created tab logo */}
          <img
            src="/images/logo.png"
            alt="Sai Kumar Logo"
            className="brand-tab-logo"
            width="36"
            height="36"
          />
          <span>
            Sai Kumar
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-content ${open ? "is-open" : ""}`} id="primary-nav">
          <ul className="nav-links">
            <li>
              <a
                href="#projects"
                onClick={handleNavClick("home", "projects")}
              >
                Work
              </a>
            </li>
            <li>
              <a
                href="#all-projects"
                className={currentView === "all-projects" ? "is-active-tab" : ""}
                onClick={handleNavClick("all-projects")}
              >
                All Projects
                <span className="nav-badge">{projects.length}</span>
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={handleNavClick("home", "about")}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={handleNavClick("home", "skills")}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={handleNavClick("home", "contact")}
              >
                Contact
              </a>
            </li>
          </ul>

          <a className="nav-tech-picks" href="/tech-picks" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            Tech Picks <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            className="nav-contact"
            href="#contact"
            onClick={handleNavClick("home", "contact")}
          >
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}

// Creative Floating Tech Cosmos (Hero Centerpiece)
function HeroFloatingCosmos() {
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    containerRef.current.style.setProperty("--tilt-x", `${x * 10}deg`);
    containerRef.current.style.setProperty("--tilt-y", `${-y * 10}deg`);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty("--tilt-x", "0deg");
    containerRef.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div
      className="hero-floating-cosmos-container"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
    >
      <div className="cosmos-stage">
        {/* Ambient energy glow behind */}
        <div className="cosmos-core-glow" />

        {/* Orbit Rings */}
        <div className="cosmos-orbit orbit-large" />
        <div className="cosmos-orbit orbit-medium" />
        <div className="cosmos-orbit orbit-dashed" />

        {/* Central Core: High-Tech Glass Polyhedron */}
        <div className="cosmos-center-core">
          <div className="core-inner-ring">
            <span className="core-symbol">&lt;/&gt;</span>
          </div>
        </div>

        {/* Floating Animated Badges / Tech Symbols */}
        <div className="floating-badge badge-html">
          <BrandIcon name="HTML" />
          <span>HTML5</span>
        </div>

        <div className="floating-badge badge-css">
          <BrandIcon name="CSS" />
          <span>CSS3</span>
        </div>

        <div className="floating-badge badge-js">
          <BrandIcon name="JavaScript" />
          <span>JS</span>
        </div>

        <div className="floating-badge badge-react">
          <BrandIcon name="React" />
          <span>React</span>
        </div>

        <div className="floating-badge badge-python">
          <BrandIcon name="Python" />
          <span>Python</span>
        </div>

        {/* Glowing Orbital Spheres */}
        <span className="floating-orb orb-1" />
        <span className="floating-orb orb-2" />
        <span className="floating-orb orb-3" />
      </div>

      <p className="cosmos-caption">
        Curious by nature.<br />Building with purpose.
      </p>
    </div>
  );
}

function Hero({ onExploreWork, onGetInTouch }) {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <i className="status-dot" /> COMPUTER SCIENCE STUDENT · JUNIOR FULL-STACK DEVELOPER
        </p>
        <h1 id="hero-title">
          <span className="hero-line hero-line-1">I turn ideas into</span>
          <span className="hero-line hero-line-2">
            <span className="hero-highlight">digital products.</span>
          </span>
        </h1>
        <p className="hero-description">
          I build thoughtful web experiences and practical applications, combining clean interfaces with functional code to bring ideas to life.
        </p>
        <div className="hero-actions">
          <button
            className="button primary"
            type="button"
            onClick={onExploreWork}
          >
            Explore My Work <ArrowDown size={16} />
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={onGetInTouch}
          >
            Get In Touch <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="hero-socials">
          <a
            href="https://github.com/sai15-code"
            target="_blank"
            rel="noreferrer"
            aria-label="Sai Kumar's GitHub profile"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/sai-kumar-9047a9384/"
            target="_blank"
            rel="noreferrer"
            aria-label="Sai Kumar's LinkedIn profile"
          >
            <Linkedin size={18} />
          </a>
          <span className="location-tag">
            <MapPin size={13} /> Tamil Nadu, India
          </span>
        </div>
      </div>

      <HeroFloatingCosmos />
    </section>
  );
}

function ProjectCard({ project, index, onDetails }) {
  const handleImageError = (event) => {
    event.currentTarget.hidden = true;
    event.currentTarget.closest(".project-visual")?.classList.add("image-failed");
  };

  const isContain =
    (project.objectFit ||
      (project.coverType === "illustrative" || project.coverType === "concept"
        ? "cover"
        : "contain")) === "contain";

  return (
    <article
      className="project-card reveal"
      style={{ "--order": index % 6 }}
    >
      <div className={`project-visual ${isContain ? "is-contain" : "is-cover"}`}>
        <div className="project-frame">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.name} cover`}
            loading={index < 3 ? "eager" : "lazy"}
            fetchPriority={index < 3 ? "high" : "auto"}
            className="project-screenshot"
            style={{
              objectFit: project.objectFit || (isContain ? "contain" : "cover"),
              objectPosition: project.objectPosition || "center",
            }}
            onError={handleImageError}
          />
        </div>
        <div
          className="cover-fallback"
          role="img"
          aria-label={`Cover art for ${project.name}`}
        >
          <BrandIcon name={project.technologies[0] || "HTML"} />
          <span>{project.name}</span>
          <small>Artwork loading · not a screenshot</small>
        </div>
      </div>

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-category-badge">{project.category}</span>
          <span className="project-kind-label">{project.kind}</span>
          <span className="project-index-num">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="project-heading">
          <h3 className="project-title" title={project.name}>
            {project.name}
          </h3>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-tech-wrapper">
          <ul
            className="technology-list"
            aria-label={`Technologies used in ${project.name}`}
          >
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>

        <div className="project-actions">
          <button
            className="details-link"
            type="button"
            onClick={() => onDetails(project)}
            aria-label={`View details for ${project.name}`}
          >
            <span>View Details</span>
            <ArrowUpRight size={14} className="action-arrow" />
          </button>

          <div className="external-links">
            {project.repository && (
              <a
                className="project-link"
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                title="View Source on GitHub"
                aria-label={`GitHub repository for ${project.name}`}
              >
                <Github size={13} />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectDetailsModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return undefined;
    dialog.showModal();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (dialog.open) dialog.close();
    };
  }, [project, onClose]);

  if (!project) return null;

  const isContain =
    (project.objectFit ||
      (project.coverType === "illustrative" || project.coverType === "concept"
        ? "cover"
        : "contain")) === "contain";

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-inner">
        <button
          className="dialog-close"
          type="button"
          aria-label="Close project details"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className={`dialog-media ${isContain ? "is-contain" : "is-cover"}`}>
          <img
            src={project.image}
            alt={project.imageAlt || `${project.name} cover`}
            className="dialog-cover-img"
            style={{
              objectFit: project.objectFit || (isContain ? "contain" : "cover"),
              objectPosition: project.objectPosition || "center",
            }}
          />
        </div>

        <div className="dialog-meta-header">
          <span className="project-category-badge">{project.category}</span>
          <span className="dialog-kind-badge">{project.kind}</span>
          <span
            className={`cover-note ${
              project.coverType === "screenshot"
                ? "is-screenshot"
                : project.coverType === "illustrative"
                ? "is-illustrative"
                : ""
            }`}
          >
            {project.coverType === "screenshot"
              ? "Verified application screenshot"
              : project.coverType === "illustrative"
              ? "Illustrative cover · not a screenshot"
              : "Concept artwork · not a screenshot"}
          </span>
        </div>

        <h2 id="dialog-title">{project.name}</h2>
        <p className="dialog-overview">{project.overview || project.description}</p>

        {project.features && project.features.length > 0 && (
          <section className="dialog-section">
            <h3>Key Features</h3>
            <ul>
              {project.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="dialog-section">
          <h3>Technologies Used</h3>
          <ul className="technology-list">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        {project.challenges && project.challenges.length > 0 && (
          <section className="dialog-section">
            <h3>Key Challenge & Solution</h3>
            <p className="dialog-muted">{project.challenges.join(" ")}</p>
          </section>
        )}

        <div className="dialog-actions">
          {project.repository && (
            <a
              className="button primary"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Repository <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

function SectionHeading({ eyebrow, title, accent, intro, id }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow reveal">
          {eyebrow} <i className="eyebrow-line" />
        </p>
        <h2 id={id} className="reveal" style={{ "--order": 1 }}>
          {title}
          <br />
          <span>{accent}</span>
        </h2>
      </div>
      <p className="section-intro reveal" style={{ "--order": 2 }}>
        {intro}
      </p>
    </div>
  );
}

function FeaturedProjects({ onViewAll, onSelectProject }) {
  const featured = useMemo(
    () => projects.filter((project) => project.featured),
    []
  );

  const [viewMode, setViewMode] = useState("showcase"); // 'showcase' | 'grid'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Responsive cardsPerView calculation
  useEffect(() => {
    const updateCardsPerView = () => {
      const w = window.innerWidth;
      if (w < 720) {
        setCardsPerView(1);
      } else if (w < 1100) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, featured.length - cardsPerView);

  // Clamp currentIndex if window resizes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Autoplay timer with pause on hover/focus and prefers-reduced-motion check
  useEffect(() => {
    if (viewMode !== "showcase" || !isAutoPlay || isHovered || isFocused) return undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const interval = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [viewMode, isAutoPlay, isHovered, isFocused, maxIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
  };

  return (
    <section
      className="section-wrap projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <SectionHeading
        eyebrow="Selected work"
        title="Projects with"
        accent="a purpose."
        intro="A curated selection of practical applications, internship capstones, and full-stack systems."
        id="projects-title"
      />

      <div className="showcase-header-bar reveal" style={{ "--order": 1 }}>
        <div className="showcase-mode-group">
          <span className="showcase-pill-tag">
            <Sparkles size={13} className="sparkle-icon" /> Featured Highlights ({featured.length})
          </span>
          <div className="mode-toggle" role="radiogroup" aria-label="Projects layout mode">
            <button
              type="button"
              role="radio"
              aria-checked={viewMode === "showcase"}
              className={`mode-btn ${viewMode === "showcase" ? "is-active" : ""}`}
              onClick={() => setViewMode("showcase")}
              title="Show interactive motion carousel"
            >
              <SlidersHorizontal size={13} />
              <span>Showcase</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={viewMode === "grid"}
              className={`mode-btn ${viewMode === "grid" ? "is-active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Show standard grid layout"
            >
              <Grid size={13} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {viewMode === "showcase" && (
          <div className="showcase-controls">
            <button
              type="button"
              className="showcase-control-btn"
              onClick={() => setIsAutoPlay((p) => !p)}
              aria-label={isAutoPlay ? "Pause slideshow autoplay" : "Start slideshow autoplay"}
              title={isAutoPlay ? "Pause auto-advance" : "Resume auto-advance"}
            >
              {isAutoPlay ? <Pause size={14} /> : <Play size={14} />}
            </button>

            <button
              type="button"
              className="showcase-control-btn"
              onClick={handlePrev}
              aria-label="Previous featured projects"
              title="Previous project"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="showcase-counter" aria-live="polite">
              <strong>{String(currentIndex + 1).padStart(2, "0")}</strong> / {String(maxIndex + 1).padStart(2, "0")}
            </span>

            <button
              type="button"
              className="showcase-control-btn"
              onClick={handleNext}
              aria-label="Next featured projects"
              title="Next project"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {viewMode === "showcase" ? (
        <div
          className="showcase-viewport reveal"
          style={{ "--order": 2 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="showcase-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
            }}
          >
            {featured.map((project, index) => (
              <div
                key={project.id}
                className="showcase-slide"
                style={{ flex: `0 0 calc(100% / ${cardsPerView})` }}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  onDetails={onSelectProject}
                />
              </div>
            ))}
          </div>

          <div className="showcase-indicators" role="tablist" aria-label="Showcase slide indicators">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={currentIndex === idx}
                aria-label={`Go to slide ${idx + 1}`}
                className={`showcase-dot ${currentIndex === idx ? "is-active" : ""}`}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>

          {isAutoPlay && !isHovered && !isFocused && (
            <div className="showcase-progress-wrap" aria-hidden="true">
              <div key={currentIndex} className="showcase-progress-bar" />
            </div>
          )}
        </div>
      ) : (
        <div className="projects-grid reveal" style={{ "--order": 2 }}>
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onDetails={onSelectProject}
            />
          ))}
        </div>
      )}

      <div className="featured-bottom-action reveal" style={{ "--order": 3 }}>
        <button
          className="button secondary view-all-projects-btn"
          type="button"
          onClick={onViewAll}
        >
          <span>View All Projects ({projects.length})</span>
          <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}

function AllProjectsView({ onBackHome, onSelectProject }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchCat =
        selectedCategory === "All" ||
        project.category === selectedCategory ||
        project.kind.toLowerCase().includes(selectedCategory.toLowerCase());

      const haystack = `${project.name} ${project.description} ${project.kind} ${project.technologies.join(
        " "
      )}`.toLowerCase();

      return matchCat && (!q || haystack.includes(q));
    });
  }, [query, selectedCategory]);

  return (
    <section
      className="section-wrap projects-section all-projects-page"
      id="all-projects"
      aria-labelledby="all-projects-title"
    >
      <button
        className="back-home-link"
        type="button"
        onClick={onBackHome}
      >
        ← Back to portfolio home
      </button>

      <SectionHeading
        eyebrow="Complete collection"
        title="All the"
        accent="work."
        intro={`${projects.length} verified projects, including full-stack web applications, internship tasks, and utilities.`}
        id="all-projects-title"
      />

      <div className="project-filter-toolbar reveal" style={{ "--order": 0 }}>
        <div className="project-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, description, or technology…"
            aria-label="Search all projects"
          />
          {query && (
            <button
              className="clear-search"
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div
          className="category-pill-group"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill ${
                selectedCategory === cat ? "is-selected" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="results-count-bar">
        <p className="results-count" aria-live="polite">
          Showing <strong>{filtered.length}</strong> of {projects.length} projects
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="projects-grid">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onDetails={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <p>No projects match “{query}” in the {selectedCategory} category.</p>
          <button
            className="button secondary"
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}

// Clean, Premium Code Emblem Image (using user's verified programming.jpg)
function AboutImageCard() {
  return (
    <div className="about-image-frame">
      <img
        src="/images/programming.jpg"
        alt="Sai Kumar - Programmer & Developer Emblem"
        className="about-image"
        loading="lazy"
      />
    </div>
  );
}

function About() {
  return (
    <section
      className="about-section section-wrap"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-visual reveal" style={{ "--order": 0 }}>
        <AboutImageCard />
      </div>

      <div className="about-copy">
        <p className="eyebrow reveal" style={{ "--order": 0 }}>
          About Me <i className="eyebrow-line" />
        </p>
        <h2 id="about-title" className="reveal" style={{ "--order": 1 }}>
          Turning ideas into<br />
          <span>practical experiences.</span>
        </h2>
        <p className="reveal" style={{ "--order": 2 }}>
          I'm Sai Kumar, a Computer Science and Engineering student who enjoys turning ideas into practical digital experiences. I began with the fundamentals of web development and gradually moved into building projects that combine thoughtful interfaces with useful functionality.
        </p>
        <p className="reveal" style={{ "--order": 3 }}>
          Through personal projects and internship assignments, I've explored e-commerce experiences, task management tools, weather applications, educational websites, and full-stack platforms. These projects have helped me understand how frontend interfaces, backend logic, APIs, and databases work together.
        </p>
        <p className="reveal" style={{ "--order": 4 }}>
          My current interests include full-stack web development, responsive UI design, backend APIs, database integration, and AI-assisted development workflows. I use AI coding tools to explore ideas, troubleshoot problems, and speed up development while continuing to understand and improve the code I build.
        </p>
        <p className="reveal" style={{ "--order": 5 }}>
          I'm motivated by the process of learning through building. My long-term ambition is to create useful products, solve real problems, and eventually build my own startup.
        </p>
      </div>
    </section>
  );
}

// Transformed, Highly Engaging Skills Section
function Skills() {
  const [activeTab, setActiveTab] = useState("All");

  const skillTabs = ["All", ...skillCategories.map((g) => g.category)];

  const displayedSkills = useMemo(() => {
    if (activeTab === "All") {
      return skillCategories.flatMap((g) =>
        g.skills.map((s) => ({ ...s, category: g.category }))
      );
    }
    const group = skillCategories.find((g) => g.category === activeTab);
    return group
      ? group.skills.map((s) => ({ ...s, category: group.category }))
      : [];
  }, [activeTab]);

  return (
    <section
      className="skills-section section-wrap"
      id="skills"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        eyebrow="Technical toolkit"
        title="Skills &"
        accent="technologies."
        intro="A practical mix of modern web technologies, backend frameworks, and visual engineering."
        id="skills-title"
      />

      {/* Category Filter Tabs */}
      <div className="skills-tab-bar reveal" style={{ "--order": 0 }}>
        {skillTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`skills-tab-btn ${activeTab === tab ? "is-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Vibrant, Interactive Skills Grid */}
      <div className="skills-interactive-grid reveal" style={{ "--order": 1 }}>
        {displayedSkills.map((skill, index) => (
          <div
            className="modern-skill-card reveal"
            key={skill.name}
            tabIndex={0}
            style={{ "--order": (index % 8) * 0.5 }}
          >
            <div className="skill-card-top">
              <span className="skill-brand-icon">
                <BrandIcon name={skill.name} />
              </span>
              <span className="skill-cat-badge">{skill.category}</span>
            </div>
            <div className="skill-card-info">
              <h4>{skill.name}</h4>
              <p>{skill.tag}</p>
            </div>
            <div className="skill-card-indicator" />
          </div>
        ))}
      </div>

      {/* Core Strengths Strip */}
      <div className="skills-highlight-strip reveal" style={{ "--order": 2 }}>
        <div className="strip-item">
          <span className="strip-icon">⚡</span>
          <div>
            <strong>Modern Web Stack</strong>
            <p>React 19, ES6+, Responsive CSS</p>
          </div>
        </div>
        <div className="strip-item">
          <span className="strip-icon">🔗</span>
          <div>
            <strong>Full-Stack APIs</strong>
            <p>Node.js, Express & REST Services</p>
          </div>
        </div>
        <div className="strip-item">
          <span className="strip-icon">🗄</span>
          <div>
            <strong>Structured Storage</strong>
            <p>MongoDB & Relational Databases</p>
          </div>
        </div>
        <div className="strip-item">
          <span className="strip-icon">🚀</span>
          <div>
            <strong>Startup Mindset</strong>
            <p>Practical Products & Fast Prototyping</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      className="contact-section section-wrap"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-top">
        <p className="eyebrow reveal">
          Get in touch <i className="eyebrow-line" />
        </p>
        <h2 id="contact-title" className="reveal" style={{ "--order": 1 }}>
          Let’s build<br />
          something <span>meaningful.</span>
        </h2>
        <p className="contact-intro reveal" style={{ "--order": 2 }}>
          Have a project idea, collaboration opportunity, or just want to connect? I’d love to hear from you.
        </p>
        <a
          className="contact-email reveal"
          style={{ "--order": 3 }}
          href="mailto:saikumarar3ww@gmail.com"
        >
          <span>
            <Mail size={18} /> saikumarar3ww@gmail.com
          </span>
          <ArrowUpRight size={20} />
        </a>
      </div>

      <div className="contact-aside reveal" style={{ "--order": 1 }}>
        <p>Find me around the web</p>
        <a
          href="https://github.com/sai15-code"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} /> GitHub <ArrowUpRight size={15} />
        </a>
        <a
          href="https://www.linkedin.com/in/sai-kumar-9047a9384/"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} />
        </a>
        <div className="contact-location-info">
          <MapPin size={16} /> Tamil Nadu, India
        </div>
        <span className="availability">
          <i className="status-dot" /> Open to meaningful collaborations
        </span>
      </div>
    </section>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner reveal">
        <a
          className="footer-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home", "home");
          }}
        >
          Sai Kumar<span>.</span>
        </a>
        <p>Designed and built with care.</p>
        <a
          className="back-to-top"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top <ArrowUpRight size={14} />
        </a>
        <span className="footer-copy">© {new Date().getFullYear()} Sai Kumar</span>
      </div>
    </footer>
  );
}

function useScrollEffects(currentView) {
  // Sticky header background transition
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const updateHeader = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  // IntersectionObserver for scroll reveals with MutationObserver support for dynamic filters
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );

    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));
    };

    observeAll();

    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [currentView]);

  // Active section indicator in navbar
  useEffect(() => {
    if (currentView !== "home") return undefined;
    const links = [...document.querySelectorAll(".nav-links a")];
    const targets = links
      .map((link) => (link.hash ? document.querySelector(link.hash) : null))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.removeAttribute("aria-current"));
          const activeLink = links.find(
            (link) => link.hash === `#${entry.target.id}`
          );
          if (activeLink) {
            activeLink.setAttribute("aria-current", "location");
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [currentView]);
}

export default function App() {
  const initialView =
    window.location.pathname.replace(/\/$/, "") === "/projects" ||
    window.location.hash === "#all-projects"
      ? "all-projects"
      : "home";

  const [currentView, setCurrentView] = useState(initialView);
  const [selectedProject, setSelectedProject] = useState(null);

  useScrollEffects(currentView);

  const handleNavigate = (view, anchor = null) => {
    setCurrentView(view);
    if (view === "all-projects") {
      window.history.pushState(null, "", "#all-projects");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.history.pushState(null, "", "/");
      if (anchor) {
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            const headerOffset = 80;
            const elementPosition = el.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar currentView={currentView} onNavigate={handleNavigate} />
      <main id="main-content">
        {currentView === "all-projects" ? (
          <AllProjectsView
            onBackHome={() => handleNavigate("home", "projects")}
            onSelectProject={setSelectedProject}
          />
        ) : (
          <>
            <Hero
              onExploreWork={() => {
                const el = document.getElementById("projects");
                if (el) {
                  const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - 80;
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
              }}
              onGetInTouch={() => {
                const el = document.getElementById("contact");
                if (el) {
                  const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - 80;
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
              }}
            />
            <FeaturedProjects
              onViewAll={() => handleNavigate("all-projects")}
              onSelectProject={setSelectedProject}
            />
            <About />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
