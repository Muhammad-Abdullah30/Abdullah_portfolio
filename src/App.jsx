import { useState, useEffect } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Award,
  Download,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  CheckCircle2,
  Code,
  Database,
  Sparkles,
  Cpu,
  Layers,
  Globe,
  Palette,
  Gamepad2,
  Check
} from 'lucide-react'
import profileImg from './assets/profile.jpeg'
import './App.css'

// Custom GitHub SVG component
const Github = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-github"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

// Custom LinkedIn SVG component
const Linkedin = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-linkedin"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)


function App() {
  // Navigation & Scroll states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Skill Tabs state
  const [activeTab, setActiveTab] = useState('frontend')

  // Projects Filter + Slider state
  const [projectFilter, setProjectFilter] = useState('all')
  const [activeProject, setActiveProject] = useState(0)

  // Active Experience state (for career timeline slider)
  const [activeExp, setActiveExp] = useState(0)

  // Contact Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  // Track scroll position to shrink header and highlight active section
  useEffect(() => {
    const handleScroll = () => {
      // Shrunk header check
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Scroll Spy logic
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle mobile menu clicks
  const handleNavClick = (sectionId) => {
    setIsMobileMenuOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Form input change handler
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clean specific error on typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // Form submit validation and actual submission via Web3Forms
  const handleFormSubmit = async (e) => {
    e.preventDefault()
    const errors = {}

    if (!formData.name.trim()) errors.name = 'Name is required'
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address'
    }
    if (!formData.message.trim()) {
      errors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long'
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setIsSubmitting(true)

    try {
      // Using Web3Forms for real email delivery (Replace access_key with yours from web3forms.com)
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "3b79a283-52ff-4fe3-987b-a7d36ec6e4f4",
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "New Message from Portfolio",
          message: formData.message,
        }),
      });
      const result = await response.json();

      if (result.success) {
        setIsSubmitting(false)
        setShowSuccessModal(true)
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        })
      } else {
        setIsSubmitting(false)
        alert("Failed to send message: " + result.message)
      }
    } catch (error) {
      setIsSubmitting(false)
      alert("Something went wrong. Please try again later.")
      console.error(error)
    }
  }

  // Project data directly mapped from resume
  const projects = [
    {
      id: 1,
      title: 'PayPalm',
      subtitle: 'Final Year Project',
      desc: 'A secure, cardless payment processing system aimed at simplifying online transactions and ensuring secure digital payments. Completed the Software Requirement Specification (SRS) document, LLM Chatbot integration, Stripe payment portal, and hardware scanner interface.',
      category: 'mobile',
      tech: ['React Native', 'Expo', 'Stripe API', 'LLM Chatbot', 'Hardware Biometrics'],
      icon: <Cpu size={24} />
    },
    {
      id: 2,
      title: 'Tile & Sanitary POS',
      subtitle: 'Freelance Production App',
      desc: 'An offline-first, web-based management system that manages inventory, transactions, employees, sales, purchases, and branches. Features a role-based access controller with offline-first capabilities. Built using React, Vite, PWA, and PostgreSQL.',
      category: 'web',
      tech: ['React (Vite)', 'PostgreSQL', 'PWA', 'Offline-First', 'RBAC System'],
      icon: <Database size={24} />
    },
    {
      id: 3,
      title: 'PowerCables POS',
      subtitle: 'Freelance Desktop App',
      desc: 'A desktop-based enterprise management system designed to manage inventory, transactions, employee rosters, sales, purchases, and branches. Powered by SQLite and a fully responsive desktop GUI engineered using Python PySide6.',
      category: 'desktop-games',
      tech: ['Python', 'PySide6', 'SQLite', 'Desktop GUI', 'Inventory Control'],
      icon: <Layers size={24} />
    },
    {
      id: 4,
      title: 'RedUnity.org',
      subtitle: 'Welfare Blood Bank Portal',
      desc: 'A web-based blood donation platform connecting blood donors and seekers for verified emergencies. Created using a responsive HTML5/CSS3/JavaScript frontend and structured PHP/SQL backend for secure database queries.',
      category: 'web',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'SQL Database'],
      icon: <Globe size={24} />
    },
    {
      id: 5,
      title: 'Space Shooter Game',
      subtitle: 'University C++ Project',
      desc: 'An interactive desktop space shooter arcade game developed in C++ and custom 2D visual layouts engineered using the legacy graphics.h library. Incorporates customized collision dynamics, lasers, and enemy waves.',
      category: 'desktop-games',
      tech: ['C++', 'graphics.h', 'Game Loop', 'Collision Physics'],
      icon: <Gamepad2 size={24} />
    },
    {
      id: 6,
      title: 'E-commerce Website',
      subtitle: 'University Project',
      desc: 'A responsive frontend e-commerce web portal. Built with semantic HTML and CSS grids to create clean hover interactions, structured product navigations, cart flows, and an editorial developer aesthetic.',
      category: 'web',
      tech: ['HTML5', 'CSS3', 'Responsive Layout', 'Semantic HTML', 'Hover FX'],
      icon: <Globe size={24} />
    },
    {
      id: 7,
      title: 'Online Marketplace SRS',
      subtitle: 'University Documentation Project',
      desc: 'A comprehensive Software Requirements Specification (SRS) document for an online marketplace. Mapped architectural layers, detailed functional and non-functional requirements, and detailed structural UML use cases.',
      category: 'design-docs',
      tech: ['SRS specs', 'Requirements Engineering', 'Use Case Diagrams', 'UML Diagrams'],
      icon: <Layers size={24} />
    },
    {
      id: 8,
      title: 'Blood Pulse Connect UX',
      subtitle: 'University Design Project',
      desc: 'The complete UX design lifecycle of a mobile application from need finding to high-fidelity clickable prototype. Mapped extensive customer personas, user journeys, wireframes, and interactive screens in Figma.',
      category: 'design-docs',
      tech: ['UX Need Finding', 'Wireframing', 'Figma Prototyping', 'Usability Testing'],
      icon: <Palette size={24} />
    },
    {
      id: 9,
      title: 'Blood Pulse Architecture',
      subtitle: 'University Architectural Design',
      desc: 'Engineered high-level software design and system architecture principles for the Blood Pulse Connect mobile system, ensuring scalable structures, API layers, and secure database schemas.',
      category: 'design-docs',
      tech: ['Software Architecture', 'Scalability Planning', 'System Design', 'Schema Mapping'],
      icon: <Cpu size={24} />
    },
    {
      id: 10,
      title: 'Transport Portal System',
      subtitle: 'University Java App',
      desc: 'A desktop transportation management portal programmed in Java SE. Implemented route mapping, ticket bookings, passenger directories, and a robust backend connection utilizing raw SQL database queries.',
      category: 'desktop-games',
      tech: ['Java SE', 'SQL Queries', 'Database Connectivity', 'Route Management'],
      icon: <Layers size={24} />
    },
    {
      id: 11,
      title: 'MERN Stack Web App',
      subtitle: 'University MERN Project',
      desc: 'A dynamic web application built utilizing the MERN stack (MongoDB, Express, React, Node.js) based on a structured visual UI. Implemented complete CRUD endpoints and custom database collections.',
      category: 'web',
      tech: ['MongoDB CRUD', 'Express APIs', 'React JS', 'Node.js', 'REST Endpoints'],
      icon: <Code size={24} />
    },
    {
      id: 12,
      title: 'Ball Roller Game',
      subtitle: 'University Unity Project',
      desc: 'An interactive physics-based Ball Roller game built in Unity. Programmed using C# scripting to create responsive movement controls, customized asset-driven levels, and clean UI scoreboards.',
      category: 'desktop-games',
      tech: ['C# Scripting', 'Unity 3D', 'Physics Controls', 'Level Assets'],
      icon: <Gamepad2 size={24} />
    },
    {
      id: 13,
      title: 'Fix Kro Business Plan',
      subtitle: 'University Entrepreneurship Project',
      desc: 'A comprehensive, strategic business model and pitching deck for Fix Kro, a centralized handyman services booking platform in Pakistan. Drafted detailed market sizing, financial projections, and launch operations.',
      category: 'design-docs',
      tech: ['Market Sizing', 'Financial Projections', 'Business Strategy', 'Pitch Deck'],
      icon: <Layers size={24} />
    }
  ]


  // Experience timeline mapped from resume & LinkedIn
  const experiences = [
    {
      company: 'Averox Pvt Ltd',
      role: 'MERN Stack Developer (Intern)',
      location: 'Islamabad, Pakistan',
      date: 'Jan 2026 - Present',
      bullets: [
        'Actively perform flow testing and optimization protocols across modular code structures.',
        'Responsible for identifying, analyzing, and resolving software bugs on their business platform to improve performance.'
      ],
      tags: ['MERN Stack', 'ReactJS', 'Flow Testing', 'Bug Fixing', 'Backend API']
    },
    {
      company: '10 Pearls',
      role: 'Full Stack MERN Developer (Shine Intern Cohort 8)',
      location: 'Islamabad, Pakistan',
      date: 'Dec 2025 - Feb 2026',
      bullets: [
        'Developed an end-to-end Notes application with modern user authentication using React, Express, MongoDB, and ReactJS.',
        'Executed complete test configurations and suite operations utilizing Jest and MochaAI.',
        'Configured automated code quality audits and generated comprehensive SonarQube Quality test reports.'
      ],
      tags: ['ReactJS', 'Express', 'MongoDB', 'Node.js', 'Jest Testing', 'MochaAI', 'SonarQube Quality Gate']
    },
    {
      company: 'TMR Consulting (Microsoft Gold Partner)',
      role: 'Front-End Web Developer',
      location: 'Islamabad, Pakistan',
      date: 'July 2025 - August 2025',
      bullets: [
        'Designed and constructed interactive, pixel-perfect user interfaces using HTML, CSS, JavaScript, and ReactJS.',
        'Implemented robust REST API integrations to dynamically fetch and display database data, improving user interactivity.',
        'Gained deep proficiency in state management using Redux, Redux Toolkit, and React Query for caching.'
      ],
      tags: ['ReactJS', 'JavaScript (ES6+)', 'Redux Toolkit', 'React Query', 'API Integration', 'CSS Grid/Flexbox']
    },
    {
      company: 'Homstels (Student Housing Platform)',
      role: 'Co-Founder & CTO',
      location: 'Islamabad, Pakistan',
      date: 'May 2023 - July 2025',
      bullets: [
        'Leading the technical development of Homstels.com, a booking platform connecting students with verified hostels.',
        'Built and optimized the website using WordPress with the Homey Theme and AIOSEO for on-page SEO.',
        'Conducted regular site audits using SEMRush, addressing issues to improve site health and performance.',
        'Directed a remote team of interns, overseeing onboarding via ClickUp, task assignment, and workflow automation.',
        'Managed partnerships and signed MOUs with Talent Base AI and The Golden Crust to expand offerings.'
      ],
      tags: ['Tech Leadership', 'WordPress Development', 'SEMRush SEO', 'ClickUp Workflows', 'Product Management', 'MOU Partnerships']
    },
    {
      company: 'Cognorise Info Tech Pvt. Ltd.',
      role: 'UI/UX Designer',
      location: 'Islamabad, Pakistan',
      date: 'Dec 2023 - Jan 2024',
      bullets: [
        'Designed various digital interfaces and projects, ensuring precise alignment with client objectives and user needs.',
        'Conducted usability flows to translate wireframes into interactive prototypes.'
      ],
      tags: ['UI/UX Design', 'Client Objectives', 'User-Centric Design', 'Figma Prototyping']
    },
    {
      company: 'TEAM 3 Digitals Pvt. Ltd.',
      role: 'UI/UX Designer',
      location: 'Islamabad, Pakistan',
      date: 'Aug 2023 - Nov 2023',
      bullets: [
        'Worked on designing intuitive user interfaces for web and app platforms, improving user interaction and overall usability.',
        'Collaborated directly with clients to understand their business requirements and provided tailored design solutions.',
        'Improved website accessibility and mobile responsiveness to ensure smooth user experiences across multiple device form-factors.'
      ],
      tags: ['UI/UX Design', 'Figma Wireframing', 'Client Collaboration', 'Accessibility', 'Responsive Design']
    },
    {
      company: '128 Technologies Pvt. Ltd.',
      role: 'UI/UX Designer',
      location: 'Islamabad, Pakistan',
      date: 'July 2023 - Aug 2023',
      bullets: [
        'Created user-centric designs for web and mobile platforms, focusing on enhancing overall interface usability.',
        'Collaborated with developers to ensure the implementation of design systems that maintain style consistency.',
        'Used Figma to create high-fidelity prototypes, conducting usability tests to iterate layouts for optimal user satisfaction.'
      ],
      tags: ['Figma Prototyping', 'High-Fidelity Wireframes', 'Design Systems', 'Usability Testing', 'User Journeys']
    },
    {
      company: 'Zeekab Pvt. Ltd.',
      role: 'Game Developer',
      location: 'Islamabad, Pakistan',
      date: 'Aug 2022 - Sep 2022',
      bullets: [
        'Developed arcade titles for Desktop platforms, focusing on user experience and code performance optimization.',
        'Collaborated with cross-functional teams to ensure smooth project execution and timely delivery of game features.',
        'Managed the integration of game mechanics and optimized C# code to ensure seamless performance across devices.'
      ],
      tags: ['C# Programming', 'Unity 3D', 'Desktop Game Loop', 'Performance Tuning', 'Code Optimization']
    },
    {
      company: 'AIM Scouts Islamabad',
      role: 'Assistant Event Organizer',
      location: 'Islamabad, Pakistan',
      date: '2020 - 2021',
      bullets: [
        'Assisted in organizing and managing logistics for community events, ensuring smooth execution from planning to implementation.',
        'Coordinated volunteers, managed schedules, and ensured all event requirements were met to create successful outcomes.'
      ],
      tags: ['Event Management', 'Logistics Planning', 'Volunteer Coordination', 'Schedule Management']
    }
  ]

  // Categorized skill metrics
  const skillsData = {
    frontend: [
      { name: 'React.js / Vite', level: 80 },
      { name: 'JavaScript (ES6+)', level: 80 },
      { name: 'React Native & Expo', level: 85 },
      { name: 'HTML5 & CSS3 (Grid/Flex)', level: 98 },
      { name: 'Redux / Redux Toolkit', level: 70 },
      { name: 'React Query / Data Caching', level: 75 }
    ],
    backend: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 85 },
      { name: 'MongoDB', level: 86 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'SQLite & MySQL', level: 80 },
      { name: 'Firebase & Supabase', level: 92 }
    ],
    'design-game': [
      { name: 'Figma UI/UX Design', level: 92 },
      { name: 'High-Fidelity Prototyping', level: 90 },
      { name: 'C# Programming', level: 40 },
      { name: 'Unity Game Development', level: 60 },
      { name: 'Software Design Patterns', level: 70 },
      { name: 'C++ Programming', level: 70 }
    ],
    leadership: [
      { name: 'CTO Technical Direction', level: 90 },
      { name: 'Team Mentoring', level: 85 },
      { name: 'SEO & SEMRush Auditing', level: 50 },
      { name: 'Agile & Project Scoping', level: 86 },
      { name: 'Communication & MOUs', level: 92 },
      { name: 'Event Organization', level: 90 }
    ]
  }

  // Filter project listing — reset active index on filter change
  const filteredProjects = projectFilter === 'all'
    ? projects
    : projects.filter(p => p.category === projectFilter)

  const handleFilterChange = (filter) => {
    setProjectFilter(filter)
    setActiveProject(0)
  }

  return (
    <div className="app-container">
      {/* Background Animated Blobs */}
      <div className="background-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Header / Navigation */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#home" className="logo" onClick={() => handleNavClick('home')}>
            💻 ABDULLAH<span>.dev</span>
          </a>

          {/* Desktop links */}
          <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <li>
              <a
                href="#home"
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('home') }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('about') }}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('skills') }}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('experience') }}
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('projects') }}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('contact') }}
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="/Muhammad_Abdullah_Resume.pdf"
                className="btn btn-primary"
                download="Muhammad_Abdullah_Resume.pdf"
                style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
              >
                <Download size={15} /> Resume
              </a>
            </li>
          </ul>

          {/* Mobile hamburger button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="section hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="badge-pill">
              <Sparkles size={16} /> Available for high-impact roles
            </div>
            <h1 className="hero-title">
              Hi, I'm <span className="text-gradient-rainbow">Muhammad Abdullah</span>
            </h1>
            <h2 className="hero-subtitle">
              Developer · Tech Leader
            </h2>
            <p className="hero-description">
              A 7th-semester Software Engineering student at Air University. I specialize in turning ideas into scalable, high-performance, and user-first digital experiences. Experienced in MERN, React Native, Figma, and offline-first enterprise applications.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); handleNavClick('projects') }}>
                Explore My Work <ChevronRight size={18} />
              </a>
              <a href="#contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); handleNavClick('contact') }}>
                Get In Touch
              </a>
            </div>
            <div className="hero-socials">
              <a
                href="https://github.com/Muhammad-Abdullah30"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-abdullah2003/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=ma4826295@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-avatar-wrapper">
              <div className="hero-avatar-glow"></div>
              <div className="hero-avatar-border"></div>
              <div className="hero-avatar">
                <img src={profileImg} alt="Muhammad Abdullah" className="hero-profile-img" />
              </div>
              <div className="tech-orbits">
                <div className="orbit-icon icon-react" title="React.js">
                  <Code size={20} />
                </div>
                <div className="orbit-icon icon-figma" title="Figma UI/UX">
                  <Palette size={20} />
                </div>
                <div className="orbit-icon icon-node" title="Node.js">
                  <Database size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge-pill">
              <Layers size={15} /> Professional Profile
            </div>
            <h2 className="section-title">About Me</h2>
            <p className="section-desc">
              Bridging the gap between engineering rigor and creative layout.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-details">
              <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
                Turning Complex Coding Problems Into Clean Solutions
              </h3>
              <p className="about-text">
                I am a passionate Software Engineering student graduating in 2026. My focus is on full-stack MERN engineering, native mobile frameworks (React Native), and user experiences designed on solid UX/UI blueprints.
              </p>
              <p className="about-text">
                Beyond standard programming, I bring co-founder and CTO-level perspective from scaling Homstels, managing distributed teams on ClickUp, automating workflows, and negotiating partnerships.
              </p>

              <div className="about-info-grid">
                <div className="info-item">
                  <span className="info-label">University</span>
                  <span className="info-value">Air University, Islamabad</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Degree</span>
                  <span className="info-value">Bachelors in Software Engineering</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email</span>
                  <span className="info-value">ma4826295@gmail.com</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Phone</span>
                  <span className="info-value">0315-0544624 / 0336-5024473</span>
                </div>
              </div>
            </div>

            <div className="about-stats">
              <div className="glass-card stat-card">
                <div className="stat-icon"><Briefcase size={22} /></div>
                <span className="stat-number">5+</span>
                <span className="stat-title">Internships & Roles</span>
              </div>
              <div className="glass-card stat-card">
                <div className="stat-icon"><Layers size={22} /></div>
                <span className="stat-number">10+</span>
                <span className="stat-title">Projects Shipped</span>
              </div>
              <div className="glass-card stat-card">
                <div className="stat-icon"><Award size={22} /></div>
                <span className="stat-number">98.5</span>
                <span className="stat-title">NSCT Percentile</span>
              </div>
              <div className="glass-card stat-card">
                <div className="stat-icon"><GraduationCap size={22} /></div>
                <span className="stat-number">3.79</span>
                <span className="stat-title">CGPA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <div className="badge-pill">
              <Cpu size={15} /> Technical Competence
            </div>
            <h2 className="section-title">My Skillset</h2>
            <p className="section-desc">
              A comprehensive view of my developer tools, backend databases, creative suites, and leadership.
            </p>
          </div>

          <div className="skills-container">
            {/* Skills Tabs */}
            <ul className="skills-tabs">
              <li className="skills-tab-item">
                <button
                  className={`skills-tab-btn ${activeTab === 'frontend' ? 'active' : ''}`}
                  onClick={() => setActiveTab('frontend')}
                >
                  <Code size={16} /> Frontend
                </button>
              </li>
              <li className="skills-tab-item">
                <button
                  className={`skills-tab-btn ${activeTab === 'backend' ? 'active' : ''}`}
                  onClick={() => setActiveTab('backend')}
                >
                  <Database size={16} /> Backend/DB
                </button>
              </li>
              <li className="skills-tab-item">
                <button
                  className={`skills-tab-btn ${activeTab === 'design-game' ? 'active' : ''}`}
                  onClick={() => setActiveTab('design-game')}
                >
                  <Palette size={16} /> Design/Game
                </button>
              </li>
              <li className="skills-tab-item">
                <button
                  className={`skills-tab-btn ${activeTab === 'leadership' ? 'active' : ''}`}
                  onClick={() => setActiveTab('leadership')}
                >
                  <Layers size={16} /> Leadership/Tools
                </button>
              </li>
            </ul>

            {/* Skills Grid */}
            <div className="skills-grid">
              {skillsData[activeTab].map((skill, index) => (
                <div key={index} className="glass-card skill-card">
                  <div className="skill-info">
                    <span className="skill-name">
                      <CheckCircle2 size={16} className="skill-icon-small" /> {skill.name}
                    </span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge-pill">
              <Briefcase size={15} /> Career Timeline
            </div>
            <h2 className="section-title">Work History</h2>
            <p className="section-desc">
              Hands-on engineering, product development, leadership roles, and fast-paced co-founding experience.
            </p>
          </div>

          <div className="experience-slider-wrapper">
            {/* Sidebar Tabs (Desktop) / Top Tabs (Mobile) */}
            <div className="experience-sidebar-tabs">
              {experiences.map((exp, idx) => {
                // Generate a short, readable tab title
                let tabName = exp.company.split(' ')[0]
                if (tabName.toLowerCase().startsWith('ui/ux')) tabName = 'UI/UX Design'

                return (
                  <button
                    key={idx}
                    className={`exp-tab-btn ${activeExp === idx ? 'active' : ''}`}
                    onClick={() => setActiveExp(idx)}
                  >
                    <span className="exp-tab-company">{tabName}</span>
                    <span className="exp-tab-role">{exp.role.split('(')[0]}</span>
                  </button>
                )
              })}
            </div>

            {/* Slide Card Area */}
            <div className="experience-slider-content">
              {experiences.map((exp, idx) => (
                <div
                  key={idx}
                  className={`experience-slide-card glass-card ${activeExp === idx ? 'active' : 'inactive'}`}
                >
                  <div className="timeline-header">
                    <div>
                      <h3 className="job-role">{exp.role}</h3>
                      <span className="company-name">
                        <Briefcase size={16} /> {exp.company}
                      </span>
                    </div>
                    <div className="job-date-location">
                      <span className="job-date">
                        <Calendar size={14} /> {exp.date}
                      </span>
                      <span className="job-location">
                        <MapPin size={14} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="job-bullets">
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="job-tags">
                    {exp.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {/* Slider Bottom Controls */}
              <div className="slider-controls">
                <button
                  className="control-arrow-btn"
                  onClick={() => setActiveExp((prev) => (prev === 0 ? experiences.length - 1 : prev - 1))}
                  title="Previous Position"
                >
                  &lt;
                </button>
                <div className="slider-dots">
                  {experiences.map((_, idx) => (
                    <span
                      key={idx}
                      className={`slider-dot ${activeExp === idx ? 'active' : ''}`}
                      onClick={() => setActiveExp(idx)}
                    ></span>
                  ))}
                </div>
                <button
                  className="control-arrow-btn"
                  onClick={() => setActiveExp((prev) => (prev === experiences.length - 1 ? 0 : prev + 1))}
                  title="Next Position"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <div className="badge-pill">
              <Layers size={15} /> Projects Portfolio
            </div>
            <h2 className="section-title">My Creations</h2>
            <p className="section-desc">
              A curated collection of web apps, mobile systems, desktop software, and designs I have brought to life.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="proj-filter-tabs">
            {[
              { key: 'all', label: 'All' },
              { key: 'web', label: 'Web Apps' },
              { key: 'mobile', label: 'Mobile' },
              { key: 'desktop-games', label: 'Desktop & Games' },
              { key: 'design-docs', label: 'Design & Docs' }
            ].map(({ key, label }) => (
              <button
                key={key}
                className={`proj-filter-btn ${projectFilter === key ? 'active' : ''}`}
                onClick={() => handleFilterChange(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Project Slider */}
          <div className="proj-slider-wrapper">
            {/* Main Card */}
            <div className="proj-slide-area">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`proj-slide-card glass-card ${activeProject === idx ? 'active' : 'inactive'}`}
                >
                  <div className="proj-slide-inner">
                    {/* Left: visual */}
                    <div className="proj-slide-visual">
                      <div className="proj-slide-icon-wrap">
                        {project.icon}
                      </div>
                      <span className="proj-slide-category">{project.category.replace('-', ' & ').toUpperCase()}</span>
                      <span className="proj-slide-counter">Project {idx + 1} of {filteredProjects.length}</span>
                    </div>
                    {/* Right: content */}
                    <div className="proj-slide-content">
                      <span className="proj-slide-subtitle">{project.subtitle}</span>
                      <h3 className="proj-slide-title">{project.title}</h3>
                      <p className="proj-slide-desc">{project.desc}</p>
                      <div className="proj-slide-tech">
                        {project.tech.map((t, i) => <span key={i}>{t}</span>)}
                      </div>
                      <div className="proj-slide-links">
                        <a
                          href="https://github.com/Muhammad-Abdullah30"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <Github size={16} /> Code
                        </a>
                        <a
                          href="https://www.linkedin.com/in/muhammad-abdullah2003/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <ExternalLink size={16} /> Demo
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="slider-controls">
              <button
                className="control-arrow-btn"
                onClick={() => setActiveProject(p => (p === 0 ? filteredProjects.length - 1 : p - 1))}
              >&lt;</button>
              <div className="slider-dots">
                {filteredProjects.map((_, idx) => (
                  <span
                    key={idx}
                    className={`slider-dot ${activeProject === idx ? 'active' : ''}`}
                    onClick={() => setActiveProject(idx)}
                  />
                ))}
              </div>
              <button
                className="control-arrow-btn"
                onClick={() => setActiveProject(p => (p === filteredProjects.length - 1 ? 0 : p + 1))}
              >&gt;</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge-pill">
              <Mail size={15} /> Reach Out
            </div>
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-desc">
              Have a high-impact position, a freelance contract, or just want to chat? Shoot me a message!
            </p>
          </div>

          <div className="contact-grid">
            {/* Sidebar info */}
            <div className="contact-sidebar">
              <div className="glass-card contact-card-sidebar">
                <ul className="contact-info-list">
                  <li className="contact-info-item">
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=ma4826295@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-icon contact-info-icon-link"
                    >
                      <Mail />
                    </a>
                    <div className="contact-info-content">
                      <h4>Email Me</h4>
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=ma4826295@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ma4826295@gmail.com
                      </a>
                    </div>
                  </li>
                  <li className="contact-info-item">
                    <div className="contact-info-icon"><Phone /></div>
                    <div className="contact-info-content">
                      <h4>Call / WhatsApp</h4>
                      <p>0315-0544624 / 0336-5024473</p>
                    </div>
                  </li>
                  <li className="contact-info-item">
                    <div className="contact-info-icon"><MapPin /></div>
                    <div className="contact-info-content">
                      <h4>Location</h4>
                      <p>Islamabad, Pakistan</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* LinkedIn PDF Download */}
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>LinkedIn Profile Archive</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  You can also download a summarized PDF capture of my LinkedIn credentials and endorsements.
                </p>
                <a
                  href="/LinkedIn_Profile.pdf"
                  className="btn btn-secondary"
                  download="Muhammad_Abdullah_LinkedIn.pdf"
                >
                  <Download size={16} /> Download LinkedIn PDF
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="glass-card contact-form-wrapper">
              <form onSubmit={handleFormSubmit}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="John Doe"
                    />
                    {formErrors.name && <span className="form-error">{formErrors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="john@example.com"
                    />
                    {formErrors.email && <span className="form-error">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Project Inquiry / Job Opportunity"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Describe your project, timeline, or job scope..."
                  ></textarea>
                  {formErrors.message && <span className="form-error">{formErrors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary form-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Sending Message...</>
                  ) : (
                    <>Send Message <ChevronRight size={18} /></>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            💻 ABDULLAH<span>.dev</span>
          </div>
          <div className="footer-text">
            © {new Date().getFullYear()} Muhammad Abdullah. All rights reserved. Crafted with React, Vite & Custom CSS.
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="success-modal-backdrop" onClick={() => setShowSuccessModal(false)}>
          <div className="glass-card success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="success-modal-icon">
              <Check />
            </div>
            <h3>Message Sent!</h3>
            <p>
              Thank you for reaching out, Muhammad Abdullah has received your inquiry and will respond within 24 hours.
            </p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
