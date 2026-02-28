import React from 'react'
import { Zap, Code, BookOpen, Shield, Layers, TrendingDown } from 'lucide-react'
import './Features.css'

function Features() {
  const features = [
    {
      icon: <Zap size={32} />,
      title: 'Optimal Algorithm',
      description: 'Dijkstra\'s algorithm with O((V+E) log V) time complexity using PriorityQueue'
    },
    {
      icon: <Layers size={32} />,
      title: 'Graph Data Structure',
      description: 'Adjacency list implementation with HashMap for efficient city lookup'
    },
    {
      icon: <Code size={32} />,
      title: 'Clean Code',
      description: 'Professional-grade Java with comprehensive JavaDoc comments and documentation'
    },
    {
      icon: <Shield size={32} />,
      title: 'Error Handling',
      description: 'Robust input validation and edge case handling throughout the application'
    },
    {
      icon: <TrendingDown size={32} />,
      title: 'Path Finding',
      description: 'Complete path reconstruction showing full route with total distance'
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Well Documented',
      description: '3000+ lines of documentation including algorithm guide and test cases'
    }
  ]

  return (
    <section className="features">
      <div className="features-container">
        <h2 className="section-title">Key Features</h2>
        <p className="section-subtitle">Everything you need to understand advanced graph algorithms</p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
