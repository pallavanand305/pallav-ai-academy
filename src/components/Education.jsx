import React from 'react'
import { motion } from 'framer-motion'
import './Education.css'

const Education = () => {
  const education = [
    {
      degree: 'M.Tech in Computer Science Engineering',
      institution: 'Galgotias University',
      year: '2025',
      icon: '🎓'
    },
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'KIIT University',
      year: '2020',
      icon: '🎓'
    }
  ]

  const certifications = [
    'AWS Cloud Architecture & Services',
    'DevOps & CI/CD Pipelines',
    'MLOps & Model Deployment',
    'GenAI & Large Language Models',
    'RAG Systems & Vector Databases',
    'Agentic AI & Workflow Automation',
    'Python Backend Development',
    'FastAPI & Microservices',
    'Docker & Kubernetes',
    'Enterprise AI Implementation'
  ]

  return (
    <section className="education-section" id="education">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Education & Certifications</h2>

          <div className="education-content">
            <div className="education-column">
              <h3 className="column-title">Academic Background</h3>
              <div className="education-list">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="education-card"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="edu-icon">{edu.icon}</div>
                    <div className="edu-details">
                      <h4 className="edu-degree">{edu.degree}</h4>
                      <p className="edu-institution">{edu.institution}</p>
                      <span className="edu-year">{edu.year}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="certifications-column">
              <h3 className="column-title">Professional Expertise & Certifications</h3>
              <motion.div
                className="certifications-grid"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    className="cert-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="cert-check">✓</span>
                    {cert}
                  </motion.div>
                ))}
              </motion.div>
              <p className="cert-note">
                Hands-on experience with extensive practical implementation exposure in AI/ML backend engineering
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
