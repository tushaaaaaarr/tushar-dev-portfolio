import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaCode, FaRocket, FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'BlueVerse - Enterprise SDLC Platform',
      description: 'Currently contributing to an enterprise-level AI-Native SDLC platform at LTIMindtree. Working with cutting-edge technologies to enhance software delivery lifecycle automation. Developing full-stack modules and implementing cloud-native solutions. Key Achievement: Contributed to 30% improvement in development efficiency through AI-driven automation. (Details limited due to confidentiality)',
      technologies: ['FastAPI', 'React.js', 'Cloud Native', 'Azure', 'AI/ML'],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&crop=center',
      featured: true,
      status: 'Enterprise'
    },
    {
      title: 'Indian Language Translator',
      description: 'Developed a state-of-the-art web application that seamlessly translates text between various Indian languages and English using Google\'s Generative AI. Features include support for 11 Indian languages, real-time translation, language swap function, and light/dark mode toggle.',
      technologies: ['React.js', 'FastAPI', 'Material-UI', 'Google Gen AI', 'Python', 'Axios'],
      image: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=600&h=400&fit=crop&crop=center',
      liveLink: '#',
      githubLink: 'https://github.com/tushaaaaaarr/Indian-Languages-Translator-AI',
      featured: true,
      status: 'Live'
    },
    {
      title: 'Project X - AI Chat Application',
      description: 'Developed a full-fledged web application enabling anonymous real-time chat. Integrated Generative AI capabilities using Gemini API to process user prompts and uploaded content.',
      technologies: ['Flask', 'Vue.js', 'Gemini API', 'WebSocket', 'Python'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center',
      liveLink: '#',
      githubLink: '#',
      featured: true,
      status: 'Live'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const projectVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Live': return '#00ff88';
      case 'Beta': return '#ffd700';
      case 'Development': return '#ff6b6b';
      case 'Prototype': return '#64ffda';
      default: return '#a8b2d1';
    }
  };

  return (
    <section id="projects" className="projects">
      <div className="projects-bg-effects">
        <div className="floating-cubes">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="cube"
              animate={{
                rotateX: [0, 360],
                rotateY: [0, 180]
              }}
              transition={{
                duration: Math.random() * 8 + 4,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>
      </div>

      <div className="projects-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">
            <FaCode className="title-icon" />
            Featured Projects
            <span className="title-accent">_</span>
          </h2>
          <p className="section-subtitle">
            A showcase of my latest work and creative solutions
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              variants={projectVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <div className="project-image-container">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <div className="project-links">
                    {project.status !== 'Enterprise' && (
                      <>
                    <motion.a
                      href={project.liveLink}
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo soon....</span>
                    </motion.a>
                    <motion.a
                      href={project.githubLink}
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub />
                      <span>Source</span>
                    </motion.a>
                  </>
                    )}
                  </div>
                </div>
                <div 
                  className="project-status"
                  style={{ '--status-color': getStatusColor(project.status) }}
                >
                  <span className="status-dot"></span>
                  {project.status}
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  {project.featured && (
                    <span className="featured-badge">
                      <FaRocket />
                      Featured
                    </span>
                  )}
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="tech-tag"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="project-footer">
                  <div className="project-meta">
                    <span className="project-type">Web App</span>
                    <span className="project-year">2024</span>
                  </div>
                </div>
              </div>

              <div className="project-glow"></div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3>Want to see more?</h3>
          <p>Check out my GitHub for additional projects and contributions</p>
          <motion.a
            href="https://github.com/tushaaaaaarr"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub />
            View All Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
