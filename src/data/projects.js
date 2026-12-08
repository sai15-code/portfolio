// Verified projects registry for home page and All Projects gallery
const GITHUB_BASE = "https://github.com/sai15-code";

export const categories = [
  "All",
  "Full Stack",
  "Frontend",
  "Internship",
  "Python & Desktop",
  "Productivity & Tools",
];

export const projects = [
  {
    id: "campus-print",
    name: "Campus Print Request Management System",
    kind: "Full-stack web app",
    category: "Full Stack",
    description: "A campus print-request system allowing students to upload and track document printing orders with automated status updates.",
    technologies: ["React", "JavaScript", "Vite", "Google GenAI"],
    repository: `${GITHUB_BASE}/Campus-Print-Request-Management-System`,
    demo: "https://campus-print-request-management-sys-two.vercel.app",
    image: "/Project%20img/campus%20print.png",
    imageAlt: "Screenshot of the CampusPrint student portal dashboard showing print queue and active requests.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: true,
    overview: "A comprehensive campus printing workflow that simplifies document submission, queue management, and order fulfillment between students and campus print facilities.",
    features: [
      "Document submission and automated print queue management.",
      "Real-time order status tracking from submission through pickup.",
      "Integrated AI workflow for smart document pre-checks and formatting.",
      "Deployed live on Vercel with responsive mobile and desktop support."
    ],
    challenges: [
      "Coordinating multi-state order lifecycles and real-time status updates smoothly across devices."
    ]
  },
  {
    id: "shareloop",
    name: "ShareLoop",
    kind: "Full-stack web app",
    category: "Full Stack",
    description: "A neighborhood reuse platform designed for sharing useful household items and coordinating local pickups.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    repository: `${GITHUB_BASE}/Shareloop1`,
    demo: null,
    image: "/Project%20img/shareloop.png",
    imageAlt: "Screenshot of ShareLoop neighborhood circular economy platform and local item listings.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: true,
    overview: "A community-driven circular economy platform where neighbors can gift or borrow items, browse nearby listings, and coordinate secure handoffs.",
    features: [
      "Browse local listings and filter by neighborhood and distance.",
      "User listing creation, search alerts, and item request feeds.",
      "Secure claim coordination with pickup time windows and PIN passes.",
      "RESTful backend built with Node.js, Express, and MongoDB."
    ],
    challenges: [
      "Designing an intuitive claim-and-pickup scheduling system with verification PINs."
    ]
  },
  {
    id: "novacart",
    name: "Novacart E-Commerce",
    kind: "E-commerce storefront",
    category: "Internship",
    description: "A clean e-commerce storefront interface built as an internship capstone project focusing on shopping experience and checkout flows.",
    technologies: ["JavaScript", "CSS3", "HTML5"],
    repository: `${GITHUB_BASE}/ecomerce-Novacart-`,
    demo: null,
    image: "/Project%20img/nova%20cart.png",
    imageAlt: "Screenshot of the Novacart premium e-commerce storefront catalog and product showcases.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: true,
    overview: "Developed as a capstone internship project for Thiranex, focusing on creating an accessible, responsive product browsing and cart checkout flow.",
    features: [
      "Dynamic product catalog with category navigation.",
      "Interactive cart management with instant quantity updates and pricing.",
      "Responsive product cards with quick view and specification previews.",
      "Thiranex web development internship capstone assignment."
    ],
    challenges: [
      "Managing cart state changes and price calculations without external libraries."
    ]
  },
  {
    id: "tuition",
    name: "Tuition Centre Website",
    kind: "Education portal",
    category: "Frontend",
    description: "A modern physics coaching portal for NEET and JEE aspirants featuring course breakdowns, test schedules, and faculty insights.",
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS"],
    repository: `${GITHUB_BASE}/PPL-tution-centre-`,
    demo: null,
    image: "/Project%20img/ppl%20.png",
    imageAlt: "Screenshot of the PPL Physics tuition coaching center website.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: true,
    overview: "An educational website built to inform high-school aspirants about Physics coaching programs, batch timings, scholarship tests, and exam preparation roadmaps.",
    features: [
      "Curriculum guides and chapter-wise study resources for NEET/JEE.",
      "Batch timing schedules and fee structures with clear CTAs.",
      "Mobile-optimized responsive design with smooth navigation.",
      "Inquiry and contact forms for prospective students."
    ],
    challenges: [
      "Organizing large amounts of course information into an easily scannable, mobile-friendly layout."
    ]
  },
  {
    id: "weather",
    name: "Weather Forecast Dashboard",
    kind: "Weather dashboard",
    category: "Internship",
    description: "A real-time weather application consuming live meteorology APIs to deliver current weather conditions and 5-day forecasts.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Open-Meteo API"],
    repository: `${GITHUB_BASE}/weather-intern-project`,
    demo: null,
    image: "/Project%20img/skycast.png",
    imageAlt: "Screenshot of SkyCast real-time weather forecast dashboard with live meteorological indicators.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: true,
    overview: "Built for the Thiranex internship assessment, this dashboard queries live meteorological data to render interactive forecasts with zero backend dependencies.",
    features: [
      "Real-time weather query by city name or geographic coordinates.",
      "5-day dynamic weather forecast with temperature trends.",
      "Atmospheric indicators including humidity, wind speed, and precipitation.",
      "Thiranex internship front-end API integration task."
    ],
    challenges: [
      "Handling asynchronous API responses, network edge cases, and graceful error states."
    ]
  },
  {
    id: "tasks",
    name: "Task Management App",
    kind: "Productivity tool",
    category: "Productivity & Tools",
    description: "A focused browser-based task and workflow manager featuring status columns, task prioritization, and persistence.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Firebase"],
    repository: `${GITHUB_BASE}/Task-management`,
    demo: null,
    image: "/Project%20img/task%20management.png",
    imageAlt: "Screenshot of MyTask task management interface showing task lists and priority filters.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: true,
    overview: "A browser-based productivity tool that helps users organize tasks across workflow stages with priority indicators and persistent storage.",
    features: [
      "Task creation, inline editing, priority assignment, and deletion.",
      "Task categorization with status progress tracking.",
      "Backend data synchronization and persistence.",
      "Clean, distraction-free interface with verified real screenshot."
    ],
    challenges: [
      "Ensuring responsive layout flexibility across small mobile displays and desktop viewports."
    ]
  },
  {
    id: "taskflow",
    name: "TaskFlow To-Do Application",
    kind: "Productivity tool",
    category: "Internship",
    description: "An accessible state-driven task manager built for a JavaScript logic and state-management internship assessment.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    repository: `${GITHUB_BASE}/Task-app-intern-project`,
    demo: null,
    image: "/Project%20img/taskflow.png",
    imageAlt: "Screenshot of TaskFlow personal workspace application with velocity metrics and task items.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "Developed as Task 2 of the Thiranex internship, demonstrating modular JavaScript architecture, event delegation, and persistent local storage.",
    features: [
      "Create, edit, toggle completion, and delete tasks.",
      "Persistent state management using browser localStorage.",
      "Daily progress metrics and completion percentages.",
      "Thiranex internship task focused on DOM manipulation and state."
    ],
    challenges: [
      "Building clean state updates without framework assistance."
    ]
  },
  {
    id: "greenoa",
    name: "Greenoa Eco-Travel Concept",
    kind: "Sustainability platform",
    category: "Full Stack",
    description: "A sustainability and eco-travel initiative concept where travellers earn rewards for collecting waste and maintaining clean destinations.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/greenoa`,
    demo: null,
    image: "/Project%20img/greenoa.png",
    imageAlt: "Screenshot of the Greenoa eco-travel dashboard showing green impact and rewards.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A creative digital concept promoting eco-tourism by rewarding travelers who participate in clean-up drives and verified waste disposal.",
    features: [
      "Eco-rewards program concept for environmental stewardship.",
      "Destination explorer highlighting sustainability badges.",
      "Community leaderboard and impact counters.",
      "Verified interface design and styling."
    ],
    challenges: [
      "Balancing engaging gamification aesthetics with clear environmental messaging."
    ]
  },
  {
    id: "involife",
    name: "Invo Life Investment Tracker",
    kind: "Full-stack financial app",
    category: "Full Stack",
    description: "A full-stack web application enabling users to store, monitor, and analyze personal investments securely with backend integration.",
    technologies: ["JavaScript", "HTML5", "CSS3", "Backend Integration"],
    repository: `${GITHUB_BASE}/Web-involife`,
    demo: null,
    image: "/Project%20img/involife.png",
    imageAlt: "Screenshot of the Invo Life investment dashboard and personalized financial roadmap.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A personal finance tool built to help users track investment portfolios, monitor historical returns, and organize assets securely.",
    features: [
      "Portfolio tracking for investments, assets, and returns.",
      "Clean metrics visualization and history log.",
      "Secure data handling with backend storage integration.",
      "Verified application screenshot from portfolio archives."
    ],
    challenges: [
      "Designing intuitive visual representations for financial metrics and asset breakdowns."
    ]
  },
  {
    id: "ecommerce",
    name: "T-Shirt E-Commerce Store",
    kind: "Online retail storefront",
    category: "Frontend",
    description: "A responsive apparel e-commerce website with product showcase cards, collection filters, size selection, and cart checkout.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/ecommerce`,
    demo: null,
    image: "/Project%20img/t%20shirt%20ecommerce.png",
    imageAlt: "Screenshot of Beyonders apparel e-commerce website showing hero collection showcase.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A dedicated online apparel boutique template featuring custom clothing cards, size variants, shopping cart counters, and smooth layout interactions.",
    features: [
      "Apparel catalog browsing with responsive product grid.",
      "Product variant selection (sizes, colors, price).",
      "Interactive shopping cart drawer with checkout preview.",
      "Verified interface screenshot from portfolio archives."
    ],
    challenges: [
      "Creating seamless UI transitions for item selection and quantity changes."
    ]
  },
  {
    id: "calculator",
    name: "Responsive Calculator",
    kind: "Web utility",
    category: "Productivity & Tools",
    description: "A clean, responsive mathematical calculator application supporting standard arithmetic operations with keyboard and click input.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: null,
    demo: null,
    image: "/Project%20img/calc.png",
    imageAlt: "Screenshot of the responsive web calculator application interface.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "An interactive browser calculator with clean numeric keypad design, operator handling, decimal logic, and instant calculation results.",
    features: [
      "Standard arithmetic operations with accurate decimal handling.",
      "Responsive keypad layout adapted for touch and desktop.",
      "Visual display with calculation history preview.",
      "Verified interface screenshot from portfolio archives."
    ],
    challenges: [
      "Handling chaining expressions and divide-by-zero states accurately."
    ]
  },
  {
    id: "notepad",
    name: "Notepad Note-Taking App",
    kind: "Note application",
    category: "Productivity & Tools",
    description: "A lightweight digital notepad for writing, saving, and organizing quick notes, thoughts, and snippets in the browser.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: null,
    demo: null,
    image: "/Project%20img/notepad.png",
    imageAlt: "Screenshot of the minimalist Notepad desktop application interface.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A minimalist note-taking tool that allows users to quickly jot down ideas, store snippets, and retain their notes across sessions.",
    features: [
      "Instant note creation and auto-saving.",
      "Clean editor area with distraction-free typography.",
      "Searchable list of past notes with timestamps.",
      "Verified interface screenshot from portfolio archives."
    ],
    challenges: [
      "Ensuring instant typing performance and seamless local persistence."
    ]
  },
  {
    id: "login-page",
    name: "Modern Authentication Interface",
    kind: "UI component",
    category: "Frontend",
    description: "A polished login and authentication page featuring interactive validation states, toggleable password fields, and responsive layout.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: null,
    demo: null,
    image: "/Project%20img/loginpage.png",
    imageAlt: "Screenshot of the modern authentication login and registration interface.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A sleek user authentication interface focused on accessible form inputs, clear validation error feedback, and responsive aesthetics.",
    features: [
      "Form validation with responsive feedback indicators.",
      "Show/hide password toggle with accessibility attributes.",
      "Social sign-in buttons and forgot password modal flow.",
      "Verified interface screenshot from portfolio archives."
    ],
    challenges: [
      "Designing responsive input states that meet high accessibility and contrast standards."
    ]
  },
  {
    id: "gplus",
    name: "Gplus Xerox & Print Service",
    kind: "Business website",
    category: "Frontend",
    description: "A dedicated commercial website for a local photocopy, xerox, and document printing enterprise.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/Gplus`,
    demo: null,
    image: "/Project%20img/Gplus%20.png",
    imageAlt: "Screenshot of Gplus Enterprises print, xerox, and document services commercial website.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A local business showcase that presents available xerox, printing, laminating, and binding services for students and commercial clients.",
    features: [
      "Service catalog: color printing, xerox, binding, scanning.",
      "Price estimator and bulk order consultation info.",
      "Local map directions, business hours, and instant inquiry."
    ],
    challenges: [
      "Optimizing load speeds for customers on varying mobile network conditions."
    ]
  },
  {
    id: "netflix",
    name: "Netflix UI Clone",
    kind: "Interface clone",
    category: "Frontend",
    description: "A frontend recreation of the Netflix streaming dashboard with billboard banners, genre carousels, and movie previews.",
    technologies: ["React", "JavaScript", "Vite", "CSS3"],
    repository: `${GITHUB_BASE}/web-clone`,
    demo: null,
    image: "/Project%20img/clone.png",
    imageAlt: "Screenshot of the Movie-App streaming clone interface with movie catalog grid and search.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A project recreating the streaming platform's fluid browsing experience, featuring hero media spotlights and interactive thumbnail rows.",
    features: [
      "Hero movie showcase with play/info modal actions.",
      "Category-based horizontal media rows with hover expand.",
      "Responsive navigation bar with scroll trigger state.",
      "Clean component architecture in React."
    ],
    challenges: [
      "Implementing smooth horizontal row scrolling and responsive layout adjustments."
    ]
  },
  {
    id: "chatbot",
    name: "AI Chatbot Assistant",
    kind: "Desktop application",
    category: "Python & Desktop",
    description: "A desktop AI conversational assistant built with Python Tkinter and connected to a generative AI API.",
    technologies: ["Python", "Tkinter", "AI API", "REST"],
    repository: `${GITHUB_BASE}/AI-chatbot-project`,
    demo: null,
    image: "/images/projects/ai-chatbot.jpg",
    imageAlt: "Illustrative preview of the AI Chatbot Assistant dark-themed desktop application interface.",
    coverType: "illustrative",
    objectFit: "cover",
    objectPosition: "center",
    featured: false,
    overview: "A Python desktop application that provides a clean chat interface connected to an AI API for quick answers, code explanations, and text assistance.",
    features: [
      "Desktop graphical user interface created with Tkinter.",
      "Direct integration with AI API endpoints for multi-turn chats.",
      "Conversation history viewer and quick prompt templates.",
      "Configurable API settings and response formatting."
    ],
    challenges: [
      "Managing threaded API requests to keep the Tkinter GUI responsive during inference."
    ]
  },
  {
    id: "devfolio",
    name: "DevFolio Portfolio Template",
    kind: "Portfolio template",
    category: "Internship",
    description: "A responsive, fluid developer portfolio template built for the Thiranex web development internship task 1.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/Portfolio-template`,
    demo: null,
    image: "/Project%20img/devfolio.png",
    imageAlt: "Screenshot of the DevFolio developer portfolio template hero section and terminal card.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "The initial milestone assignment for the Thiranex internship, structured as a clean personal portfolio showcasing developer projects and skills.",
    features: [
      "Responsive multi-section layout (Hero, About, Projects, Contact).",
      "Fluid typography and smooth scrolling anchor links.",
      "Clean project card layouts with live demo actions.",
      "Thiranex internship foundation task."
    ],
    challenges: [
      "Building a lightweight, semantic layout without bulky CSS frameworks."
    ]
  },
  {
    id: "airline-ticket",
    name: "Airline Ticket Booking System",
    kind: "Java mini project",
    category: "Python & Desktop",
    description: "A core Java mini project implementing object-oriented flight search, passenger reservation, and seat booking algorithms.",
    technologies: ["Java", "OOP", "Data Structures"],
    repository: `${GITHUB_BASE}/java-code`,
    demo: null,
    image: "/images/projects/airline-ticket.svg",
    imageAlt: "Concept artwork for Airline Ticket Booking System; not an application screenshot.",
    coverType: "concept",
    objectFit: "cover",
    objectPosition: "center",
    featured: false,
    overview: "A computer science coursework mini-project demonstrating object-oriented principles, class inheritance, data encapsulation, and ticket booking workflows in Java.",
    features: [
      "Object-oriented passenger, flight, and booking data models.",
      "Seat availability search and reservation logic.",
      "Ticket generation with confirmation codes.",
      "Console/UI workflow applying OOP principles."
    ],
    challenges: [
      "Structuring modular class hierarchies and enforcing booking constraints."
    ]
  },
  {
    id: "linkedin-web",
    name: "LinkedIn UI Clone",
    kind: "Interface clone",
    category: "Frontend",
    description: "A recreation of the LinkedIn social network interface featuring user profile headers, news feed posts, and connection widgets.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/Linkdin-web-`,
    demo: null,
    image: "/Project%20img/Linkdin%20web.png",
    imageAlt: "Screenshot of ExecReach LinkedIn personal branding and growth system web interface.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A front-end recreation of the professional networking platform focusing on multi-column grid layouts, feed cards, and profile headers.",
    features: [
      "Feed layout with profile sidebar and engagement widgets.",
      "Post card components with like, comment, and share interactions.",
      "Top navigation bar with search and notification tabs."
    ],
    challenges: [
      "Accurately matching spacing and typography of a complex multi-column interface."
    ]
  },
  {
    id: "travelblog",
    name: "Travel Blog Website",
    kind: "Content website",
    category: "Frontend",
    description: "A modern travel blogging website layout with destination spotlights, itinerary guides, and travel story cards.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/travelblog`,
    demo: null,
    image: "/Project%20img/Travel%20%20blog.png",
    imageAlt: "Screenshot of the TravelBlog website hero section with destination features and guides.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "An editorial blog layout designed for sharing travel itineraries, photography, and destination recommendations with clean reader typography.",
    features: [
      "Editorial blog layout with featured destination banners.",
      "Article reading cards with travel categories and read times.",
      "Responsive photo galleries and author profiles."
    ],
    challenges: [
      "Crafting an editorial hierarchy that keeps text readable across device widths."
    ]
  },
  {
    id: "todo",
    name: "To-Do App (Vanilla JS)",
    kind: "Web application",
    category: "Productivity & Tools",
    description: "A lightweight, focused vanilla JavaScript task manager highlighting clean DOM manipulation and local storage persistence.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: `${GITHUB_BASE}/TODO-`,
    demo: null,
    image: "/Project%20img/Todo%20.png",
    imageAlt: "Screenshot of the minimalist purple My Task To-Do web application interface.",
    coverType: "screenshot",
    objectFit: "contain",
    objectPosition: "center",
    featured: false,
    overview: "A lightweight personal task application emphasizing clean native JavaScript principles, fast DOM updates, and zero external dependencies.",
    features: [
      "Quick task entry, checkbox completion, and deletion.",
      "Browser local storage synchronization.",
      "Zero external dependencies using pure JavaScript."
    ],
    challenges: [
      "Ensuring instant UI feedback and reliable persistence across browser reloads."
    ]
  }
];
