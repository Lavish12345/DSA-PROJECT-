import React, { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, Plus, Trash2, X, Copy, CheckCircle } from 'lucide-react'
import './DijkstraDemo.css'

function DijkstraDemo() {
  const [cities, setCities] = useState(['Delhi', 'Mumbai', 'Bangalore', 'Chandigarh', 'Amritsar'])
  const [edges, setEdges] = useState([
    { from: 'Delhi', to: 'Mumbai', distance: 1400 },
    { from: 'Delhi', to: 'Chandigarh', distance: 250 },
    { from: 'Chandigarh', to: 'Amritsar', distance: 200 },
    { from: 'Mumbai', to: 'Bangalore', distance: 390 },
    { from: 'Chandigarh', to: 'Mumbai', distance: 1300 }
  ])
  const [source, setSource] = useState('Delhi')
  const [destination, setDestination] = useState('Amritsar')
  const [isRunning, setIsRunning] = useState(false)
  const [shortestPath, setShortestPath] = useState(null)
  const [distances, setDistances] = useState(null)
  const [visitedNodes, setVisitedNodes] = useState([])
  const [speed, setSpeed] = useState(500)
  const [currentStep, setCurrentStep] = useState('')
  const [copied, setCopied] = useState(false)
  const [executionTime, setExecutionTime] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  
  // New city and edge input states
  const [newCity, setNewCity] = useState('')
  const [showAddCity, setShowAddCity] = useState(false)
  const [showAddEdge, setShowAddEdge] = useState(false)
  const [edgeForm, setEdgeForm] = useState({ from: '', to: '', distance: '' })

  const dijkstra = (src, dest) => {
    const dist = {}
    const visited = new Set()
    const parent = {}
    const pq = []
    let steps = 0
    const startTime = Date.now()

    // Initialize
    cities.forEach(city => {
      dist[city] = city === src ? 0 : Infinity
      parent[city] = null
    })

    pq.push({ city: src, distance: 0 })
    setCurrentStep(`Initializing Dijkstra from ${src}...`)

    const processQueue = async () => {
      let step = 0
      while (pq.length > 0 && step < 100) {
        pq.sort((a, b) => a.distance - b.distance)
        const { city, distance } = pq.shift()

        if (visited.has(city)) continue
        visited.add(city)
        steps++
        setVisitedNodes([...Array.from(visited)])
        setCurrentStep(`Processing node: ${city} (Distance: ${distance} km)`)
        setTotalSteps(steps)

        if (city === dest) {
          setCurrentStep(`Destination ${dest} reached!`)
          break
        }

        // Find neighbors
        const neighbors = edges.filter(e => e.from === city || e.to === city)
        
        neighbors.forEach(edge => {
          const neighbor = edge.from === city ? edge.to : edge.from
          if (!visited.has(neighbor)) {
            const newDist = distance + edge.distance
            if (newDist < dist[neighbor]) {
              dist[neighbor] = newDist
              parent[neighbor] = city
              pq.push({ city: neighbor, distance: newDist })
            }
          }
        })

        setDistances({ ...dist })
        step++
        await new Promise(r => setTimeout(r, speed))
      }

      // Reconstruct path
      const path = []
      let current = dest
      while (current !== null) {
        path.unshift(current)
        current = parent[current]
      }

      const endTime = Date.now()
      setExecutionTime(endTime - startTime)

      if (dist[dest] !== Infinity) {
        setShortestPath({ path, distance: dist[dest] })
        setCurrentStep(`✓ Path found! Total distance: ${dist[dest]} km`)
      } else {
        setShortestPath({ path: [], distance: Infinity, error: 'No path found' })
        setCurrentStep(`✗ No path found from ${src} to ${dest}`)
      }
    }

    processQueue()
  }

  const handleRun = () => {
    setIsRunning(true)
    setVisitedNodes([])
    setDistances(null)
    setShortestPath(null)
    setCurrentStep('')
    setExecutionTime(0)
    setTotalSteps(0)
    dijkstra(source, destination)
  }

  const handleReset = () => {
    setIsRunning(false)
    setVisitedNodes([])
    setDistances(null)
    setShortestPath(null)
    setCurrentStep('')
    setExecutionTime(0)
    setTotalSteps(0)
  }

  const copyPath = () => {
    if (shortestPath && shortestPath.path) {
      const pathStr = shortestPath.path.join(' → ')
      navigator.clipboard.writeText(`${pathStr}\nTotal Distance: ${shortestPath.distance} km`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleAddCity = () => {
    if (newCity.trim() && !cities.includes(newCity.trim())) {
      setCities([...cities, newCity.trim()])
      setNewCity('')
      setShowAddCity(false)
    }
  }

  const handleRemoveCity = (cityToRemove) => {
    const newCities = cities.filter(c => c !== cityToRemove)
    setCities(newCities)
    const newEdges = edges.filter(e => e.from !== cityToRemove && e.to !== cityToRemove)
    setEdges(newEdges)
    if (source === cityToRemove) setSource(newCities[0])
    if (destination === cityToRemove) setDestination(newCities[1])
  }

  const handleAddEdge = () => {
    if (edgeForm.from && edgeForm.to && edgeForm.distance && edgeForm.from !== edgeForm.to) {
      const newEdge = {
        from: edgeForm.from,
        to: edgeForm.to,
        distance: parseInt(edgeForm.distance)
      }
      const edgeExists = edges.some(
        e => (e.from === edgeForm.from && e.to === edgeForm.to) ||
             (e.from === edgeForm.to && e.to === edgeForm.from)
      )
      if (!edgeExists) {
        setEdges([...edges, newEdge])
        setEdgeForm({ from: '', to: '', distance: '' })
        setShowAddEdge(false)
      }
    }
  }

  const handleRemoveEdge = (idx) => {
    const newEdges = edges.filter((_, i) => i !== idx)
    setEdges(newEdges)
  }

  return (
    <section className="dijkstra-demo">
      <div className="demo-container">
        <h2>Interactive Dijkstra's Algorithm Demo</h2>
        <p className="demo-subtitle">Watch the algorithm find the shortest path in real-time</p>

        <div className="demo-controls">
          <div className="control-group">
            <label>Source City:</label>
            <select value={source} onChange={(e) => setSource(e.target.value)} disabled={isRunning}>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>Destination City:</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)} disabled={isRunning}>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>Animation Speed: {1101 - speed}ms</label>
            <input 
              type="range" 
              min="100" 
              max="1000" 
              value={speed}
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              disabled={isRunning}
              className="speed-slider"
            />
          </div>

          <div className="control-buttons">
            <button className="btn-control btn-play" onClick={handleRun} disabled={isRunning}>
              <Play size={18} />
              Run Algorithm
            </button>
            <button className="btn-control btn-reset" onClick={handleReset}>
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        </div>

        {/* Add City Section */}
        <div className="management-section">
          <button className="toggle-btn" onClick={() => setShowAddCity(!showAddCity)}>
            <Plus size={18} />
            {showAddCity ? 'Hide' : 'Add'} City
          </button>
          {showAddCity && (
            <div className="form-container">
              <input
                type="text"
                placeholder="City name"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCity()}
              />
              <button onClick={handleAddCity} className="btn-submit">Add</button>
            </div>
          )}
          <div className="cities-list">
            {cities.map(city => (
              <div key={city} className="city-tag">
                {city}
                {cities.length > 2 && (
                  <button 
                    onClick={() => handleRemoveCity(city)}
                    className="btn-remove-small"
                    title="Remove city"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Add Edge Section */}
        <div className="management-section">
          <button className="toggle-btn" onClick={() => setShowAddEdge(!showAddEdge)}>
            <Plus size={18} />
            {showAddEdge ? 'Hide' : 'Add'} Route
          </button>
          {showAddEdge && (
            <div className="form-container">
              <select 
                value={edgeForm.from}
                onChange={(e) => setEdgeForm({...edgeForm, from: e.target.value})}
              >
                <option value="">From City</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select 
                value={edgeForm.to}
                onChange={(e) => setEdgeForm({...edgeForm, to: e.target.value})}
              >
                <option value="">To City</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                type="number"
                placeholder="Distance (km)"
                value={edgeForm.distance}
                onChange={(e) => setEdgeForm({...edgeForm, distance: e.target.value})}
              />
              <button onClick={handleAddEdge} className="btn-submit">Add Route</button>
            </div>
          )}
        </div>

        {/* Current Step Display */}
        {(currentStep || isRunning) && (
          <div className="current-step-display">
            <div className="step-info">
              <h3>Current Step:</h3>
              <p className="step-text">{currentStep || 'Initializing...'}</p>
              <div className="step-stats">
                <span>Steps: {totalSteps}</span>
                <span>Visited: {visitedNodes.length}/{cities.length}</span>
                {executionTime > 0 && <span>Time: {executionTime}ms</span>}
              </div>
            </div>
          </div>
        )}

        <div className="demo-visualization">
          <div className="visualization-col graph-visualization">
            <h3>Graph Network</h3>
            <div className="graph-container">
              <div className="nodes-grid">
                {cities.map((city) => (
                  <div
                    key={city}
                    className={`node ${
                      visitedNodes.includes(city) ? 'visited' : ''
                    } ${
                      city === source ? 'source' : ''
                    } ${
                      city === destination ? 'destination' : ''
                    }`}
                    title={city}
                  >
                    <span className="node-label">{city}</span>
                    {distances && distances[city] !== Infinity && (
                      <span className="node-distance">{distances[city]}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="visualization-col">
            <div className="edges-section">
              <h3>Graph Edges ({edges.length})</h3>
              <div className="edges-list">
                {edges.map((edge, idx) => (
                  <div key={idx} className="edge-item">
                    <span>{edge.from}</span>
                    <span className="arrow">↔</span>
                    <span>{edge.to}</span>
                    <span className="distance">{edge.distance} km</span>
                    <button 
                      onClick={() => handleRemoveEdge(idx)}
                      className="btn-remove-edge"
                      title="Remove route"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {edges.length === 0 && <p className="no-data">No routes available</p>}
              </div>
            </div>

            <div className="progress-section">
              <h3>Algorithm Progress</h3>
              
              {distances && (
                <div className="distances-table">
                  <h4>Distances from {source}:</h4>
                  {Object.entries(distances).map(([city, dist]) => (
                    <div key={city} className={`distance-row ${visitedNodes.includes(city) ? 'visited' : ''}`}>
                      <span>{city}</span>
                      <span className="dist-value">
                        {dist === Infinity ? '∞' : dist}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {shortestPath && (
                <div className="result">
                  <h4>✓ Shortest Path Found!</h4>
                  <div className="path">
                    {shortestPath.path.map((city, idx) => (
                      <React.Fragment key={idx}>
                        <span className="city-badge">{city}</span>
                        {idx < shortestPath.path.length - 1 && <span className="path-arrow">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="total-distance">
                    <strong>Total Distance: {shortestPath.distance} km</strong>
                  </div>
                  {executionTime > 0 && (
                    <div className="execution-time">
                      <strong>⏱️ Execution Time: {executionTime}ms</strong>
                    </div>
                  )}
                  <button className="btn-copy" onClick={copyPath} title="Copy path to clipboard">
                    {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied!' : 'Copy Path'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Graph Legend */}
        <div className="graph-legend">
          <div className="legend-item">
            <div className="legend-color source"></div>
            <span>Source City</span>
          </div>
          <div className="legend-item">
            <div className="legend-color destination"></div>
            <span>Destination City</span>
          </div>
          <div className="legend-item">
            <div className="legend-color visited"></div>
            <span>Visited Node</span>
          </div>
          <div className="legend-item">
            <div className="legend-color unvisited"></div>
            <span>Unvisited Node</span>
          </div>
        </div>

        <div className="complexity-info">
          <div className="complexity-box">
            <h4>Time Complexity</h4>
            <p>O((V + E) log V)</p>
          </div>
          <div className="complexity-box">
            <h4>Space Complexity</h4>
            <p>O(V)</p>
          </div>
          <div className="complexity-box">
            <h4>Algorithm</h4>
            <p>Dijkstra's Shortest Path</p>
          </div>
          <div className="complexity-box">
            <h4>Graph Info</h4>
            <p>Vertices: {cities.length} | Edges: {edges.length}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DijkstraDemo
