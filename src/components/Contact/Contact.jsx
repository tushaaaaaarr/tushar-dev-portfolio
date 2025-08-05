import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter, FaPaperPlane, FaRocket } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted:', formData);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'tushar.mah.0111@gmail.com',
      link: 'mailto:tushar.mah.0111@gmail.com',
      color: '#ff6b6b'
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91-8535035822',
      link: 'tel:+918535035822',
      color: '#4ecdc4'
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Bengaluru, Karnataka',
      link: '#',
      color: '#45b7d1'
    }
  ];

  const socialLinks = [
    { icon: FaLinkedin, label: 'LinkedIn', link: 'https://www.linkedin.com/in/tushaaaaaarr', color: '#0077b5' },
    { icon: FaGithub, label: 'GitHub', link: 'https://github.com/tushaaaaaarr', color: '#333' }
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
    <section id="contact" className="contact">
      <div className="data-stream">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="stream-line" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${Math.random() * 3 + 2}s`
          }}>
            {Array.from({length: 8}, (_, j) => (
              <span key={j} className="data-bit">
                {Math.random() > 0.5 ? '1' : '0'}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="contact-container">
        <motion.h2 
          className="section-title cyber-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaRocket className="title-icon" />
          <span className="glitch" data-text="CONTACT.SYS">CONTACT.SYS</span>
        </motion.h2>

        <motion.p 
          className="contact-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="terminal-prefix">&gt;_</span> Ready to collaborate? Let's build something amazing together.
        </motion.p>
        
        <motion.div 
          className="contact-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="contact-info-section">
            <h3 className="section-subtitle">
              <span className="terminal-prefix">&gt;_</span> Connection Protocols
            </h3>
            
            <div className="contact-info-grid">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <motion.a
                    key={index}
                    href={info.link}
                    className="contact-info-item"
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: `0 10px 30px ${info.color}30`
                    }}
                    whileTap={{ scale: 0.95 }}
                    style={{ '--accent-color': info.color }}
                  >
                    <div className="info-icon">
                      <IconComponent />
                    </div>
                    <div className="info-content">
                      <span className="info-label">{info.label}</span>
                      <span className="info-value">{info.value}</span>
                    </div>
                    <div className="info-glow"></div>
                  </motion.a>
                );
              })}
            </div>

            <div className="social-section">
              <h4 className="social-title">Social Networks</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 5,
                        boxShadow: `0 5px 20px ${social.color}50`
                      }}
                      whileTap={{ scale: 0.9 }}
                      style={{ '--social-color': social.color }}
                    >
                      <IconComponent />
                      <span>{social.label}</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-header">
                <h3>Initialize Communication</h3>
                <div className="form-status">
                  <span className="status-dot"></span>
                  <span>System Ready</span>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <div className="input-glow"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <div className="input-glow"></div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                  <div className="input-glow"></div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Enter your message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                  <div className="input-glow"></div>
                </div>
              </div>

              <motion.button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="btn-text">
                  {isSubmitting ? 'Transmitting...' : 'Send Message'}
                </span>
                <FaPaperPlane className="btn-icon" />
                <div className="btn-bg"></div>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
