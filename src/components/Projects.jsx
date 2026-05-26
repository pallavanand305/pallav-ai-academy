import React from 'react'
import { motion } from 'framer-motion'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'GenAI RAG-based AI Assistant',
      description: 'Built an intelligent AI assistant system using Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) for enterprise knowledge management.',
      tech: ['Python', 'LangChain', 'Vector DB', 'FastAPI', 'OpenAI'],
      icon: '🤖'
    },
    {
      title: 'Scalable ML Infrastructure',
      description: 'Designed and implemented scalable ML infrastructure processing large-scale data pipelines using AWS cloud-native technologies.',
      tech: ['AWS', 'SageMaker', 'Kafka', 'Spark', 'Docker'],
      icon: '⚡'
    },
    {
      title: 'Agentic AI Workflow System',
      description: 'Developed autonomous AI agent workflows for enterprise automation, integrating multiple AI models and decision-making capabilities.',
      tech: ['Python', 'LangGraph', 'FastAPI', 'Redis', 'PostgreSQL'],
      icon: '🔄'
    },
    {
      title: 'MLOps Pipeline Automation',
      description: 'Built end-to-end MLOps pipelines with automated model training, versioning, deployment, and monitoring using industry-standard tools.',
      tech: ['MLflow', 'Airflow', 'Kubernetes', 'Jenkins', 'AWS'],
      icon: '🚀'
    },
    {
      title: 'FastAPI Microservices Architecture',
      description: 'Architected and developed high-performance microservices using FastAPI with Docker containerization and Kubernetes orchestration.',
      tech: ['FastAPI', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis'],
      icon: '⚙️'
    },
    {
      title: 'Cloud-Native Backend Systems',
      description: 'Designed scalable backend systems with AWS infrastructure, implementing CI/CD pipelines and DevOps best practices.',
      tech: ['Python', 'AWS', 'Docker', 'Jenkins', 'Terraform'],
      icon: '☁️'
    }
  ]

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world implementations showcasing expertise in AI/ML, Backend Engineering, and Cloud Architecture
          </p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="project-icon">{project.icon}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="github-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p>Expanding my GitHub portfolio with more AI/ML and backend-focused repositories</p>
            <a 
              href="https://github.com/pallavanand305" 
              target="_blank" 
              rel="noopener noreferrer"
              className="github-button"
            >
              View GitHub Profile →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
