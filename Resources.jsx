import React, { useState } from 'react'
import { ChevronRight, BookOpen, Code2, Lightbulb } from 'lucide-react'
import './Resources.css'

function Resources() {
  const [selectedTopic, setSelectedTopic] = useState('dijkstra')

  const resources = {
    dijkstra: {
      title: "Dijkstra's Algorithm",
      description: "Master the fundamental shortest path algorithm",
      content: [
        {
          icon: <BookOpen size={20} />,
          title: 'Understanding the Algorithm',
          description: 'Learn how Dijkstra\'s algorithm works step-by-step with visual examples'
        },
        {
          icon: <Code2 size={20} />,
          title: 'Implementation Guide',
          description: 'Clean Java implementation with PriorityQueue and HashMap'
        },
        {
          icon: <Lightbulb size={20} />,
          title: 'Time Complexity Analysis',
          description: 'O((V+E) log V) complexity breakdown and optimization techniques'
        }
      ],
      timeComplexity: 'O((V+E) log V)',
      spaceComplexity: 'O(V)',
      prerequisites: 'Graphs, Priority Queues, Heaps'
    },
    graphTheory: {
      title: 'Graph Theory Basics',
      description: 'Foundation concepts for understanding path algorithms',
      content: [
        {
          icon: <BookOpen size={20} />,
          title: 'Graph Representations',
          description: 'Adjacency List vs Adjacency Matrix - pros and cons'
        },
        {
          icon: <Code2 size={20} />,
          title: 'Graph Data Structure',
          description: 'Implement graphs using HashMap and ArrayList'
        },
        {
          icon: <Lightbulb size={20} />,
          title: 'Graph Traversals',
          description: 'BFS and DFS algorithms explained and compared'
        }
      ],
      timeComplexity: 'O(V+E)',
      spaceComplexity: 'O(V)',
      prerequisites: 'Basic Data Structures'
    },
    optimization: {
      title: 'Algorithm Optimization',
      description: 'Techniques to optimize pathfinding algorithms',
      content: [
        {
          icon: <BookOpen size={20} />,
          title: 'Optimization Techniques',
          description: 'Bidirectional search, early termination, and caching'
        },
        {
          icon: <Code2 size={20} />,
          title: 'Performance Profiling',
          description: 'Benchmark and measure algorithm performance'
        },
        {
          icon: <Lightbulb size={20} />,
          title: 'Real-World Applications',
          description: 'GPS, logistics, network routing optimization'
        }
      ],
      timeComplexity: 'Variable',
      spaceComplexity: 'Variable',
      prerequisites: 'Dijkstra, Graph Theory'
    }
  }

  const current = resources[selectedTopic]

  return (
    <section className="resources">
      <div className="resources-container">
        <h2 className="section-title">Learning Resources</h2>
        <p className="section-subtitle">Comprehensive guides and tutorials for mastering path algorithms</p>

        <div className="resources-layout">
          <div className="topic-selector">
            {Object.entries(resources).map(([key, resource]) => (
              <button
                key={key}
                className={`topic-btn ${selectedTopic === key ? 'active' : ''}`}
                onClick={() => setSelectedTopic(key)}
              >
                <span>{resource.title}</span>
                <ChevronRight size={16} className="icon-right" />
              </button>
            ))}
          </div>

          <div className="resource-content">
            <div className="resource-header">
              <h3>{current.title}</h3>
              <p>{current.description}</p>
            </div>

            <div className="resource-metrics">
              <div className="metric">
                <span className="label">Time Complexity</span>
                <span className="value">{current.timeComplexity}</span>
              </div>
              <div className="metric">
                <span className="label">Space Complexity</span>
                <span className="value">{current.spaceComplexity}</span>
              </div>
              <div className="metric">
                <span className="label">Prerequisites</span>
                <span className="value">{current.prerequisites}</span>
              </div>
            </div>

            <div className="resource-topics">
              {current.content.map((topic, index) => (
                <div key={index} className="resource-topic">
                  <div className="topic-icon">{topic.icon}</div>
                  <div className="topic-details">
                    <h4>{topic.title}</h4>
                    <p>{topic.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resources
