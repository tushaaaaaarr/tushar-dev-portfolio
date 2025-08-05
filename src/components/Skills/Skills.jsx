import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaPython, 
  FaGitAlt, FaDocker, FaAws, FaDatabase, FaCloud, FaRobot,
  FaJava,
  FaDeploydog
} from 'react-icons/fa';
import { 
  SiTypescript, SiExpress, SiMongodb, SiMysql, 
  SiPostgresql, SiFlask, SiFastapi, SiVuedotjs,
  SiTerraform, SiLangchain
} from 'react-icons/si';
import AzureIcon from '../../assets/azure.png';
import './Skills.css';

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.3 });
  const [animatedSkills, setAnimatedSkills] = useState(new Set());

  const skillCategories = [
    {
      category: 'Backend Development',
      icon: <FaPython />,
      skills: [
        { name: 'Spring Boot', level: 90, icon: <FaJava /> },
        { name: 'FastAPI', level: 92, icon: <SiFastapi /> },
        { name: 'Flask', level: 88, icon: <SiFlask /> }
      ]
    },
    {
      category: 'Frontend Development',
      icon: <FaReact />,
      skills: [
        { name: 'React.js', level: 90, icon: <FaReact /> },
        { name: 'Vue.js', level: 85, icon: <SiVuedotjs /> },
        { name: 'JavaScript', level: 92, icon: <FaJs /> }
      ]
    },
    {
      category: 'Databases',
      icon: <FaDatabase />,
      skills: [
        { name: 'MongoDB', level: 88, icon: <SiMongodb /> },
        { name: 'PostgreSQL', level: 85, icon: <SiPostgresql /> }
      ]
    },
    {
      category: 'Deployment & DevOps',
      icon: <FaDeploydog />,
      skills: [
        { name: 'AWS', level: 85, icon: <FaAws /> },
        { name: 'CI/CD', level: 82, icon: <FaCloud /> },
        { name: 'Azure', level: 85, icon: <img src={AzureIcon} alt="Azure" style={{ width: '1em', height: '1em' }} /> },
        { name: 'Docker', level: 82, icon: <FaDocker /> },
        { name: 'Kubernetes', level: 82, icon: <FaDocker /> }
      ]
    },
    {
      category: 'AI/ML & Data Technologies',
      icon: <FaRobot />,
      skills: [
        { name: 'LLM Integration', level: 85, icon: <SiLangchain /> },
        { name: 'Process Mining', level: 80, icon: <FaPython /> },
        { name: 'Generative AI', level: 90, icon: <FaRobot /> },
        { name: 'LangChain', level: 85, icon: <SiLangchain /> },
        { name: 'LLMs', level: 88, icon: <FaRobot /> }
      ]
    },
    {
      category: 'Cloud Technologies',
      icon: <FaCloud />,
      skills: [
        { name: 'AWS Services', level: 92, icon: <FaAws /> },
        { name: 'Azure', level: 85, icon: <img src={AzureIcon} alt="Azure" style={{ width: '1em', height: '1em' }} /> },
        { name: 'Terraform', level: 80, icon: <SiTerraform /> },
        { name: 'Git/GitHub', level: 95, icon: <FaGitAlt /> },
        { name: 'Shell Scripting', level: 85, icon: <FaDatabase /> }
      ]
    }
  ];

  useEffect(() => {
    if (inView) {
      skillCategories.forEach((category, categoryIndex) => {
        category.skills.forEach((skill, skillIndex) => {
          setTimeout(() => {
            setAnimatedSkills(prev => new Set([...prev, `${categoryIndex}-${skillIndex}`]));
          }, (categoryIndex * 500) + (skillIndex * 100));
        });
      });
    }
  }, [inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const categoryVariants = {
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
    <section id="skills" className="skills" ref={ref}>
      <div className="skills-bg-animation">
        <div className="matrix-rain">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="matrix-column" style={{ left: `${i * 5}%` }}>
              {[...Array(20)].map((_, j) => (
                <span key={j} className="matrix-char">
                  {String.fromCharCode(0x30A0 + Math.random() * 96)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="skills-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">
            <span className="title-bracket">{'<'}</span>
            Technical Skills
            <span className="title-bracket">{'/>'}</span>
          </h2>
          <p className="section-subtitle">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.category}
              className="skill-category"
              variants={categoryVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(102, 126, 234, 0.2)"
              }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3 className="category-title">{category.category}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => {
                  const isAnimated = animatedSkills.has(`${categoryIndex}-${skillIndex}`);
                  
                  return (
                    <motion.div 
                      key={skill.name}
                      className="skill-item"
                      initial={{ opacity: 0, x: -30 }}
                      animate={isAnimated ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        duration: 0.5,
                        delay: skillIndex * 0.1
                      }}
                    >
                      <div className="skill-header">
                        <div className="skill-name-container">
                          <span className="skill-icon">{skill.icon}</span>
                          <span className="skill-name">{skill.name}</span>
                        </div>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      
                      <div className="skill-bar">
                        <motion.div 
                          className="skill-progress"
                          initial={{ width: 0 }}
                          animate={isAnimated ? { width: `${skill.level}%` } : {}}
                          transition={{ 
                            duration: 1.5,
                            delay: skillIndex * 0.1 + 0.3,
                            ease: "easeOut"
                          }}
                        >
                          <div className="skill-glow"></div>
                        </motion.div>
                      </div>

                      <div className="skill-particles">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="particle"
                            animate={{
                              opacity: [0, 1, 0],
                              scale: [0, 1, 0]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.2
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="skills-stats"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="stat-item">
            <span className="stat-number">15+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">6+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">1.5+</span>
            <span className="stat-label">Years Experience</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
