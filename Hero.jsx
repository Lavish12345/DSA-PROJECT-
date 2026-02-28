import React from 'react'
import { ChevronDown, Github, FileText } from 'lucide-react'
import './Hero.css'

function Hero({ setActiveSection }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Route Optimization System</h1>
        <p className="hero-subtitle">
          A Placement-Level Java DSA Project with Dijkstra's Algorithm & Interactive Demo
        </p>

        <div className="hero-description">
          <p>
            Discover how to find the shortest path between cities using advanced graph algorithms
            and data structures. This project showcases professional-grade implementation of
            Dijkstra's Algorithm with O((V + E) log V) time complexity.
          </p>
        </div>

        <div className="hero-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => setActiveSection('demo')}
          >
            Try Interactive Demo
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setActiveSection('docs')}
          >
            View Documentation
          </button>
        </div>



        <div className="scroll-indicator">
          <ChevronDown size={24} className="animate-bounce" />
        </div>
      </div>

      <div className="hero-background">
        <div className="gradient-sphere"></div>
        <div className="gradient-sphere delay"></div>
      </div>
    </section>
  )
}

export default Hero
