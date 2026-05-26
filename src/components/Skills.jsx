import React from 'react'
import { motion } from 'framer-motion'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: ['Python', 'FastAPI', 'Django', 'REST API', 'GraphQL', 'Microservices']
    },
    {
      title: 'AI/ML & GenAI',
      icon: '🤖',
      skills: ['LLMs', 'RAG Systems', 'Agentic AI', 'Langchain', 'Vector Databases', 'Prompt Engineering']
    },
    {
      title: 'Cloud & Infrastructure',
      icon: '☁️',
      skills: ['AWS', 'SageMaker', 'Lambda', 'EC2', 'S3', 'CloudFormation']
    },
    {
      title: 'DevOps & MLOps',
      icon: '🔄',
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'MLflow', 'Airflow', 'CI/CD']
    },
    {
      title: 'Data Engineering',
      icon: '📊',
      skills: ['Kafka', 'Spark', 'PostgreSQL', 'MongoDB', 'Redis', 'ETL Pipelines']
    },
    {
      title: 'Training & Mentorship',
      icon: '🎓',
      skills: ['Python Training', 'AI/ML Workshops', 'Architecture Demos', 'Code Reviews', 'Technical Mentoring', 'Corporate Training']
    }
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-subtitle">
            Comprehensive skill set spanning AI/ML, Backend Engineering, Cloud, and Technical Training
          </p>

          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                className="skill-category"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="category-header">
                  <span className="category-icon">{category.icon}</span>
                  <h3 className="category-title">{category.title}</h3>
                </div>
                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
