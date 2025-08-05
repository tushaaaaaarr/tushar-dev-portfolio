import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaCode, FaRocket, FaLinkedin, FaGithub, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { SiReact } from 'react-icons/si';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/tushaaaaaarr', label: 'LinkedIn', color: '#0077b5' },
    { icon: FaGithub, href: 'https://github.com/tushaaaaaarr', label: 'GitHub', color: '#333' },
    { icon: FaTwitter, href: 'https://x.com/tushaaaaaarrrr', label: 'Twitter', color: '#1da1f2' },
    { icon: FaEnvelope, href: 'mailto:tushar@example.com', label: 'Email', color: '#ff6b6b' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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
    <footer className="footer">
      <div className="footer-matrix">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="matrix-column" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${Math.random() * 3 + 2}s`
          }}>
            {Array.from({length: 5}, (_, j) => (
              <span key={j} className="matrix-symbol">
                {String.fromCharCode(0x30A0 + Math.random() * 96)}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="footer-container">
        <motion.div 
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="footer-section brand-section">
            <div className="brand-logo">
              <FaCode className="brand-icon" />
              <h3 className="brand-name">
                <span className="glitch" data-text="TUSHAR.DEV">TUSHAR.DEV</span>
              </h3>
            </div>
            <p className="brand-description">
              <FaRocket className="inline-icon" />
              Crafting digital experiences with passion and precision. 
              Building the future, one line of code at a time.
            </p>
            <div className="tech-stack">
              <span className="tech-label">Built with:</span>
              <div className="tech-badges">
                <motion.div 
                  className="tech-badge"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <SiReact />
                  <span>React</span>
                </motion.div>
                <motion.div 
                  className="tech-badge"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                >
                  <FaHeart />
                  <span>Love</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="footer-section links-section">
            <h4 className="section-title">
              <span className="terminal-prefix">&gt;_</span> Navigation
            </h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href} className="footer-link">
                    <span className="link-marker">&#8250;</span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants} className="footer-section connect-section">
            <h4 className="section-title">
              <span className="terminal-prefix">&gt;_</span> Connect
            </h4>
            <div className="social-grid">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="social-item"
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: `0 5px 20px ${social.color}50`
                    }}
                    whileTap={{ scale: 0.95 }}
                    style={{ '--social-color': social.color }}
                  >
                    <IconComponent className="social-icon" />
                    <span className="social-label">{social.label}</span>
                    <div className="social-glow"></div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="copyright-section">
            <div className="terminal-line">
              <span className="prompt">tushar@portfolio:~$</span>
              <span className="command">echo "© {currentYear} All rights reserved"</span>
            </div>
            <div className="status-indicators">
              <div className="status-item">
                <span className="status-dot online"></span>
                <span>System Online</span>
              </div>
              <div className="status-item">
                <span className="status-dot"></span>
                <span>Ready for Collaboration</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;