import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate, FaTrophy, FaCode, FaAward, FaBookOpen, FaDatabase, FaMedal } from 'react-icons/fa';
import { SiReact, SiAmazonwebservices, SiMongodb, SiGoogle } from 'react-icons/si';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Lovely Professional University',
      period: '2019 - 2023',
      location: 'Jalandhar, Punjab',
      description: 'Comprehensive computer science program with focus on software engineering, algorithms, and modern development practices.',
      achievements: ['CGPA: 7.8/10', 'Computer Science Specialization', 'Software Engineering Focus'],
      icon: FaGraduationCap,
      color: '#667eea'
    }
  ];

  const certifications = [
    { name: 'IGNITE by LTIMINDTREE - AWS Cloud & DevOps (98% score)', icon: SiAmazonwebservices, color: '#ff9900' },
    { name: 'Modern Big Data Specialization with SQL', icon: FaDatabase, color: '#47a248' },
    { name: 'National Science Olympiad Finalist', icon: FaTrophy, color: '#4285f4' },
    { name: 'Best Project & Entertainment Manager at LTIM Academy', icon: FaAward, color: '#61dafb' },
    { name: 'One day District Magistrate', icon: FaMedal, color: '#764ba2' }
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
    <section id="education" className="education">
      <div className="matrix-bg">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="matrix-line" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${Math.random() * 3 + 2}s`
          }}>
            {Array.from({length: 10}, (_, j) => (
              <span key={j} className="matrix-char">
                {String.fromCharCode(0x30A0 + Math.random() * 96)}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="education-container">
        <motion.h2 
          className="section-title cyber-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaBookOpen className="title-icon" />
          <span className="glitch" data-text="EDUCATION.SYS">EDUCATION.SYS</span>
        </motion.h2>
        
        <motion.div 
          className="education-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="education-section">
            <motion.h3 variants={itemVariants} className="subsection-title">
              <span className="terminal-prefix">&gt;_</span> Academic Background
            </motion.h3>
            <div className="education-list">
              {educationData.map((edu, index) => {
                const IconComponent = edu.icon;
                return (
                  <motion.div 
                    key={index} 
                    className="education-item"
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: `0 10px 30px ${edu.color}20`
                    }}
                  >
                    <div className="education-icon" style={{ backgroundColor: edu.color }}>
                      <IconComponent />
                    </div>
                    <div className="education-details">
                      <div className="education-header">
                        <h4 className="degree-title">{edu.degree}</h4>
                        <span className="period-badge">{edu.period}</span>
                      </div>
                      <h5 className="institution">{edu.institution}</h5>
                      <p className="description">{edu.description}</p>
                      <ul className="achievements">
                        {edu.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>
                            <FaTrophy className="achievement-icon" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="certifications-section">
            <motion.h3 variants={itemVariants} className="subsection-title">
              <span className="terminal-prefix">&gt;_</span> Certifications
            </motion.h3>
            <div className="certifications-grid">
              {certifications.map((cert, index) => {
                const IconComponent = cert.icon;
                return (
                  <motion.div 
                    key={index} 
                    className="certification-item"
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: 10,
                      boxShadow: `0 10px 25px ${cert.color}30`
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="cert-icon" style={{ color: cert.color }}>
                      <IconComponent />
                    </div>
                    <span className="cert-name">{cert.name}</span>
                    <div className="cert-glow" style={{ backgroundColor: cert.color }}></div>
                    <FaCertificate className="cert-badge" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
