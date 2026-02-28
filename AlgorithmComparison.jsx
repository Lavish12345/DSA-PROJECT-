import React, { useState } from 'react'
import { BarChart3, TrendingUp, Zap } from 'lucide-react'
import './AlgorithmComparison.css'

function AlgorithmComparison() {
  const [selectedMetric, setSelectedMetric] = useState('timeComplexity')

  const algorithms = [
    {
      name: 'Dijkstra\'s Algorithm',
      timeComplexity: 'O((V+E) log V)',
      spaceComplexity: 'O(V)',
      description: 'Uses PriorityQueue for optimal extraction',
      bestFor: 'Non-negative weights, shortest path',
      icon: '⚡',
      color: '#00ff88'
    },
    {
      name: 'Bellman-Ford',
      timeComplexity: 'O(VE)',
      spaceComplexity: 'O(V)',
      description: 'Handles negative weights',
      bestFor: 'Negative weights, cycle detection',
      icon: '🔧',
      color: '#00ccff'
    },
    {
      name: 'A* Algorithm',
      timeComplexity: 'O((V+E) log V)',
      spaceComplexity: 'O(V)',
      description: 'Heuristic-based shortest path',
      bestFor: ' Informed search, GPS navigation',
      icon: '🎯',
      color: '#ff00ff'
    },
    {
      name: 'BFS',
      timeComplexity: 'O(V+E)',
      spaceComplexity: 'O(V)',
      description: 'Unweighted shortest path',
      bestFor: 'Unweighted graphs, level-order',
      icon: '🌊',
      color: '#ffaa00'
    }
  ]

  return (
    <section className="algorithm-comparison">
      <div className="comparison-container">
        <h2 className="section-title">Algorithm Comparison</h2>
        <p className="section-subtitle">Compare different pathfinding algorithms and their characteristics</p>

        <div className="comparison-cards">
          {algorithms.map((algo, index) => (
            <div key={index} className="algo-card" style={{ borderTop: `4px solid ${algo.color}` }}>
              <div className="algo-header">
                <span className="algo-icon">{algo.icon}</span>
                <h3>{algo.name}</h3>
              </div>
              <div className="algo-details">
                <div className="detail-item">
                  <span className="detail-label">Time Complexity:</span>
                  <span className="detail-value">{algo.timeComplexity}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Space Complexity:</span>
                  <span className="detail-value">{algo.spaceComplexity}</span>
                </div>
                <div className="detail-item full-width">
                  <span className="detail-label">Best For:</span>
                  <span className="detail-value">{algo.bestFor}</span>
                </div>
              </div>
              <p className="algo-description">{algo.description}</p>
            </div>
          ))}
        </div>

        <div className="comparison-table">
          <table>
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Time Complexity</th>
                <th>Space</th>
                <th>Best Use Case</th>
              </tr>
            </thead>
            <tbody>
              {algorithms.map((algo, index) => (
                <tr key={index}>
                  <td><strong>{algo.name}</strong></td>
                  <td className="mono">{algo.timeComplexity}</td>
                  <td className="mono">{algo.spaceComplexity}</td>
                  <td>{algo.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default AlgorithmComparison
