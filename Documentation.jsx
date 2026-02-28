import React from 'react'
import { BookOpen, Download } from 'lucide-react'
import './Documentation.css'

function Documentation() {
  const docs = [
    {
      title: 'Project Overview',
      description: 'Complete guide covering the Route Optimization System architecture, features, and compilation instructions.'
    },
    {
      title: 'Algorithm Guide',
      description: 'Deep dive into Dijkstra\'s Algorithm with visual examples, complexity analysis, and real-world applications.'
    },
    {
      title: 'Test Cases',
      description: '50+ comprehensive test cases covering all functionality, edge cases, and performance benchmarks.'
    },
    {
      title: 'Requirements Fulfillment',
      description: 'Detailed checklist verifying all project requirements are met with implementation details.'
    },
    {
      title: 'Quick Start Guide',
      description: '5-minute setup guide with examples and troubleshooting for immediate project execution.'
    },
    {
      title: 'Code Quality Standards',
      description: 'Professional code standards, OOP principles, naming conventions, and best practices used.'
    }
  ]

  return (
    <section className="documentation">
      <div className="docs-container">
        <h2>Documentation</h2>
        <p className="docs-subtitle">Comprehensive guides and references for the Route Optimization System</p>

        <div className="docs-grid">
          {docs.map((doc, idx) => (
            <div key={idx} className="doc-card">
              <div className="doc-icon">
                <BookOpen size={28} />
              </div>
              <h3>{doc.title}</h3>
              <p>{doc.description}</p>
              <button className="doc-btn">
                <Download size={16} />
                View Documentation
              </button>
            </div>
          ))}
        </div>

        <div className="doc-features">
          <h3>What's Included</h3>
          <div className="features-list">
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>3000+ lines of professional documentation</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>Algorithm explanation with visual examples</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>50+ comprehensive test cases</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>Complete code walkthrough</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>Interview preparation guide</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>Real-world application examples</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Documentation
