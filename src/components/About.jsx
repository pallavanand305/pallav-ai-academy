import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          
          <div className="about-content">
            <div className="about-text">
              <p className="about-paragraph">
                I'm a passionate <strong>AI Engineer and Corporate Trainer</strong> with a proven track record 
                of building enterprise-grade AI systems and empowering developers through hands-on technical training.
              </p>
              
              <p className="about-paragraph">
                With <strong>3+ years of full-time corporate experience</strong> (including Amazon and other companies) 
                and <strong>5+ years total experience</strong> including freelancing and mentorship, I specialize in:
              </p>
              
              <ul className="about-list">
                <li>🤖 <strong>GenAI & RAG Systems:</strong> Building intelligent AI assistants using LLMs and vector databases</li>
                <li>⚡ <strong>Backend Engineering:</strong> Scalable APIs with Python, FastAPI, Django, and REST architecture</li>
                <li>☁️ <strong>Cloud & DevOps:</strong> AWS infrastructure, Docker, Kubernetes, CI/CD pipelines</li>
                <li>🔄 <strong>MLOps:</strong> End-to-end ML pipelines with MLflow, Airflow, and SageMaker</li>
                <li>🎓 <strong>Technical Training:</strong> Mentoring students and professionals on AI/ML and backend technologies</li>
              </ul>
              
              <p className="about-paragraph">
                I'm currently focused on <strong>enterprise AI architecture</strong>, <strong>Agentic AI workflows</strong>, 
                and delivering practical, implementation-based training sessions that bridge the gap between theory and 
                real-world applications.
              </p>
            </div>
            
            <div className="about-stats">
              <div className="stat-box">
                <div className="stat-value">3+</div>
                <div className="stat-label">Years Corporate</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">5+</div>
                <div className="stat-label">Years Total</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">2</div>
                <div className="stat-label">Research Papers</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">500+</div>
                <div className="stat-label">Students Mentored</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
