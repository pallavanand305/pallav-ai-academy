import React, { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import './Experience.css'

const Experience = () => {
  const [counters, setCounters] = useState({
    corporate: 0,
    total: 0,
    papers: 0
  })

  const controls = useAnimation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          controls.start('visible')
          animateCounters()
        }
      },
      { threshold: 0.2 }
    )

    const section = document.querySelector('.experience-section')
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [controls])

  const animateCounters = () => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps

      setCounters({
        corporate: Math.floor(3 * progress),
        total: Math.floor(5 * progress),
        papers: Math.floor(2 * progress)
      })

      if (step >= steps) {
        clearInterval(timer)
        setCounters({ corporate: 3, total: 5, papers: 2 })
      }
    }, interval)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

  const highlights = [
    'Enterprise AI systems',
    'Cloud-native backend development',
    'FastAPI & scalable APIs',
    'AWS infrastructure',
    'Kubernetes & Docker',
    'MLOps pipelines',
    'GenAI & RAG applications',
    'Real-world project mentorship',
    'Corporate technical training'
  ]

  return (
    <section className="experience-section">
      <div className="container">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="experience-content"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Professional Experience
          </motion.h2>

          <motion.p variants={itemVariants} className="experience-intro">
            Display professional experience in a premium animated timeline.
          </motion.p>

          {/* Stats Counter */}
          <motion.div variants={itemVariants} className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{counters.corporate}+</div>
              <div className="stat-label">Years Corporate Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{counters.total}+</div>
              <div className="stat-label">Years Total Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{counters.papers}</div>
              <div className="stat-label">Research Papers Published</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎓</div>
              <div className="stat-label">AI/ML Mentor & Corporate Trainer</div>
            </div>
          </motion.div>

          {/* Experience Summary */}
          <motion.div variants={itemVariants} className="experience-summary">
            <div className="summary-card">
              <h3>Experience Overview</h3>
              <ul>
                <li>
                  <strong>3+ Years</strong> Full-Time Corporate Experience (Amazon and other companies) 
                  in AI, Backend Engineering, AWS, DevOps, and MLOps
                </li>
                <li>
                  <strong>5+ Years</strong> Total Experience including Freelancing, Mentorship, 
                  and Corporate Training
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div variants={itemVariants} className="highlights-section">
            <h3 className="highlights-title">Technical Expertise</h3>
            <div className="highlights-grid">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="highlight-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <span className="highlight-icon">✓</span>
                  <span>{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div variants={itemVariants} className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="company-logo">
                  <span className="company-initial">🏢</span>
                </div>
                <h3 className="company-name">Corporate Experience</h3>
                <p className="timeline-description">
                  <strong>3+ years of full-time corporate experience</strong> including Amazon and other companies. 
                  Worked on scalable ML infrastructure, enterprise AI systems, and large-scale data pipelines 
                  using AWS, Kafka, Spark, SageMaker, and cloud-native technologies.
                </p>
                <div className="tech-tags">
                  <span className="tech-tag">AWS</span>
                  <span className="tech-tag">Kafka</span>
                  <span className="tech-tag">Spark</span>
                  <span className="tech-tag">SageMaker</span>
                  <span className="tech-tag">ML Infrastructure</span>
                  <span className="tech-tag">Enterprise AI</span>
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="company-logo freelance">
                  <span className="company-initial">💼</span>
                </div>
                <h3 className="company-name">Freelance & Consulting</h3>
                <p className="timeline-description">
                  Collaborated with multiple software companies and freelance clients on AI systems, 
                  backend engineering, DevOps automation, and scalable cloud solutions. Delivered 
                  technical training and mentorship to students and professionals.
                </p>
                <div className="tech-tags">
                  <span className="tech-tag">AI Systems</span>
                  <span className="tech-tag">Backend Engineering</span>
                  <span className="tech-tag">DevOps</span>
                  <span className="tech-tag">Cloud Solutions</span>
                  <span className="tech-tag">Technical Training</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
