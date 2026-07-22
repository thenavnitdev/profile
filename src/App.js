import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaCode,
  FaDatabase,
  FaTools,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaCertificate,
  FaRocket,
  FaChevronUp,
  FaUsers,
  FaProjectDiagram,
  FaCodeBranch,
  FaTrophy,
  FaExternalLinkAlt,
  FaCalendarAlt,
  FaCheckCircle
} from 'react-icons/fa';
import './App.css';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="App">
      {/* Progress Bar */}
      <motion.div
        className="progress-bar"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <motion.nav 
        className="navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="nav-container">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            NK
          </motion.div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            NAVNIT KUMAR
          </motion.h1>
          <motion.p
            className="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            MERN Stack Developer
          </motion.p>
          <motion.div
            className="hero-contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a href="tel:+919415807415" className="contact-item">
              <FaPhone /> +91-9415807415
            </a>
            <span className="separator">⋄</span>
            <a href="mailto:thenavnitdev@gmail.com" className="contact-item">
              <FaEnvelope /> thenavnitdev@gmail.com
            </a>
            <span className="separator">⋄</span>
            <span className="contact-item">
              <FaMapMarkerAlt /> Naikot, Mughalsarai, Chandauli, UP, 232120
            </span>
          </motion.div>
          <motion.div
            className="hero-social"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.a
              href="https://github.com/thenavnitdev"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/navnit-kumar-3a556022b"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin />
            </motion.a>
          </motion.div>
          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              ↓ Scroll Down
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="section stats-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="stats-grid">
            {[
              { icon: <FaProjectDiagram />, number: '10+', label: 'Projects Completed', color: '#6366f1' },
              { icon: <FaUsers />, number: '500+', label: 'Active Users', color: '#8b5cf6' },
              { icon: <FaCodeBranch />, number: '50+', label: 'GitHub Contributions', color: '#ec4899' },
              { icon: <FaTrophy />, number: '300+', label: 'Coding Challenges', color: '#10b981' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="stat-icon" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <motion.h3
                  className="stat-number"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  {stat.number}
                </motion.h3>
                <p className="stat-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Objective Section */}
      <section id="about" className="section objective-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaRocket /> About Me
          </motion.h2>
          <motion.div className="objective-card" variants={itemVariants}>
            <p>
              MERN Stack Developer with experience in building responsive web applications using React.js, 
              Node.js, Express.js, and MongoDB. Passionate about problem solving, writing clean code, and 
              contributing to impactful projects. Seeking opportunities to grow as a full-stack developer 
              and deliver scalable solutions.
            </p>
            <div className="objective-highlights">
              <div className="highlight-item">
                <FaCheckCircle /> <span>Full-Stack Development Expertise</span>
              </div>
              <div className="highlight-item">
                <FaCheckCircle /> <span>Modern Web Technologies</span>
              </div>
              <div className="highlight-item">
                <FaCheckCircle /> <span>Clean & Scalable Code</span>
              </div>
              <div className="highlight-item">
                <FaCheckCircle /> <span>Problem-Solving Mindset</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section id="education" className="section education-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaGraduationCap /> Education
          </motion.h2>
          <div className="education-grid">
            <motion.div
              className="education-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="education-header">
                <h3>B.Tech in Computer Science</h3>
                <span className="education-year">2023 – 2026 (Pursuing)</span>
              </div>
              <p className="education-institute">Deen Dayal Upadhyay Gorakhpur University, Gorakhpur</p>
              <div className="education-badge">No backlogs</div>
            </motion.div>
            <motion.div
              className="education-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="education-header">
                <h3>Diploma in Computer Science</h3>
                <span className="education-year">2019 – 2022</span>
              </div>
              <p className="education-institute">Government Polytechnic, Aurai Bhadohi</p>
              <div className="education-badge">Percentage: 71.5%</div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaCode /> Technical Skills
          </motion.h2>
          
          {/* Tech Stack Progress Bars */}
          <motion.div className="tech-stack-section" variants={itemVariants}>
            <h3 className="tech-stack-title">Core Technologies</h3>
            <div className="tech-stack-grid">
              {[
                { name: 'React.js', level: 90, color: '#61dafb' },
                { name: 'Node.js', level: 85, color: '#339933' },
                { name: 'MongoDB', level: 80, color: '#47a248' },
                { name: 'JavaScript', level: 90, color: '#f7df1e' },
                { name: 'Express.js', level: 85, color: '#000000' },
                { name: 'HTML/CSS', level: 95, color: '#e34c26' }
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="tech-progress-item"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="tech-header">
                    <span className="tech-name">{tech.name}</span>
                    <span className="tech-percentage">{tech.level}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <motion.div
                      className="progress-bar-fill"
                      style={{ 
                        width: `${tech.level}%`,
                        background: tech.color
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="skills-container">
            <motion.div className="skill-category" variants={itemVariants}>
              <h3><FaCode /> Frontend</h3>
              <div className="skill-tags">
                {['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'JSX', 'Bootstrap', 'Tailwind CSS'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            <motion.div className="skill-category" variants={itemVariants}>
              <h3><FaDatabase /> Backend & Database</h3>
              <div className="skill-tags">
                {['Node.js', 'Express.js', 'MongoDB', 'Mongoose'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            <motion.div className="skill-category" variants={itemVariants}>
              <h3><FaTools /> Tools & Others</h3>
              <div className="skill-tags">
                {['Redux', 'API Integration', 'Git', 'GitHub', 'VS Code', 'Postman', 'npm'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            <motion.div className="skill-category" variants={itemVariants}>
              <h3>Soft Skills</h3>
              <div className="skill-tags">
                {['Time Management', 'Critical Thinking', 'Problem Solving', 'Growth Mindset'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="skill-tag soft-skill"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaRocket /> Projects
          </motion.h2>
          <div className="projects-grid">
            {[
              {
                title: 'Portfolio Website',
                description: 'Built with React.js and hosted on Netlify showcasing projects and technical skills.',
                tech: ['React.js', 'CSS3', 'Netlify'],
                features: ['Responsive Design', 'Smooth Animations', 'Modern UI/UX']
              },
              {
                title: 'CRUD User Management System',
                description: 'Full-stack MERN project with authentication, authorization, and database operations.',
                tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
                features: ['JWT Authentication', 'Role-based Access', 'RESTful API']
              },
              {
                title: 'Weather App',
                description: 'Real-time weather tracker using React.js and OpenWeatherMap API.',
                tech: ['React.js', 'API Integration'],
                features: ['Real-time Data', 'Location-based', 'Interactive UI']
              },
              {
                title: 'Task Manager App',
                description: 'Developed a productivity app with JWT authentication, MongoDB storage, and responsive UI.',
                tech: ['React.js', 'Node.js', 'MongoDB', 'JWT'],
                features: ['User Authentication', 'CRUD Operations', 'Task Filtering']
              }
            ].map((project, index) => (
              <motion.div
                key={project.title}
                className="project-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <FaExternalLinkAlt className="project-link-icon" />
                </div>
                <p>{project.description}</p>
                <div className="project-features">
                  {project.features.map((feature, idx) => (
                    <span key={idx} className="feature-badge">
                      <FaCheckCircle /> {feature}
                    </span>
                  ))}
                </div>
                <div className="project-tech">
                  {project.tech.map(tech => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Major Projects Section */}
      <section className="section major-projects-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaAward /> Major Projects
          </motion.h2>
          <div className="major-projects-grid">
            <motion.div
              className="major-project-card"
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="project-icon">🧠</div>
              <h3>MedMind AI – Mental Health Assistant</h3>
              <span className="project-period">June 2025 – Ongoing</span>
              <p>
                Python-based AI assistant to detect emotional distress, track moods, and provide resources. 
                Integrated NLP for text classification using labeled datasets.
              </p>
              <div className="project-tech">
                <span className="tech-badge">Python</span>
                <span className="tech-badge">NLP</span>
                <span className="tech-badge">AI/ML</span>
              </div>
            </motion.div>
            <motion.div
              className="major-project-card"
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="project-icon">🏢</div>
              <h3>Samsung Innovation Campus Project</h3>
              <span className="project-period">June 2024 – July 2024</span>
              <p>
                Web-based database management portal with HTML, CSS, MySQL, and Python. Developed login 
                system with admin/user roles for controlled database access.
              </p>
              <div className="project-tech">
                <span className="tech-badge">HTML</span>
                <span className="tech-badge">CSS</span>
                <span className="tech-badge">MySQL</span>
                <span className="tech-badge">Python</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Experience Timeline Section */}
      <section id="experience" className="section experience-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaBriefcase /> Professional Experience
          </motion.h2>
          <div className="timeline">
            <motion.div
              className="timeline-item"
              variants={itemVariants}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Web Development Intern</h3>
                  <span className="timeline-company">The Developers Arena</span>
                </div>
                <div className="timeline-period">
                  <FaCalendarAlt /> Sept 2025 – Present
                </div>
                <ul className="timeline-details">
                  <li>Contributing to full-stack MERN projects including RESTful API development and React-based user interfaces.</li>
                  <li>Implementing authentication, state management (Redux), and database operations using MongoDB.</li>
                  <li>Collaborating with senior developers through GitHub, Agile practices, and code reviews.</li>
                  <li>Gaining hands-on experience with deployment tools and real-world project workflows.</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Certifications Section */}
      <section className="section certifications-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaCertificate /> Certifications & Trainings
          </motion.h2>
          <div className="certifications-grid">
            {[
              {
                title: 'Python Training',
                provider: 'GeeksforGeeks',
                description: 'Fundamentals of Python, OOP, SQL database integration, and GUI development.'
              },
              {
                title: 'Web Designing',
                provider: 'Internshala',
                description: 'HTML, CSS, PHP, MySQL, React.js, MongoDB, and JavaScript for full-stack website development.'
              },
              {
                title: 'Git & GitHub for Developers',
                provider: 'Best Practices',
                description: 'Best practices for version control, pull requests, and collaboration in teams.'
              }
            ].map((cert, index) => (
              <motion.div
                key={cert.title}
                className="certification-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3>{cert.title}</h3>
                <p className="cert-provider">{cert.provider}</p>
                <p className="cert-description">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Achievements Section */}
      <section className="section achievements-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaAward /> Achievements
          </motion.h2>
          <div className="achievements-list">
            {[
              'Selected for Samsung Innovation Campus project (2024).',
              'Built projects with 500+ users accessing online portfolio/hosted apps.',
              'Active contributor on GitHub with open-source MERN projects.',
              'Solved 300+ coding challenges on platforms like LeetCode/HackerRank.'
            ].map((achievement, index) => (
              <motion.div
                key={index}
                className="achievement-item"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <FaAward className="achievement-icon" />
                <span>{achievement}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Areas of Interest Section */}
      <section className="section interests-section">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            <FaRocket /> Areas of Interest
          </motion.h2>
          <motion.div
            className="interests-grid"
            variants={itemVariants}
          >
            {[
              'MERN Stack Development',
              'REST APIs',
              'Authentication Systems',
              'Cloud Deployment (Netlify/Heroku)',
              'Open-source Contributions'
            ].map((interest, index) => (
              <motion.div
                key={interest}
                className="interest-item"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {interest}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <motion.div
          className="container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="cta-content">
            <h2>Let's Build Something Amazing Together</h2>
            <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
            <div className="cta-buttons">
              <motion.a
                href="mailto:thenavnitdev@gmail.com"
                className="cta-button primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope /> Get In Touch
              </motion.a>
              <motion.a
                href="https://github.com/thenavnitdev"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub /> View My Work
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer/Contact Section */}
      <footer id="contact" className="footer">
        <motion.div
          className="container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2>Let's Connect</h2>
          <div className="footer-contact">
            <a href="mailto:thenavnitdev@gmail.com">
              <FaEnvelope /> thenavnitdev@gmail.com
            </a>
            <a href="tel:+919415807415">
              <FaPhone /> +91-9415807415
            </a>
            <div className="footer-social">
              <a href="https://github.com/thenavnitdev" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://linkedin.com/in/navnit-kumar-3a556022b" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
            </div>
          </div>
          <p className="footer-text">© 2025 Navnit Kumar. All rights reserved.</p>
        </motion.div>
      </footer>

      {/* Scroll to Top Button */}
      {isVisible && (
        <motion.button
          className="scroll-to-top"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaChevronUp />
        </motion.button>
      )}
    </div>
  );
}

export default App;
