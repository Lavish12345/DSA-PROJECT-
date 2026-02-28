import React, { useState } from 'react'
import { Activity, Gauge, Cpu } from 'lucide-react'
import './PerformanceAnalytics.css'

function PerformanceAnalytics() {
  const [selectedGraph, setSelectedGraph] = useState('small')

  const benchmarks = {
    small: {
      vertices: 50,
      edges: 120,
      dijkstra: { time: 2.3, memory: 128 },
      bellmanFord: { time: 8.5, memory: 128 },
      astar: { time: 1.8, memory: 150 }
    },
    medium: {
      vertices: 500,
      edges: 2400,
      dijkstra: { time: 23.5, memory: 512 },
      bellmanFord: { time: 210, memory: 512 },
      astar: { time: 15.2, memory: 600 }
    },
    large: {
      vertices: 5000,
      edges: 24000,
      dijkstra: { time: 340, memory: 4096 },
      bellmanFord: { time: 8500, memory: 4096 },
      astar: { time: 220, memory: 5000 }
    }
  }

  const current = benchmarks[selectedGraph]

  return (
    <section className="performance-analytics">
      <div className="analytics-container">
        <h2 className="section-title">Performance Analytics</h2>
        <p className="section-subtitle">Real-world benchmarks showing execution time and memory usage</p>

        <div className="graph-selector">
          {Object.entries(benchmarks).map(([key, data]) => (
            <button
              key={key}
              className={`graph-btn ${selectedGraph === key ? 'active' : ''}`}
              onClick={() => setSelectedGraph(key)}
            >
              <span>{key.charAt(0).toUpperCase() + key.slice(1)} Graph</span>
              <small>({data.vertices} vertices)</small>
            </button>
          ))}
        </div>

        <div className="metrics-grid">
          <div className="metric-card dijkstra">
            <div className="metric-header">
              <Gauge size={24} />
              <h3>Dijkstra's Algorithm</h3>
            </div>
            <div className="metric-value">{current.dijkstra.time}ms</div>
            <div className="metric-label">Execution Time</div>
            <div className="metric-secondary">
              <span className="label">Memory:</span>
              <span className="value">{current.dijkstra.memory}KB</span>
            </div>
          </div>

          <div className="metric-card bellman">
            <div className="metric-header">
              <Activity size={24} />
              <h3>Bellman-Ford</h3>
            </div>
            <div className="metric-value">{current.bellmanFord.time}ms</div>
            <div className="metric-label">Execution Time</div>
            <div className="metric-secondary">
              <span className="label">Memory:</span>
              <span className="value">{current.bellmanFord.memory}KB</span>
            </div>
          </div>

          <div className="metric-card astar">
            <div className="metric-header">
              <Cpu size={24} />
              <h3>A* Algorithm</h3>
            </div>
            <div className="metric-value">{current.astar.time}ms</div>
            <div className="metric-label">Execution Time</div>
            <div className="metric-secondary">
              <span className="label">Memory:</span>
              <span className="value">{current.astar.memory}KB</span>
            </div>
          </div>
        </div>

        <div className="performance-chart">
          <h3>Timeline Comparison</h3>
          <div className="chart-bars">
            <div className="bar-item">
              <span className="bar-label">Dijkstra</span>
              <div className="bar-container">
                <div
                  className="bar dijkstra-bar"
                  style={{ width: `${(current.dijkstra.time / Math.max(...Object.values(current).map(v => v.time))) * 100}%` }}
                >
                  {current.dijkstra.time}ms
                </div>
              </div>
            </div>
            <div className="bar-item">
              <span className="bar-label">Bellman-Ford</span>
              <div className="bar-container">
                <div
                  className="bar bellman-bar"
                  style={{ width: `${(current.bellmanFord.time / Math.max(...Object.values(current).map(v => v.time))) * 100}%` }}
                >
                  {current.bellmanFord.time}ms
                </div>
              </div>
            </div>
            <div className="bar-item">
              <span className="bar-label">A* Algorithm</span>
              <div className="bar-container">
                <div
                  className="bar astar-bar"
                  style={{ width: `${(current.astar.time / Math.max(...Object.values(current).map(v => v.time))) * 100}%` }}
                >
                  {current.astar.time}ms
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PerformanceAnalytics
