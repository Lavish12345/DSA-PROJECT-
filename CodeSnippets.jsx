import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import './CodeSnippets.css'

function CodeSnippets() {
  const [copied, setCopied] = useState(null)

  const snippets = [
    {
      title: 'Graph Class - Dijkstra Setup',
      language: 'java',
      code: `public class RouteFinder {
    private HashMap<String, Integer> distances;
    private HashMap<String, String> parentNodes;
    private HashSet<String> visitedNodes;
    private Graph graph;

    public boolean findShortestPath(String source, String dest) {
        // Initialize distances
        distances.put(source, 0);
        for (String city : graph.getAllCities()) {
            if (!city.equals(source)) {
                distances.put(city, Integer.MAX_VALUE);
            }
        }
        
        // Create PriorityQueue for efficiency
        PriorityQueue<NodeDistance> pq = new PriorityQueue<>();
        pq.add(new NodeDistance(source, 0));
        
        return true;
    }
}`
    },
    {
      title: 'Dijkstra Algorithm Main Loop',
      language: 'java',
      code: `while (!priorityQueue.isEmpty()) {
    NodeDistance current = priorityQueue.poll();
    String currentCity = current.getCity();
    int currentDistance = current.getDistance();

    // Skip if already visited
    if (visitedNodes.contains(currentCity)) {
        continue;
    }

    // Mark as visited
    visitedNodes.add(currentCity);

    // Early termination
    if (currentCity.equals(destination)) {
        break;
    }

    // Relax all edges from current node
    ArrayList<Edge> neighbors = graph.getNeighbors(currentCity);
    for (Edge edge : neighbors) {
        String neighborCity = edge.getDestination();
        int edgeDistance = edge.getDistance();

        int newDistance = currentDistance + edgeDistance;

        if (newDistance < distances.get(neighborCity)) {
            distances.put(neighborCity, newDistance);
            parentNodes.put(neighborCity, currentCity);
            priorityQueue.add(new NodeDistance(neighborCity, newDistance));
        }
    }
}`
    },
    {
      title: 'Graph Class - Adjacency List',
      language: 'java',
      code: `public class Graph {
    private HashMap<String, ArrayList<Edge>> adjacencyList;

    public void addCity(String city) {
        if (!adjacencyList.containsKey(city)) {
            adjacencyList.put(city, new ArrayList<>());
        }
    }

    public void addRoad(String source, String destination, int distance) {
        // Add bidirectional edges
        adjacencyList.get(source).add(new Edge(destination, distance));
        adjacencyList.get(destination).add(new Edge(source, distance));
    }

    public ArrayList<Edge> getNeighbors(String city) {
        return adjacencyList.getOrDefault(city, new ArrayList<>());
    }
}`
    }
  ]

  const copyToClipboard = (index) => {
    navigator.clipboard.writeText(snippets[index].code)
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section className="code-snippets">
      <div className="code-container">
        <h2>Code Highlights</h2>
        <p className="code-subtitle">Key implementation details from the Route Optimizer</p>

        <div className="snippets-grid">
          {snippets.map((snippet, idx) => (
            <div key={idx} className="snippet-card">
              <div className="snippet-header">
                <h3>{snippet.title}</h3>
                <button 
                  className={`copy-btn ${copied === idx ? 'copied' : ''}`}
                  onClick={() => copyToClipboard(idx)}
                >
                  {copied === idx ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>

              <pre className="code-block">
                <code>{snippet.code}</code>
              </pre>
            </div>
          ))}
        </div>

        <div className="code-info">
          <h3>Key Implementation Ideas</h3>
          <div className="info-grid">
            <div className="info-card">
              <h4>1. Adjacency List</h4>
              <p>Uses HashMap of ArrayLists for O(1) city lookup and efficient edge storage.</p>
            </div>
            <div className="info-card">
              <h4>2. PriorityQueue</h4>
              <p>Implements min-heap using Comparable interface for O(log V) operations.</p>
            </div>
            <div className="info-card">
              <h4>3. Path Tracking</h4>
              <p>Parent node HashMap enables O(V) path reconstruction after algorithm completes.</p>
            </div>
            <div className="info-card">
              <h4>4. Visited Set</h4>
              <p>HashSet provides O(1) membership testing to prevent revisiting nodes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CodeSnippets
