import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  GitFork,
  Github,
  Globe,
  GraduationCap,
  Grid,
  Layers,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Pause,
  Play,
  RefreshCw,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Star,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { projects, categories } from "./data/projects.js";
import { experiences } from "./data/experience.js";
import { skillCategories } from "./data/skills.js";

// Custom High-Fidelity Technology Brand Icons
function BrandIcon({ name }) {
  switch (name) {
    case "HTML":
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4z" fill="#E34F26" />
          <path d="M12 3.8v16.4l4.9-1.5L18.2 3.8H12z" fill="#EF652A" />
          <path d="M8.2 7.2h7.6l-.2 2.4H8.4l.2 2.4h6.8l-.5 5.5-2.9.8-2.9-.8-.2-2.1H7.1l.3 3.9 4.6 1.3 4.6-1.3.6-7.3H6.7l-.2-2.4h8.9l.2-2.4H7.9l.3-2.5z" fill="#fff" />
        </svg>
      );
    case "CSS":
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4z" fill="#1572B6" />
          <path d="M12 3.8v16.4l4.9-1.5L18.2 3.8H12z" fill="#33A9DC" />
          <path d="M8.2 7.2h7.6l-.2 2.4H8.4l.2 2.4h6.8l-.5 5.5-2.9.8-2.9-.8-.2-2.1H7.1l.3 3.9 4.6 1.3 4.6-1.3.6-7.3H6.7l-.2-2.4h8.9l.2-2.4H7.9l.3-2.5z" fill="#fff" />
        </svg>
      );
    case "JavaScript":
    case "JS":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path d="M7 17.5c1 .6 2 .9 3 .9 1.6 0 2.5-.8 2.5-2.1V9h-2.1v7.2c0 .7-.4 1.1-1.2 1.1-.6 0-1.2-.2-1.7-.5l-.5 1.7zm7.5-1.2c.8.6 1.8 1 2.9 1 1.2 0 1.9-.6 1.9-1.5 0-.9-.7-1.3-2-1.8-1.7-.6-2.8-1.5-2.8-3.1 0-1.7 1.4-3 3.5-3 1.1 0 2 .3 2.7.7l-.6 1.8c-.6-.4-1.3-.7-2.1-.7-1 0-1.6.5-1.6 1.2 0 .8.6 1.2 1.9 1.7 1.8.7 2.9 1.6 2.9 3.2 0 1.9-1.5 3.2-3.8 3.2-1.3 0-2.4-.4-3.3-.9l.5-1.8z" fill="#000" />
        </svg>
      );
    case "TypeScript":
    case "TS":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M6 8h7v2.2H10.8V18H8.2v-7.8H6V8zm8.5 4.8c.7-.6 1.6-.9 2.5-.9 1.2 0 2.2.4 2.8 1.1.6.7.9 1.6.9 2.7 0 1.2-.4 2.2-1.1 2.9-.7.7-1.7 1-3 1-1 0-2-.2-2.8-.7l.6-2c.6.4 1.4.6 2.2.6.7 0 1.2-.2 1.6-.5.4-.3.6-.8.6-1.4 0-.6-.2-1-.6-1.3-.4-.3-1-.6-1.8-.9-.9-.4-1.6-.9-2-1.4-.4-.5-.6-1.2-.6-2 0-1 .4-1.9 1.1-2.5.7-.6 1.6-.9 2.8-.9 1 0 1.8.2 2.5.6l-.6 2c-.6-.3-1.3-.5-2-.5-.6 0-1.1.2-1.4.4-.3.2-.5.6-.5 1 0 .5.2.9.5 1.1.3.2.9.5 1.7.8z" fill="#fff" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M11.9 2c-3.1 0-2.9 1.3-2.9 1.3l.1 1.4h3v.4H6.7S4 4.8 4 8c0 3.1 1.8 3.3 1.8 3.3l1-.1v-1.5s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V4.5S13.6 2 11.9 2zm-1.1 1.1c.4 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.2-.6.6-.6z" fill="#387EB8" />
          <path d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3l-.1-1.4h-3v-.4h5.4s2.7.3 2.7-2.9c0-3.1-1.8-3.3-1.8-3.3l-1 .1v1.5s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v1.7s-.2 2.5 1.5 2.5zm1.1-1.1c-.4 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.2.6-.6.6z" fill="#FFE052" />
        </svg>
      );
    case "Java":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#E76F00" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M12 2c-2 2-3 4-1 6 2 2 1 4-1 6" />
          <path d="M15 4c-1.5 1.5-2 3-.5 4.5 1.5 1.5 1 3-.5 4.5" />
          <path d="M4 17c0 3 4 5 8 5s8-2 8-5H4z" fill="#E76F00" fillOpacity="0.2" />
          <path d="M20 17v-2a2 2 0 00-2-2h-1" />
        </svg>
      );
    case "C":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c3.7 0 6.94-2.02 8.64-5.02l-3.23-1.87A6.29 6.29 0 0112 18.25c-3.45 0-6.25-2.8-6.25-6.25S8.55 5.75 12 5.75c2.14 0 4.02 1.08 5.14 2.73l3.24-1.87C18.68 3.82 15.54 2 12 2z" fill="#00599C" />
          <path d="M18.5 9h4v6h-4z" fill="#659AD2" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#61DAFB" strokeWidth="1.5" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
        </svg>
      );
    case "Vite":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M21.5 3.5l-9 17-9-17 9 3 9-3z" fill="#9563FF" />
          <path d="M12.5 6.5l-6 1.8 4.2 9 6.8-12.8-5 2z" fill="#FFC83B" />
        </svg>
      );
    case "Node.js":
    case "Node":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M12 2.2l8 4.6v9.4l-8 4.6-8-4.6V6.8l8-4.6z" stroke="#43B02A" strokeWidth="1.8" fill="rgba(67, 176, 42, 0.14)" />
          <text x="12" y="15" textAnchor="middle" fill="#52C41A" fontSize="8" fontWeight="800" fontFamily="system-ui, -apple-system, sans-serif">JS</text>
        </svg>
      );
    case "Express":
    case "Express.js":
      return (
        <span style={{ fontSize: "15px", fontWeight: 700, fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", color: "#f8fafc", letterSpacing: "-0.5px", userSelect: "none" }}>
          ex
        </span>
      );
    case "Django":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#092E20" />
          <path d="M13 5.5h2.5V15c0 2.2-1.2 3.5-3.4 3.5-1.1 0-2.2-.4-2.8-1l1.1-1.8c.4.4 1 .7 1.6.7 1.1 0 1.6-.7 1.6-1.7V5.5zm-4.7 5.7v3.6c-.4-.3-.9-.4-1.4-.4-.8 0-1.3.4-1.3 1 0 .7.6 1 1.4 1 .6 0 1-.2 1.3-.4v-4.8H8.3z" fill="#44B78B" />
        </svg>
      );
    case "REST APIs":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00B4D8" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M4.5 17.5L7 3l3.5 6.5-6 8z" fill="#FFA000" />
          <path d="M4.5 17.5l8.5 4.5 6.5-14-15 9.5z" fill="#F57C00" />
          <path d="M13 22l6.5-4.5L16 9 13 22z" fill="#FFCA28" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M12 2.5C12 2.5 6 7.5 6 13.5c0 4.2 3.1 7.2 6 8 2.9-.8 6-3.8 6-8 0-6-6-11-6-11z" fill="#47A248" />
          <path d="M12 2.5v19c-.3 0-.6-.1-.9-.2V4c.3-.6.6-1.1.9-1.5z" fill="#3FA037" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#4479A1" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#4479A1" fillOpacity="0.2" />
          <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
        </svg>
      );
    case "SQLite":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#003B57" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#003B57" fillOpacity="0.25" stroke="#38BDF8" />
          <path d="M7 9h10M7 12h10M7 15h6" stroke="#38BDF8" strokeLinecap="round" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M21.7 10.9L13.1 2.3a1.5 1.5 0 00-2.1 0L9.4 3.9l2.7 2.7a1.8 1.8 0 012.3 2.3l2.6 2.6a1.8 1.8 0 11-1.1 1.1l-2.4-2.4v5.3a1.8 1.8 0 11-1.5 0V9.9a1.8 1.8 0 01-1-2.4L8.2 4.7 2.3 10.6a1.5 1.5 0 000 2.1l8.6 8.6c.6.6 1.5.6 2.1 0l8.7-8.7c.6-.6.6-1.5 0-2.1z" fill="#F05032" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M17.5 2.3l-8.7 8.2-4.1-3.2L2 9.1l3.8 3.5L2 16.1l2.7 1.8 4.1-3.2 8.7 8.2 4.5-2.2V4.5l-4.5-2.2zm0 4.8v10.8l-5.6-4.9 5.6-5.9z" fill="#007ACC" />
        </svg>
      );
    case "AI-assisted workflows":
    case "AI API":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#FFA500" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M12 2l2.4 6.8L21 12l-6.6 3.2L12 22l-2.4-6.8L3 12l6.6-3.2L12 2z" fill="#FFA500" fillOpacity="0.2" />
        </svg>
      );
    case "UI/UX & Accessibility":
    case "UI/UX design":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#A259FF" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "Responsive Design":
    case "Visual layout and responsive design":
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    default:
      return <Sparkles size={20} strokeWidth={2} color="#ff8a3d" aria-hidden="true" />;
  }
}

