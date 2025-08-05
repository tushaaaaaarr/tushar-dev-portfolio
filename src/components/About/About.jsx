import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaCode, FaRocket, FaBrain, FaHeart, FaLightbulb } from 'react-icons/fa';
import { SiReact, SiFlask, SiJavascript, SiPython } from 'react-icons/si';
import './About.css';

const About = () => {
  const stats = [
    { icon: FaCode, number: '15+', label: 'Projects Completed', color: '#00ff41' },
    { icon: FaRocket, number: '1.5+', label: 'Years Experience', color: '#667eea' },
    { icon: FaBrain, number: '20+', label: 'Technologies Mastered', color: '#ff6b6b' },
    { icon: FaLightbulb, number: '30%', label: 'Performance Boost', color: '#ffd93d' }
  ];

  const skills = [
    { icon: SiReact, name: 'React', level: 95 },
    { icon: SiJavascript, name: 'JavaScript', level: 90 },
    { icon: SiFlask, name: 'Flask', level: 88 },
    { icon: SiPython, name: 'Python', level: 95 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="about">
      <div className="cyber-grid">
        {[...Array(100)].map((_, i) => (
          <div key={i} className="grid-cell" style={{
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 2 + 3}s`
          }}></div>
        ))}
      </div>

      <div className="about-container">
        <motion.h2 
          className="section-title cyber-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaUser className="title-icon" />
          <span className="glitch" data-text="ABOUT.EXE">ABOUT.EXE</span>
        </motion.h2>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="about-main">
            <motion.div variants={itemVariants} className="about-text">
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-buttons">
                    <span className="btn red"></span>
                    <span className="btn yellow"></span>
                    <span className="btn green"></span>
                  </div>
                  <span className="terminal-title">about_tushar.js</span>
                </div>
                <div className="terminal-body">
                  <div className="code-line">
                    <span className="line-number">01</span>
                    <span className="keyword">const</span> <span className="variable">developer</span> = <span className="operator">{'{'}</span>
                  </div>
                  <div className="code-line">
                    <span className="line-number">02</span>
                    &nbsp;&nbsp;<span className="property">name</span>: <span className="string">"Tushar Maheshwari"</span>,
                  </div>
                  <div className="code-line">
                    <span className="line-number">03</span>
                    &nbsp;&nbsp;<span className="property">role</span>: <span className="string">"Software Engineer at BlueVerse - SDLC Platform"</span>,
                  </div>
                  <div className="code-line">
                    <span className="line-number">04</span>
                    &nbsp;&nbsp;<span className="property">specialty</span>: <span className="string">"AI/ML & Full Stack Development"</span>,
                  </div>
                  <div className="code-line">
                    <span className="line-number">05</span>
                    &nbsp;&nbsp;<span className="property">company</span>: <span className="string">"LTIMindtree"</span>,
                  </div>
                  <div className="code-line">
                    <span className="line-number">06</span>
                    &nbsp;&nbsp;<span className="property">mission</span>: <span className="string">"Cloud Innovation"</span>
                  </div>
                  <div className="code-line">
                    <span className="line-number">07</span>
                    <span className="operator">{'}'}</span>;
                  </div>
                </div>
              </div>

              <div className="about-description">
                <p>
                  <FaLightbulb className="inline-icon" />
                  I am a dedicated Software Engineer with expertise in Generative AI and full-stack development. 
                  My passion lies in creating innovative cloud-based solutions using Azure, AWS and modern development frameworks. 
                  I excel at translating complex business requirements into elegant technical solutions.
                </p>
                <p>
                  <FaRocket className="inline-icon" />
                  At LTIMindtree, I develop automated engineering processes for network installations, real-time 
                  telemetry visualization systems and I have hands-on experience deploying web apps using platform like Azure AKS. I thrive in collaborative environments and contribute to cloud-technology 
                  adoption across cross-functional teams.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="about-visual">
              <div className="hologram-container">
                <div className="hologram-ring ring-1"></div>
                <div className="hologram-ring ring-2"></div>
                <div className="hologram-ring ring-3"></div>
                <div className="avatar-container">
                  <div className="avatar-glow"></div>
                  <FaUser className="avatar-icon" />
                </div>
                <div className="floating-skills">
                  {skills.map((skill, index) => {
                    const IconComponent = skill.icon;
                    return (
                      <motion.div
                        key={index}
                        className="skill-orb"
                        animate={{
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 3 + index,
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                        style={{
                          transform: `rotate(${index * 90}deg) translateX(120px) rotate(-${index * 90}deg)`
                        }}
                      >
                        <IconComponent />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="stats-grid">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div 
                  key={index}
                  className="stat-card"
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                    boxShadow: `0 20px 40px ${stat.color}30`
                  }}
                  style={{ '--accent-color': stat.color }}
                >
                  <div className="stat-icon">
                    <IconComponent />
                  </div>
                  <div className="stat-content">
                    <motion.h3 
                      className="stat-number"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      {stat.number}
                    </motion.h3>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                  <div className="stat-glow"></div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;