import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaRocket, FaCode, FaLaptopCode, FaCogs, FaChartLine, FaCloud, FaRobot } from 'react-icons/fa';
import { SiAmazonwebservices, SiPython, SiReact, SiFlask, SiFastapi, SiVuedotjs, SiMongodb, SiJavascript, SiTypescript, SiTerraform } from 'react-icons/si';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'LTIMindtree',
      period: 'June 2024 - Present',
      location: 'Bengaluru, Karnataka',
      description: 'Building and enhancing BlueVerse, an AI-Native SDLC platform that automates the entire software delivery lifecycle using Agentic AI. Developed full-stack modules using FastAPI, React.js, and MongoDB. Integrated intelligent agents powered by LLMs and implemented CI/CD pipelines using Azure DevOps and AKS.',
      technologies: [SiFastapi, SiReact, SiMongodb],
      icon: FaRocket,
      color: '#00ff41'
    },
    {
      title: 'Graduate Engineering Trainee',
      company: 'LTIMindtree',
      period: 'March 2024 - May 2024',
      location: 'Bengaluru, Karnataka',
      description: 'Completed hands-on training in full-stack development, DevOps, and ML integrations. Developed a full-fledged application integrating internal custom LLM APIs using FastAPI and React.js. Gained experience in Docker & Kubernetes deployment on Azure & AWS.',
      technologies: [SiFastapi, SiReact, FaCloud],
      icon: FaCode,
      color: '#667eea'
    },
    {
      title: 'Intern',
      company: 'LTIMindtree',
      period: 'February 2023 - May 2023',
      location: 'Bengaluru, Karnataka',
      description: 'Learned fundamentals of shell scripting, web development, and AWS infrastructure. Deployed cloud environments using Terraform to manage EC2, S3, and RDS resources. Participated in infrastructure-as-code (IaC) team projects.',
      technologies: [SiAmazonwebservices, SiTerraform, FaCloud],
      icon: FaCloud,
      color: '#ff6b6b'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="experience" className="experience">
      <div className="circuit-bg">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="circuit-line" style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animationDelay: `${Math.random() * 3}s`
          }}></div>
        ))}
      </div>

      <div className="experience-container">
        <motion.h2 
          className="section-title cyber-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaBriefcase className="title-icon" />
          <span className="glitch" data-text="EXPERIENCE.LOG">EXPERIENCE.LOG</span>
        </motion.h2>

        <motion.div 
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="timeline-line">
            <div className="timeline-progress"></div>
          </div>
          
          {experiences.map((exp, index) => {
            const IconComponent = exp.icon;
            return (
              <motion.div 
                key={index} 
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                variants={itemVariants}
              >
                <div className="timeline-connector">
                  <div className="timeline-dot" style={{ backgroundColor: exp.color }}>
                    <IconComponent />
                  </div>
                </div>
                
                <motion.div 
                  className="timeline-content"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: `0 20px 40px ${exp.color}20`
                  }}
                  style={{ '--accent-color': exp.color }}
                >
                  <div className="content-header">
                    <div className="job-info">
                      <h3 className="job-title">{exp.title}</h3>
                      <h4 className="company-name">{exp.company}</h4>
                    </div>
                    <span className="period-badge">{exp.period}</span>
                  </div>
                  
                  <p className="job-description">{exp.description}</p>
                  
                  <div className="technologies">
                    <span className="tech-label">Technologies:</span>
                    <div className="tech-icons">
                      {exp.technologies.map((Tech, techIndex) => (
                        <motion.div
                          key={techIndex}
                          className="tech-icon"
                          whileHover={{ 
                            scale: 1.2,
                            rotate: 360
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <Tech />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="achievement-indicator">
                    <FaChartLine />
                    <span>High Impact Role</span>
                  </div>
                  
                  <div className="glow-effect"></div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div 
          className="skills-summary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="skills-title">
            <FaCogs className="skills-icon" />
            Core Technologies Mastered
          </h3>
          <div className="skills-orbit">
            {[SiReact, SiMongodb, SiJavascript, SiTypescript, SiPython].map((Skill, index) => (
              <motion.div
                key={index}
                className="skill-planet"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 10 + index * 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  transform: `rotate(${index * 60}deg) translateX(150px) rotate(-${index * 60}deg)`
                }}
              >
                <Skill />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
