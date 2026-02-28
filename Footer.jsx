import React from 'react'
import { Github, Mail, ExternalLink } from 'lucide-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Route Optimizer</h3>
            <p>A professional-grade DSA project showcasing graph algorithms and Dijkstra's shortest path algorithm.</p>
            <div className="social-links">
              <a href="#" title="GitHub">
                <Github size={20} />
              </a>
              <a href="#" title="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Project</h4>
            <ul>
              <li><a href="#">Download JAR</a></li>
              <li><a href="#">GitHub Repository</a></li>
              <li><a href="#">Source Code</a></li>
              <li><a href="#">Report Issues</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Learn</h4>
            <ul>
              <li><a href="#">Dijkstra's Algorithm</a></li>
              <li><a href="#">Graph Theory</a></li>
              <li><a href="#">Data Structures</a></li>
              <li><a href="#">Interview Tips</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Test Cases</a></li>
              <li><a href="#">Code Examples</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-info">
            <p>
              <strong>Time Complexity:</strong> O((V + E) log V) | 
              <strong> Space Complexity:</strong> O(V)
            </p>
            <p>
              Made with ❤️ by Lavish Hoon for placement preparation and DSA learning
            </p>
          </div>

          <div className="footer-copy">
            <p>&copy; 2026 Route Optimization System. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <span>•</span>
              <a href="#">Terms of Service</a>
              <span>•</span>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
