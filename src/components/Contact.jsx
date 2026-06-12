import React from 'react'
import { motion } from 'framer-motion'
import './Contact.css'

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            Open to corporate training opportunities, AI/ML consulting, and technical mentorship
          </p>

          <div className="contact-content">
            <div className="contact-info">
              <motion.a
                href="mailto:pallavanand757@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="contact-icon">📧</div>
                <h3>Email</h3>
                <span className="contact-link">pallavanand757@gmail.com</span>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/pallav-anand-8a32a625a/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="contact-icon">💼</div>
                <h3>LinkedIn</h3>
                <span className="contact-link">Connect on LinkedIn</span>
              </motion.a>

              <motion.a
                href="https://github.com/pallavanand305"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="contact-icon">💻</div>
                <h3>GitHub</h3>
                <span className="contact-link">View My Code</span>
              </motion.a>

              <motion.a
                href="https://leetcode.com/u/KhruMSW2fR/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="contact-icon">🏆</div>
                <h3>LeetCode</h3>
                <span className="contact-link">Coding Profile</span>
              </motion.a>
            </div>

            <div className="training-cta">
              <h3>Looking for Technical Training & Career Guidance?</h3>
              <p>I offer comprehensive services to accelerate your tech career:</p>
              <ul>
                <li>Python Backend Development (FastAPI, Django, REST APIs)</li>
                <li>GenAI & LLM Applications (RAG, Agentic AI)</li>
                <li>Cloud & DevOps (AWS, Docker, Kubernetes)</li>
                <li>MLOps & AI Infrastructure</li>
                <li>Enterprise Architecture & Best Practices</li>
                <li>1:1 Mentoring & Personalized Guidance</li>
                <li>Interview Preparation & Cracking Strategies</li>
                <li>LinkedIn Profile Optimization</li>
                <li>Naukri.com Profile Enhancement</li>
                <li>Resume Review & Career Guidance</li>
              </ul>
              <a href="mailto:pallavanand757@gmail.com?subject=Training & Career Guidance Inquiry" className="training-button" target="_blank" rel="noopener noreferrer">
                Get Started →
              </a>
            </div>
          </div>

          <div className="footer">
            <p>© 2026 Pallav Anand. Built with React & Framer Motion</p>
            <p className="footer-tagline">Empowering developers through AI, Backend Engineering & Technical Training</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