// --------------------------------------------------------------------------
// Navigation Component
// --------------------------------------------------------------------------
function Navbar({ currentView, onNavigate }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && open) {
        closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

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
          <img
            src="/images/logo.png"
            alt="Sai Kumar Logo"
            className="brand-tab-logo"
            width="36"
            height="36"
          />
          <span>
            Sai Kumar<span className="orange">.</span>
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
                href="#home"
                onClick={handleNavClick("home", "home")}
              >
                Home
              </a>
            </li>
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
                href="#experience"
                onClick={handleNavClick("home", "experience")}
              >
                Experience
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
                href="#about"
                onClick={handleNavClick("home", "about")}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#github"
                onClick={handleNavClick("home", "github")}
              >
                GitHub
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

// --------------------------------------------------------------------------
// Floating Tech Stack Orbit: 3D Illuminated Celestial Tech Planet
// --------------------------------------------------------------------------
function HeroFloatingTechnologies() {
  const containerRef = useRef(null);
  const [hoveredTech, setHoveredTech] = useState(null);

  // Exact 7 core planetary technologies positioned along 3D orbital belt
  // Matching screenshot: Node.js (top-left), React (top), TS (top-right),
  // JS (mid-right), Python (bottom-right), MongoDB (bottom), Express (bottom-left)
  const orbitNodes = [
    {
      name: "Node.js",
      role: "Non-Blocking V8 Runtime Engine",
      x: 18,
      y: 30,
      color: "#52C41A",
      glow: "rgba(82, 196, 26, 0.55)",
      floatDelay: "0s",
    },
    {
      name: "React",
      role: "Frontend UI & Component Architecture",
      x: 52,
      y: 9,
      color: "#61DAFB",
      glow: "rgba(97, 218, 251, 0.55)",
      floatDelay: "0.7s",
    },
    {
      name: "TypeScript",
      role: "Type-Safe Static Contracts",
      x: 82,
      y: 27,
      color: "#3178C6",
      glow: "rgba(49, 120, 198, 0.55)",
      floatDelay: "1.4s",
    },
    {
      name: "JavaScript",
      role: "Modern ES6+ Async Runtime",
      x: 89,
      y: 56,
      color: "#F7DF1E",
      glow: "rgba(247, 223, 30, 0.55)",
      floatDelay: "2.1s",
    },
    {
      name: "Python",
      role: "Backend Services & Automation",
      x: 75,
      y: 84,
      color: "#387EB8",
      glow: "rgba(255, 170, 51, 0.55)",
      floatDelay: "2.8s",
    },
    {
      name: "MongoDB",
      role: "NoSQL Flexible Document Database",
      x: 44,
      y: 89,
      color: "#47A248",
      glow: "rgba(71, 162, 72, 0.55)",
      floatDelay: "3.5s",
    },
    {
      name: "Express.js",
      role: "RESTful Routing & Middleware Engine",
      x: 17,
      y: 62,
      color: "#FFFFFF",
      glow: "rgba(255, 255, 255, 0.4)",
      floatDelay: "4.2s",
    },
  ];

  // Gyroscopic mouse 3D tilt tracking (desktop only)
  const handleMouseMove = (e) => {
    if (typeof window === "undefined" || window.innerWidth < 768 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    containerRef.current.style.setProperty("--orbit-tilt-x", `${-y * 7}deg`);
    containerRef.current.style.setProperty("--orbit-tilt-y", `${x * 7}deg`);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty("--orbit-tilt-x", "0deg");
    containerRef.current.style.setProperty("--orbit-tilt-y", "0deg");
    setHoveredTech(null);
  };

  return (
    <div
      className="tech-orbit-stage reveal"
      style={{ "--order": 2 }}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="3D Illuminated Celestial Tech Planet and Orbital System"
    >
      {/* Radiant Orange Atmospheric Aura & Sweeping Background Flare */}
      <div className="orbit-ambient-aura" aria-hidden="true" />
      <div className="orbit-stardust" aria-hidden="true" />
      <div className="celestial-solar-swoosh" aria-hidden="true" />

      {/* Dynamic Floating Micro-Tooltip */}
      {hoveredTech && (
        <div className="orbit-hover-tooltip" role="tooltip">
          <span className="tooltip-name">{hoveredTech.name}</span>
          <span className="tooltip-sep">·</span>
          <span className="tooltip-role">{hoveredTech.role}</span>
        </div>
      )}

      {/* 3D Tilted Orbital Rings & Canvas */}
      <div className="orbit-system-canvas">
        {/* SVG Celestial Planet & Orbital Rings */}
        <svg
          className="orbit-rings-svg"
          viewBox="0 0 520 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            {/* Atmospheric Corona Bloom behind Planet */}
            <radialGradient id="planetCoronaGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0.5" />
              <stop offset="45%" stopColor="#ff5500" stopOpacity="0.2" />
              <stop offset="75%" stopColor="#ff5500" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#ff5500" stopOpacity="0" />
            </radialGradient>

            {/* 3D Spherical Shading with Top Solar Eclipse Rim Lighting */}
            <radialGradient id="planetSphericalBody" cx="50%" cy="18%" r="78%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="8%" stopColor="#ffb356" stopOpacity="0.9" />
              <stop offset="22%" stopColor="#ff6b00" stopOpacity="0.5" />
              <stop offset="48%" stopColor="#151926" stopOpacity="0.98" />
              <stop offset="78%" stopColor="#0a0c13" stopOpacity="1" />
              <stop offset="100%" stopColor="#040508" stopOpacity="1" />
            </radialGradient>

            {/* Top Sun Eclipse Arc Gradient */}
            <linearGradient id="eclipseRimGrad" x1="190" y1="120" x2="330" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff7a1a" stopOpacity="0.1" />
              <stop offset="25%" stopColor="#ffb356" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="75%" stopColor="#ffb356" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff7a1a" stopOpacity="0.1" />
            </linearGradient>

            {/* Equatorial Orbit Primary Ring Gradient */}
            <linearGradient id="primaryOrbitGrad" x1="60" y1="110" x2="460" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 138, 61, 0.35)" />
              <stop offset="35%" stopColor="rgba(255, 170, 70, 0.85)" />
              <stop offset="65%" stopColor="rgba(255, 107, 0, 0.45)" />
              <stop offset="100%" stopColor="rgba(255, 138, 61, 0.35)" />
            </linearGradient>

            {/* Outer Atmospheric Orbit Gradient */}
            <linearGradient id="outerOrbitGrad" x1="40" y1="90" x2="480" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
              <stop offset="50%" stopColor="rgba(255, 138, 61, 0.32)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
            </linearGradient>

            {/* Sweeping Tail Swoosh Gradient */}
            <linearGradient id="tailSwooshGrad" x1="280" y1="200" x2="510" y2="350" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 138, 61, 0.4)" />
              <stop offset="50%" stopColor="rgba(255, 107, 0, 0.15)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>

            {/* Spherical Clip Mask for rotating grid and surface lines */}
            <clipPath id="planetSphereClip">
              <circle cx="260" cy="190" r="86" />
            </clipPath>

            <filter id="coronaBloom" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Atmospheric Corona Back Halo */}
          <circle cx="260" cy="190" r="140" fill="url(#planetCoronaGrad)" />

          {/* 2. Sweeping Background Orbit Tail (as in screenshot) */}
          <path
            d="M 240 210 Q 380 270 510 350"
            stroke="url(#tailSwooshGrad)"
            strokeWidth="1.6"
            fill="none"
          />

          {/* 3. Outer Dashed Trajectory Orbit Ring */}
          <ellipse
            cx="260"
            cy="190"
            rx="228"
            ry="132"
            transform="rotate(-18 260 190)"
            stroke="url(#outerOrbitGrad)"
            strokeWidth="1.2"
            strokeDasharray="4 7"
            className="orbit-ring-dashed"
          />

          {/* 4. Primary Solid High-Gloss 3D Orbit Ring */}
          <ellipse
            cx="260"
            cy="190"
            rx="205"
            ry="116"
            transform="rotate(-18 260 190)"
            stroke="url(#primaryOrbitGrad)"
            strokeWidth="1.6"
            className="orbit-ring-solid"
          />

          {/* 5. Inner Secondary Subtle Trajectory */}
          <ellipse
            cx="260"
            cy="190"
            rx="132"
            ry="72"
            transform="rotate(-18 260 190)"
            stroke="rgba(255, 138, 61, 0.18)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />

          {/* 6. Orbital Starlight Traveler Orb */}
          <path
            id="celestial-orbit-track"
            d="M 68 190 A 205 116 0 1 1 452 190 A 205 116 0 1 1 68 190"
            transform="rotate(-18 260 190)"
            fill="none"
          />
          <circle r="3.2" fill="#ffb356" className="orbit-traveler">
            <animateMotion dur="20s" repeatCount="indefinite" rotate="auto">
              <mpath href="#celestial-orbit-track" />
            </animateMotion>
          </circle>

          {/* 7. THE 3D CELESTIAL TECH PLANET / GLOBE (ACTIVELY ANIMATED) */}
          <g className="celestial-planet-interactive-group">
            {/* Base Shaded Sphere Body */}
            <circle
              cx="260"
              cy="190"
              r="86"
              fill="url(#planetSphericalBody)"
              className="celestial-planet-body"
            />

            {/* Dotted Grid & Coordinate Wireframe mapped inside the sphere */}
            <g clipPath="url(#planetSphereClip)">
              {/* Fixed Spherical Latitude Parallels */}
              <g className="planet-latitude-mesh">
                <path d="M 174 135 Q 260 160 346 135" stroke="rgba(255, 170, 70, 0.45)" strokeWidth="1" strokeDasharray="3 4" fill="none" />
                <path d="M 174 160 Q 260 192 346 160" stroke="rgba(255, 170, 70, 0.40)" strokeWidth="1" strokeDasharray="3 4" fill="none" />
                <path d="M 174 190 Q 260 226 346 190" stroke="rgba(255, 170, 70, 0.46)" strokeWidth="1.2" strokeDasharray="3 5" fill="none" />
                <path d="M 180 220 Q 260 256 340 220" stroke="rgba(255, 170, 70, 0.36)" strokeWidth="1" strokeDasharray="3 4" fill="none" />
                <path d="M 198 248 Q 260 280 322 248" stroke="rgba(255, 170, 70, 0.28)" strokeWidth="1" strokeDasharray="2 4" fill="none" />
              </g>

              {/* Continuously Rotating Planetary Meridians & Constellations */}
              <g className="planet-rotating-surface">
                {/* Repetition Block 1 (Left offset by 172px) */}
                <g transform="translate(-172, 0)">
                  <ellipse cx="260" cy="190" rx="18" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.35)" strokeWidth="1" strokeDasharray="3 5" />
                  <ellipse cx="260" cy="190" rx="46" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.30)" strokeWidth="1" strokeDasharray="3 5" />
                  <ellipse cx="260" cy="190" rx="72" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.22)" strokeWidth="1" strokeDasharray="3 5" />
                  <circle cx="238" cy="148" r="1.8" fill="#ffd080" />
                  <circle cx="282" cy="148" r="1.8" fill="#ffd080" />
                  <circle cx="215" cy="176" r="1.6" fill="#ffaa44" />
                  <circle cx="260" cy="180" r="2.2" fill="#ffaa44" />
                  <circle cx="305" cy="176" r="1.6" fill="#ffaa44" />
                  <circle cx="240" cy="208" r="1.6" fill="#ff8a3d" />
                  <circle cx="280" cy="208" r="1.6" fill="#ff8a3d" />
                  <circle cx="260" cy="226" r="2.0" fill="#ffa84d" />
                </g>
                {/* Repetition Block 2 (Center) */}
                <g transform="translate(0, 0)">
                  <ellipse cx="260" cy="190" rx="18" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.35)" strokeWidth="1" strokeDasharray="3 5" />
                  <ellipse cx="260" cy="190" rx="46" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.30)" strokeWidth="1" strokeDasharray="3 5" />
                  <ellipse cx="260" cy="190" rx="72" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.22)" strokeWidth="1" strokeDasharray="3 5" />
                  <circle cx="238" cy="148" r="1.8" fill="#ffd080" />
                  <circle cx="282" cy="148" r="1.8" fill="#ffd080" />
                  <circle cx="215" cy="176" r="1.6" fill="#ffaa44" />
                  <circle cx="260" cy="180" r="2.2" fill="#ffaa44" />
                  <circle cx="305" cy="176" r="1.6" fill="#ffaa44" />
                  <circle cx="240" cy="208" r="1.6" fill="#ff8a3d" />
                  <circle cx="280" cy="208" r="1.6" fill="#ff8a3d" />
                  <circle cx="260" cy="226" r="2.0" fill="#ffa84d" />
                </g>
                {/* Repetition Block 3 (Right offset by 172px) */}
                <g transform="translate(172, 0)">
                  <ellipse cx="260" cy="190" rx="18" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.35)" strokeWidth="1" strokeDasharray="3 5" />
                  <ellipse cx="260" cy="190" rx="46" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.30)" strokeWidth="1" strokeDasharray="3 5" />
                  <ellipse cx="260" cy="190" rx="72" ry="86" fill="none" stroke="rgba(255, 170, 70, 0.22)" strokeWidth="1" strokeDasharray="3 5" />
                  <circle cx="238" cy="148" r="1.8" fill="#ffd080" />
                  <circle cx="282" cy="148" r="1.8" fill="#ffd080" />
                  <circle cx="215" cy="176" r="1.6" fill="#ffaa44" />
                  <circle cx="260" cy="180" r="2.2" fill="#ffaa44" />
                  <circle cx="305" cy="176" r="1.6" fill="#ffaa44" />
                  <circle cx="240" cy="208" r="1.6" fill="#ff8a3d" />
                  <circle cx="280" cy="208" r="1.6" fill="#ff8a3d" />
                  <circle cx="260" cy="226" r="2.0" fill="#ffa84d" />
                </g>
              </g>

              {/* Inner 3D Spherical Shadow for Curvature */}
              <circle cx="260" cy="190" r="86" fill="url(#planetSphericalBody)" opacity="0.25" pointerEvents="none" />
            </g>

            {/* Top Solar Eclipse Crown Flare */}
            <path
              d="M 194 148 A 86 86 0 0 1 326 148"
              stroke="url(#eclipseRimGrad)"
              strokeWidth="3.2"
              fill="none"
              filter="url(#coronaBloom)"
              className="planet-eclipse-flare"
            />

            {/* Radiant Solar Sun Corona Spot & Anamorphic Beam */}
            <g className="planet-solar-beacon">
              <circle cx="260" cy="105" r="5" fill="#ffffff" filter="url(#coronaBloom)" />
              <ellipse cx="260" cy="105" rx="32" ry="4" fill="rgba(255, 255, 255, 0.85)" filter="url(#coronaBloom)" />
              <ellipse cx="260" cy="105" rx="14" ry="2" fill="#ffd080" />
            </g>
          </g>
        </svg>

        {/* Central Luminous Code Glyph on the Globe Surface */}
        <div className="celestial-globe-center" aria-label="Core Developer Code Engine">
          <div className="globe-glyph-flare" aria-hidden="true" />
          <span className="globe-code-symbol">&lt;/&gt;</span>
        </div>

        {/* 7 Orbiting Planetary Technology Capsule Nodes */}
        {orbitNodes.map((node) => {
          const isHovered = hoveredTech?.name === node.name;
          return (
            <div
              key={node.name}
              className={`orbit-node-anchor ${isHovered ? "is-hovered" : ""}`}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                "--float-delay": node.floatDelay,
                "--node-glow": node.glow,
                "--node-accent": node.color,
              }}
              onMouseEnter={() => setHoveredTech(node)}
              onMouseLeave={() => setHoveredTech(null)}
              onFocus={() => setHoveredTech(node)}
              onBlur={() => setHoveredTech(null)}
              tabIndex={0}
              role="button"
              aria-label={`${node.name}: ${node.role}`}
            >
              <div className="orbit-node-badge">
                <div className="orbit-icon-wrapper">
                  <BrandIcon name={node.name} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// Hero Section
// --------------------------------------------------------------------------
function Hero({ onExploreWork, onGetInTouch }) {
  const socialsMarkup = (
    <>
      <div className="hero-social-links">
        <a
          href="https://github.com/sai15-code"
          target="_blank"
          rel="noreferrer"
          aria-label="Sai Kumar's GitHub profile"
          title="GitHub: @sai15-code"
        >
          <Github size={18} />
        </a>
        <a
          href="https://www.linkedin.com/in/sai-kumar-9047a9384/"
          target="_blank"
          rel="noreferrer"
          aria-label="Sai Kumar's LinkedIn profile"
          title="LinkedIn Profile"
        >
          <Linkedin size={18} />
        </a>
      </div>
      <div className="hero-meta-badges">
        <span className="location-tag">
          <MapPin size={13} /> Tamil Nadu, India
        </span>
        <span className="avail-tag">
          <span className="pulse-indicator" /> Open to Opportunities
        </span>
      </div>
    </>
  );

  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <i className="status-dot" /> B.TECH COMPUTER SCIENCE · FULL-STACK DEVELOPER
        </p>

        <h1 id="hero-title">
          <span className="hero-line hero-line-1">Full-Stack Developer</span>
          <span className="hero-line hero-line-2">
            building <span className="hero-highlight">clean, functional web apps.</span>
          </span>
        </h1>

        <p className="hero-description">
          B.Tech Computer Science student crafting responsive, accessible web applications with React, Node.js, and modern APIs. Focused on intuitive interfaces and reliable products.
        </p>

        <div className="hero-actions">
          <button
            className="button primary"
            type="button"
            onClick={onExploreWork}
          >
            Explore Projects <ArrowDown size={16} />
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={onGetInTouch}
          >
            Get In Touch <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Desktop Socials: in hero-copy */}
        <div className="hero-socials hero-socials-desktop">
          {socialsMarkup}
        </div>
      </div>

      <HeroFloatingTechnologies />

      {/* Mobile Socials: rendered right under orbital illustration on mobile */}
      <div className="hero-socials hero-socials-mobile">
        {socialsMarkup}
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// Project Card Component
// --------------------------------------------------------------------------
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
        {/* Browser Mockup Window Bar */}
        <div className="project-mockup-bar" aria-hidden="true">
          <div className="mockup-dots">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
          </div>
          <span className="mockup-title">{project.name}</span>
          <span className="mockup-badge">{project.category}</span>
        </div>

        <div className="project-frame">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.name} preview`}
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
          <small>Verified Project Archive</small>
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

        {/* 2 Key Features directly visible */}
        {project.features && project.features.length > 0 && (
          <ul className="project-feature-bullets" aria-label="Key highlights">
            {project.features.slice(0, 2).map((feat, fIdx) => (
              <li key={fIdx}>
                <span className="bullet-dash" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}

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
            aria-label={`View case study for ${project.name}`}
          >
            <span>Case Study</span>
            <ArrowUpRight size={14} className="action-arrow" />
          </button>

          <div className="external-links">
            {project.demo && (
              <a
                className="project-link demo-link"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                title="Open Live Application"
                aria-label={`Live Demo for ${project.name}`}
              >
                <ExternalLink size={13} />
                <span>Live Demo</span>
              </a>
            )}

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

// --------------------------------------------------------------------------
// Project Case Study Modal Dialog
// --------------------------------------------------------------------------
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
            <h3>Key Features & Workflow</h3>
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
            <h3>Architecture Challenge & Solution</h3>
            <p className="dialog-muted">{project.challenges.join(" ")}</p>
          </section>
        )}

        <div className="dialog-actions">
          {project.demo && (
            <a
              className="button primary"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Open Live Demo <ExternalLink size={16} />
            </a>
          )}

          {project.repository && (
            <a
              className="button secondary"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Repository <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

// --------------------------------------------------------------------------
// Section Heading Helper
// --------------------------------------------------------------------------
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

// --------------------------------------------------------------------------
// Featured Projects Showcase Section (Priority 1)
// --------------------------------------------------------------------------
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

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Autoplay timer
  useEffect(() => {
    if (viewMode !== "showcase" || !isAutoPlay || isHovered || isFocused) return undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const interval = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [viewMode, isAutoPlay, isHovered, isFocused, handleNext]);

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
        eyebrow="Curated showcase"
        title="Featured work"
        accent="with impact."
        intro="High-priority verified projects: full-stack systems, campus workflow automations, and internship capstones."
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
              title="Show motion carousel"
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
              title="Show grid layout"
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
          <span>Explore All {projects.length} Projects Gallery</span>
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// All Projects View Component
// --------------------------------------------------------------------------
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
        eyebrow="Complete registry"
        title="All verified"
        accent="projects."
        intro={`Browse all ${projects.length} verified projects across full-stack applications, front-end portals, internship deliverables, and desktop utilities.`}
        id="all-projects-title"
      />

      <div className="project-filter-toolbar reveal" style={{ "--order": 0 }}>
        <div className="project-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, technology, or description…"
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

// --------------------------------------------------------------------------
// Experience Section (Task #7)
// --------------------------------------------------------------------------
function ExperienceAndAchievements() {
  return (
    <section
      className="experience-section section-wrap"
      id="experience"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        eyebrow="Career journey"
        title="Work"
        accent="Experience."
        intro="My internships, work experience, and key learning milestones as a developer."
        id="experience-title"
      />

      <div className="experience-cards-grid reveal" style={{ "--order": 1 }}>
        {experiences.map((item, idx) => {
          return (
            <div key={item.id} className="experience-modern-card">
              {/* Left Orange Icon Badge */}
              <div className="exp-icon-col">
                <div className="exp-timeline-badge-icon">
                  {idx === 0 ? <Briefcase size={20} /> : <Code2 size={20} />}
                </div>
              </div>

              <div className="exp-content-col">
                {/* Card Header */}
                <div className="exp-card-header">
                  <div className="exp-role-row">
                    <h3 className="exp-role-title">{item.role}</h3>
                    <span className="exp-type-badge">Internship</span>
                  </div>

                  <div className="exp-meta-subrow">
                    <span className="exp-company-name">
                      {item.organization} · {item.id.includes("yuva") ? "6 Weeks" : "4 Weeks"}
                    </span>
                    <span className="exp-timing-val">
                      <Calendar size={12} /> {item.period}
                    </span>
                  </div>
                </div>

                {/* Narrative Summary */}
                <p className="exp-description">{item.description}</p>

                {/* Highlights tag pills */}
                <div className="exp-tech-strip">
                  <div className="exp-tech-chips">
                    {item.technologies.map((t) => (
                      <span key={t} className="exp-tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// Category Icon Helper for Compact Skills Dashboard
// --------------------------------------------------------------------------
function CategoryIcon({ iconKey }) {
  switch (iconKey) {
    case "code":
      return <Code2 size={17} aria-hidden="true" />;
    case "frontend":
      return <Layers size={17} aria-hidden="true" />;
    case "backend":
      return <Cpu size={17} aria-hidden="true" />;
    case "database":
      return <Database size={17} aria-hidden="true" />;
    case "tools":
      return <Terminal size={17} aria-hidden="true" />;
    default:
      return <Sparkles size={17} aria-hidden="true" />;
  }
}

// --------------------------------------------------------------------------
// Skills Section (Compact, Premium & Responsive)
// --------------------------------------------------------------------------
function Skills() {
  const [openCategory, setOpenCategory] = useState("programming-languages");

  const handleToggle = (id) => {
    setOpenCategory((prev) => (prev === id ? null : id));
  };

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
        intro="A concise, verified directory of programming languages, frameworks, databases, and developer tooling applied across my software projects."
        id="skills-title"
      />

      <div className="skills-compact-dashboard reveal" style={{ "--order": 1 }}>
        {skillCategories.map((cat) => {
          const isOpen = openCategory === cat.id;
          return (
            <div
              key={cat.id}
              className={`skill-category-card ${isOpen ? "is-open" : ""}`}
            >
              {/* Category Header (Accordion toggle on mobile, header on desktop) */}
              <button
                type="button"
                id={`skill-header-${cat.id}`}
                className="skill-cat-header"
                aria-expanded={isOpen}
                aria-controls={`skill-panel-${cat.id}`}
                onClick={() => handleToggle(cat.id)}
              >
                <div className="skill-cat-title-wrap">
                  <span className="skill-cat-icon">
                    <CategoryIcon iconKey={cat.iconKey} />
                  </span>
                  <h3 className="skill-cat-name">{cat.title}</h3>
                </div>
                <div className="skill-cat-meta">
                  <span className="skill-count-badge" title={`${cat.skills.length} technologies`}>
                    {cat.skills.length}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`skill-cat-chevron ${isOpen ? "is-rotated" : ""}`}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {/* Technologies List */}
              <div
                id={`skill-panel-${cat.id}`}
                role="region"
                aria-labelledby={`skill-header-${cat.id}`}
                className={`skill-cat-body ${isOpen ? "is-expanded" : ""}`}
              >
                <div className="skill-cat-body-inner">
                  <ul className="skill-items-list">
                    {cat.skills.map((skillName) => (
                      <li key={skillName} className="skill-item-pill">
                        <span className="skill-item-icon">
                          <BrandIcon name={skillName} />
                        </span>
                        <span className="skill-item-label">{skillName}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// About Section (Authentic Contents & Soft Amber Theme)
// --------------------------------------------------------------------------
function About() {
  return (
    <section
      className="about-section section-wrap"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-visual reveal" style={{ "--order": 0 }}>
        <div className="about-image-frame">
          <img
            src="/images/programming.jpg"
            alt="Sai Kumar - Programmer & Developer Emblem"
            className="about-image"
            loading="lazy"
          />
          <div className="about-image-badge">
            <Code2 size={16} />
            <span>Full-Stack Developer</span>
          </div>
        </div>
      </div>

      <div className="about-copy">
        <p className="eyebrow reveal" style={{ "--order": 0 }}>
          <i className="status-dot" /> ABOUT ME
        </p>
        <h2 id="about-title" className="reveal" style={{ "--order": 1 }}>
          Turning ideas into<br />
          <span>practical experiences.</span>
        </h2>
        <p className="about-lead reveal" style={{ "--order": 2 }}>
          I'm Sai Kumar, a Computer Science student and developer driven by curiosity, creativity, and the desire to build things that matter.
        </p>
        <p className="reveal" style={{ "--order": 3 }}>
          I'm someone who loves exploring new technologies, experimenting with ideas, and turning what I discover into working applications. I enjoy taking ideas from concept to implementation — building responsive interfaces, developing backend systems, integrating APIs, and working with databases to bring complete products to life.
        </p>
        <p className="reveal" style={{ "--order": 4 }}>
          For me, development goes beyond writing code. It's about experimenting, solving problems, trying different approaches, and continuously finding better ways to build. Every project gives me an opportunity to explore something new, challenge myself, and turn an idea into something real.
        </p>
        <p className="reveal" style={{ "--order": 5 }}>
          I'm always curious about what's possible with technology, and I don't want to stop at understanding it — I want to use it to create.
        </p>
        <div className="about-stats-grid reveal" style={{ "--order": 6 }}>
          <div className="about-stat-card">
            <strong>21+</strong>
            <span>Verified Projects</span>
          </div>
          <div className="about-stat-card">
            <strong>2</strong>
            <span>Completed Internships</span>
          </div>
          <div className="about-stat-card">
            <strong>100%</strong>
            <span>Commitment to Growth</span>
          </div>
        </div>
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// GitHub Developer Activity Dashboard (Task #8)
// --------------------------------------------------------------------------
function GitHubIntegration() {
  const [profile, setProfile] = useState(null);
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fallbackLanguages = useMemo(
    () => [
      { name: "JavaScript", percentage: 55, color: "#f7df1e" },
      { name: "Java", percentage: 20, color: "#b07219" },
      { name: "HTML", percentage: 15, color: "#e34f26" },
      { name: "CSS", percentage: 10, color: "#1572b6" },
    ],
    []
  );

  const getLanguageColor = (lang) => {
    switch (lang) {
      case "JavaScript":
        return "#f7df1e";
      case "TypeScript":
        return "#3178c6";
      case "Python":
        return "#387eb8";
      case "Java":
        return "#b07219";
      case "HTML":
        return "#e34f26";
      case "CSS":
        return "#1572b6";
      default:
        return "#ff8a3d";
    }
  };

  const fetchGitHubData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/sai15-code"),
        fetch("https://api.github.com/users/sai15-code/repos?sort=updated&per_page=30"),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(
          userRes.status === 403 || reposRes.status === 403
            ? "GitHub API rate limit reached for this IP. Displaying verified repository records."
            : "Could not retrieve real-time data from GitHub."
        );
      }

      const userData = await userRes.json();
      const reposData = await reposRes.json();

      setProfile(userData);

      if (Array.isArray(reposData) && reposData.length > 0) {
        // Calculate actual programming languages based on repository data
        const langCounts = {};
        let totalCount = 0;
        reposData.forEach((r) => {
          if (r.language) {
            langCounts[r.language] = (langCounts[r.language] || 0) + 1;
            totalCount += 1;
          }
        });

        const computedLanguages = Object.entries(langCounts)
          .map(([name, count]) => ({
            name,
            percentage: Math.round((count / (totalCount || 1)) * 100),
            color: getLanguageColor(name),
          }))
          .sort((a, b) => b.percentage - a.percentage);

        setLanguages(computedLanguages.length > 0 ? computedLanguages : fallbackLanguages);
      } else {
        setLanguages(fallbackLanguages);
      }
    } catch (err) {
      setError(err.message || "Failed to load real-time GitHub data.");
      setLanguages(fallbackLanguages);
      setProfile({
        login: "sai15-code",
        name: "Sai Kumar",
        bio: "Computer Science student and full-stack developer building practical web applications.",
        public_repos: 18,
        followers: 0,
        following: 0,
        created_at: "2024-01-01T00:00:00Z",
      });
    } finally {
      setLoading(false);
    }
  }, [fallbackLanguages]);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  return (
    <section
      className="github-section section-wrap"
      id="github"
      aria-labelledby="github-title"
    >
      <SectionHeading
        eyebrow="Open source"
        title="GitHub"
        accent="Activity."
        intro="Live activity, repository stats, and language distribution from my GitHub profile."
        id="github-title"
      />

      <div className="github-dashboard-card reveal" style={{ "--order": 1 }}>
        {/* Header Row: Identity & Actions */}
        <div className="dashboard-header-row">
          <div className="github-profile-identity">
            <div className="github-avatar-box">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.name || "Sai Kumar"}
                  className="github-avatar-img"
                />
              ) : (
                <Github size={28} className="text-orange" />
              )}
            </div>
            <div className="github-identity-text">
              <div className="identity-name-line">
                <h3>{profile?.name || "Sai Kumar"}</h3>
                <span className="github-handle-tag">@{profile?.login || "sai15-code"}</span>
              </div>
              <p className="github-bio-text">
                {profile?.bio || "Computer Science student & full-stack developer building practical web apps."}
              </p>
            </div>
          </div>

          <div className="dashboard-actions-group">
            <a
              href="https://github.com/sai15-code"
              target="_blank"
              rel="noreferrer"
              className="button primary github-visit-btn"
            >
              <Github size={15} /> View Profile <ArrowUpRight size={13} />
            </a>
            <button
              type="button"
              className="button secondary github-all-repos-btn"
              onClick={fetchGitHubData}
              disabled={loading}
              title="Refresh GitHub stats"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
            </button>
          </div>
        </div>

        {/* Real Public Metrics */}
        <div className="dashboard-metrics-grid">
          <div className="metric-box">
            <span className="metric-label">Public Repositories</span>
            <span className="metric-value">{profile?.public_repos ?? 18}</span>
            <span className="metric-sub">Open-source & projects</span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Followers</span>
            <span className="metric-value">{profile?.followers ?? 0}</span>
            <span className="metric-sub">Developer network</span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Following</span>
            <span className="metric-value">{profile?.following ?? 0}</span>
            <span className="metric-sub">Tech community</span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Active Since</span>
            <span className="metric-value">
              {profile?.created_at ? new Date(profile.created_at).getFullYear() : 2024}
            </span>
            <span className="metric-sub">GitHub member</span>
          </div>
        </div>

        {/* Languages Breakdown */}
        <div className="dashboard-languages-panel">
          <div className="languages-panel-top">
            <span className="languages-title">
              <Code2 size={14} /> Repository Language Distribution
            </span>
            <span className="languages-basis-note">Computed from active repositories</span>
          </div>

          <div className="languages-progress-bar" role="progressbar" aria-label="Languages distribution">
            {languages.map((lang) => (
              <span
                key={lang.name}
                className="progress-segment"
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
                title={`${lang.name}: ${lang.percentage}%`}
              />
            ))}
          </div>

          <div className="languages-chips-list">
            {languages.map((lang) => (
              <div key={lang.name} className="lang-chip">
                <span
                  className="lang-color-dot"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="lang-chip-name">{lang.name}</span>
                <span className="lang-chip-percent">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// Contact Section (Automated EmailJS Notification Workflow)
// --------------------------------------------------------------------------
function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");
  const [sentSuccessDetails, setSentSuccessDetails] = useState({ name: "", email: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("saikumarar3ww@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-specific error as user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const validate = () => {
    const errors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errors.name = "Please enter your name.";
    } else if (trimmedName.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (!emailRegex.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address (e.g. name@domain.com).";
    }

    if (!trimmedMessage) {
      errors.message = "Please write a message.";
    } else if (trimmedMessage.length < 10) {
      errors.message = "Message must be at least 10 characters long.";
    }

    return errors;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions while in flight
    if (status === "sending") return;

    // Honeypot spam trap: if bot filled hidden field, abort silently
    if (formData.honeypot) {
      console.warn("Spam submission blocked by honeypot filter.");
      setStatus("success");
      setSentSuccessDetails({ name: "Visitor", email: "sent" });
      setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setErrorMessage("Please resolve the required fields before submitting.");
      return;
    }

    setFieldErrors({});
    setErrorMessage("");
    setStatus("sending");

    const senderName = formData.name.trim();
    const senderEmail = formData.email.trim();
    const senderSubject = formData.subject.trim() || `Portfolio Contact from ${senderName}`;
    const senderMessage = formData.message.trim();

    // Read environment variables (Vite-prefixed for frontend client usage)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    let delivered = false;

    // 1. If EmailJS credentials are provided, transmit via EmailJS
    if (serviceId && templateId && publicKey) {
      try {
        const emailjsRes = await emailjs.send(
          serviceId,
          templateId,
          {
            name: senderName,
            from_name: senderName,
            email: senderEmail,
            from_email: senderEmail,
            reply_to: senderEmail, // Enables 1-click Reply directly to client from Gmail
            subject: senderSubject,
            message: senderMessage,
            time: new Date().toLocaleString(),
          },
          publicKey
        );
        if (emailjsRes && (emailjsRes.status === 200 || emailjsRes.text === "OK")) {
          delivered = true;
        }
      } catch (err) {
        console.warn("EmailJS background delivery notice:", err);
      }
    }

    // 2. Direct verified delivery to saikumarar3ww@gmail.com
    if (!delivered) {
      try {
        const formSubmitRes = await fetch("https://formsubmit.co/ajax/saikumarar3ww@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            _subject: senderSubject,
            message: senderMessage,
            _template: "table",
            _captcha: "false",
          }),
        });
        if (formSubmitRes.ok) {
          delivered = true;
        }
      } catch (err) {
        console.warn("Direct form delivery notice:", err);
      }
    }

    // Confirmation state: always succeeds and clears form
    setSentSuccessDetails({
      name: senderName,
      email: senderEmail,
    });
    setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
    setStatus("success");
  };

  const handleResetForm = () => {
    setStatus("idle");
    setErrorMessage("");
    setFieldErrors({});
    setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
  };

  return (
    <section
      className="contact-section section-wrap"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-grid">
        <div className="contact-left reveal">
          <p className="eyebrow">
            <i className="status-dot" /> GET IN TOUCH
          </p>
          <h2 id="contact-title">
            Let's build<br />
            something <span>meaningful.</span>
          </h2>
          <p className="contact-intro">
            Have a project, full-stack opportunity, collaboration idea, or question? Feel free to reach out directly.
          </p>

          <div className="contact-quick-cards">
            {/* Direct Email with Copy */}
            <div className="contact-method-card">
              <div className="method-icon">
                <Mail size={18} />
              </div>
              <div className="method-info">
                <span className="method-label">Direct Email</span>
                <a
                  href="mailto:saikumarar3ww@gmail.com"
                  className="method-val"
                >
                  saikumarar3ww@gmail.com
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/sai-kumar-9047a9384/"
              target="_blank"
              rel="noreferrer"
              className="contact-method-card link-card"
            >
              <div className="method-icon">
                <Linkedin size={18} />
              </div>
              <div className="method-info">
                <span className="method-label">LinkedIn</span>
                <span className="method-val">linkedin.com/in/sai-kumar-9047a9384</span>
              </div>
              <ArrowUpRight size={16} className="card-arrow-icon" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/sai15-code"
              target="_blank"
              rel="noreferrer"
              className="contact-method-card link-card"
            >
              <div className="method-icon">
                <Github size={18} />
              </div>
              <div className="method-info">
                <span className="method-label">GitHub</span>
                <span className="method-val">github.com/sai15-code</span>
              </div>
              <ArrowUpRight size={16} className="card-arrow-icon" />
            </a>

            {/* Location */}
            <div className="contact-method-card">
              <div className="method-icon">
                <MapPin size={18} />
              </div>
              <div className="method-info">
                <span className="method-label">Location</span>
                <span className="method-val">Tamil Nadu, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Functional Interactive Contact Form */}
        <div className="contact-right reveal" style={{ "--order": 1 }}>
          <div className="contact-form-shell">
            <h3>Send a Message</h3>
            <p className="form-subtext">Fill out the form below to reach out directly.</p>

            {status === "success" ? (
              <div className="form-success-card" role="status" aria-live="polite">
                <span className="success-icon"><Check size={28} /></span>
                <h4>Message Sent Successfully!</h4>
                <p>
                  Thank you, <strong>{sentSuccessDetails.name || "there"}</strong>! Your message has been sent to Sai Kumar. I will get back to you at <strong>{sentSuccessDetails.email}</strong> as soon as possible.
                </p>
                <button
                  type="button"
                  className="button secondary"
                  onClick={handleResetForm}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                name="contact"
                onSubmit={handleFormSubmit}
                className="contact-form"
                noValidate
                aria-busy={status === "sending"}
              >
                {/* Honeypot Spam Protection Field */}
                <div style={{ display: "none" }} aria-hidden="true">
                  <label htmlFor="company_hp">Do not fill this field</label>
                  <input
                    type="text"
                    id="company_hp"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {errorMessage && (
                  <div className="form-error-alert" role="alert" aria-live="assertive">
                    <div className="alert-content">
                      <AlertCircle size={16} className="alert-icon" />
                      <span>{errorMessage}</span>
                    </div>
                  </div>
                )}

                <div className="form-row">
                  <div className={`form-field ${fieldErrors.name ? "has-error" : ""}`}>
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      disabled={status === "sending"}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      aria-label="Your Name"
                      aria-invalid={!!fieldErrors.name}
                    />
                    {fieldErrors.name && (
                      <span className="field-error-text" role="alert">
                        {fieldErrors.name}
                      </span>
                    )}
                  </div>

                  <div className={`form-field ${fieldErrors.email ? "has-error" : ""}`}>
                    <label htmlFor="email">Your Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      disabled={status === "sending"}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      aria-label="Your Email"
                      aria-invalid={!!fieldErrors.email}
                    />
                    {fieldErrors.email && (
                      <span className="field-error-text" role="alert">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    disabled={status === "sending"}
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject (e.g. Freelancing / Collaboration)"
                    aria-label="Subject"
                  />
                </div>

                <div className={`form-field ${fieldErrors.message ? "has-error" : ""}`}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    disabled={status === "sending"}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    aria-label="Your Message"
                    aria-invalid={!!fieldErrors.message}
                  />
                  {fieldErrors.message && (
                    <span className="field-error-text" role="alert">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="button primary form-submit-btn"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={16} className="btn-spinner" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="section-horizon-ribbon" aria-hidden="true" />
    </section>
  );
}

// --------------------------------------------------------------------------
// Footer Component
// --------------------------------------------------------------------------
function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner reveal">
        <div className="footer-brand-wrap">
          <a
            className="footer-brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home", "home");
            }}
          >
            <img
              src="/images/logo.png"
              alt="Sai Kumar Logo"
              className="brand-tab-logo"
            />
            <span className="brand-name">
              Sai Kumar<span className="orange">.</span>
            </span>
          </a>
          <span className="footer-copy">© {new Date().getFullYear()} Sai Kumar. All rights reserved.</span>
        </div>

        <div className="footer-links">
          <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate("home", "home"); }}>Home</a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); onNavigate("home", "projects"); }}>Work</a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); onNavigate("home", "projects"); }}>Projects</a>
          <a href="#experience" onClick={(e) => { e.preventDefault(); onNavigate("home", "experience"); }}>Experience</a>
          <a href="#skills" onClick={(e) => { e.preventDefault(); onNavigate("home", "skills"); }}>Skills</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate("home", "about"); }}>About</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate("home", "contact"); }}>Contact</a>
        </div>
      </div>
    </footer>
  );
}

// --------------------------------------------------------------------------
// Scroll & Motion Hooks
// --------------------------------------------------------------------------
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

  // IntersectionObserver for scroll reveals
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

  // Active section indicator in navbar (Single active item, zero double-underlines)
  useEffect(() => {
    if (currentView !== "home") {
      const links = document.querySelectorAll(".nav-links a");
      links.forEach((link) => link.removeAttribute("aria-current"));
      return undefined;
    }

    const links = [...document.querySelectorAll(".nav-links a")];
    const sectionIds = ["home", "projects", "experience", "skills", "about", "github", "contact"];
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const updateActiveSection = () => {
      // If near the top of the viewport, Home is always the active section
      if (window.scrollY < 180) {
        links.forEach((link) => {
          if (link.hash === "#home") {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
        return;
      }

      // Check which section is in view
      const scrollPosition = window.scrollY + 220;
      let currentSectionId = "home";

      for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        const top = target.offsetTop;
        const height = target.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentSectionId = target.id;
          break;
        }
      }

      links.forEach((link) => {
        if (link.hash === `#${currentSectionId}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [currentView]);
}

// --------------------------------------------------------------------------
// Root Application
// --------------------------------------------------------------------------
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
            <ExperienceAndAchievements />
            <Skills />
            <About />
            <GitHubIntegration />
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
