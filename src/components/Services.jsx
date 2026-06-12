import React from 'react'
import { motion } from 'framer-motion'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: '🎓',
      title: 'Technical Training',
      description: 'Hands-on training in Python, FastAPI, Django, GenAI, RAG, MLOps, AWS, and DevOps',
      features: [
        'Live coding sessions',
        'Real-world project implementation',
        'Architecture demos',
        'Best practices & patterns'
      ]
    },
    {
      icon: '🤝',
      title: '1:1 Mentoring',
      description: 'Personalized one-on-one mentoring tailored to your career goals',
      features: [
        'Personalized learning path',
        'Direct access to mentor',
        'Real-time problem solving',
        'Career roadmap planning'
      ]
    },
    {
      icon: '💼',
      title: 'Interview Preparation',
      description: 'Comprehensive interview prep for AI/ML, Backend, and Cloud roles',
      features: [
        'Mock interviews',
        'DSA problem solving',
        'System design practice',
        'Behavioral interview prep'
      ]
    },
    {
      icon: '📝',
      title: 'Profile Optimization',
      description: 'LinkedIn & Naukri profile enhancement to attract recruiters',
      features: [
        'LinkedIn headline & summary',
        'Naukri profile optimization',
        'Resume review & formatting',
        'Portfolio guidance'
      ]
    },
    {
      icon: '🚀',
      title: 'Career Guidance',
      description: 'Strategic career advice for tech professionals and freshers',
      features: [
        'Career path planning',
        'Skill gap analysis',
        'Job search strategies',
        'Salary negotiation tips'
      ]
    }
  ]

  return (
    <section className="services-section" id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Services Offered</h2>
          <p className="section-subtitle">
            Comprehensive training, mentorship, and career guidance to help you succeed in tech
          </p>

          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="services-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3>Ready to Level Up Your Tech Career?</h3>
            <p>Whether you're a fresher or experienced professional, I can help you achieve your goals through personalized mentoring and guidance</p>
            <div className="cta-buttons">
              <a href="https://calendly.com/pallavanand757/30min" className="cta-button calendar-btn" target="_blank" rel="noopener noreferrer">
                📅 Schedule a Call →
              </a>
              <a href="mailto:pallavanand757@gmail.com?subject=Service Inquiry" className="cta-button email-btn" target="_blank" rel="noopener noreferrer">
                📧 Email Me →
              </a>
            </div>
            <p className="cta-note">Choose your preferred time or send me an email directly</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
