import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="App">
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </div>
  )
}

export default App
