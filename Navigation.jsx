import React from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import './Navigation.css'

function Navigation({ activeSection, setActiveSection }) {
  const [isOpen, setIsOpen] = React.useState(false)
  const { isDark, setIsDark } = useTheme()

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'demo', label: 'Interactive Demo' },
    { id: 'algorithms', label: 'Algorithms' },
    { id: 'performance', label: 'Analytics' },
    { id: 'resources', label: 'Resources' },
    { id: 'about', label: 'About' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span>🗺️ Route Optimizer</span>
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navItems.map(item => (
            <a
              key={item.id}
              href="#"
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setActiveSection(item.id)
                setIsOpen(false)
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-right">
          <button 
            className="theme-toggle"
            onClick={() => setIsDark(!isDark)}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
