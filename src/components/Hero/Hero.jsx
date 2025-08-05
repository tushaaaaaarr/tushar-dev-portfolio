import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaLaptopCode, FaTerminal } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const titles = ['Software Engineer', 'AI & Full Stack Developer', 'Cloud Enthusiast'];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  });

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
      opacity: 1
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg-animation">
        <div className="floating-shapes">
          {/* Removed floating animation to prevent shaking */}
        </div>
      </div>

      <div className="hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-greeting">
            <span className="glitch" data-text="Hello, I'm">Hello, I'm</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="hero-name">
            <span className="text-gradient">TUSHAR MAHESHWARI</span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="hero-title-container">
            <span className="hero-title-prefix">&gt;_</span>
            <span className="hero-title-text">{text}</span>
            <span className="cursor">|</span>
          </motion.div>

          <motion.p variants={itemVariants} className="hero-description">
            <FaCode className="inline-icon" /> Creating agentic AI based solutions
            <br />
            <FaRocket className="inline-icon" /> Transforming complex requirements into elegant tech solutions
          </motion.p>

          <motion.div variants={itemVariants} className="hero-stats">
            <div className="stat-item">
              <FaLaptopCode />
              <span>LTIMindtree</span>
            </div>
            <div className="stat-item">
              <FaTerminal />
              <span>1.5+ Years</span>
            </div>
            <div className="stat-item">
              <FaCode />
              <span>Langchain</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-buttons">
            <motion.a 
              href="#contact" 
              className="btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Initialize Contact</span>
              <div className="btn-bg"></div>
            </motion.a>
            <motion.a 
              href="#projects" 
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Portfolio</span>
              <div className="btn-bg"></div>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="briefcase-container">
            <div className="static-briefcase">
              <div className="briefcase-icon">💼</div>
            </div>
          </div>
          
          <div className="code-simulation">
            <div className="code-header">
              <div className="code-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="code-title">portfolio.jsx</span>
            </div>
            <div className="code-content">
              <div className="code-line"><span className="code-number">1</span><span className="code-keyword">const</span> <span className="code-variable">developer</span> = {'{'}</div>
              <div className="code-line"><span className="code-number">2</span>  <span className="code-property">name</span>: <span className="code-string">'Tushar'</span>,</div>
              <div className="code-line"><span className="code-number">3</span>  <span className="code-property">skills</span>: [<span className="code-string">'React'</span>, <span className="code-string">'FastAPI'</span>, <span className="code-string">'AKS'</span>, <span className="code-string">'MongoDB'</span>],</div>
              <div className="code-line"><span className="code-number">4</span>  <span className="code-property">passion</span>: <span className="code-string">'Creating Amazing UIs, Deploying Applications, Cloud Solutions'</span>,</div>
              <div className="code-line"><span className="code-number">5</span>  <span className="code-property">deployments</span>: [<span className="code-string">'Azure Kubernetes Service'</span>, <span className="code-string">'MongoDB'</span>],</div>
              <div className="code-line"><span className="code-number">6</span>{'};'}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;