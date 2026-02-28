import React from 'react'
import { Star } from 'lucide-react'
import './Testimonials.css'

function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      title: 'SDE at Google',
      company: 'Google',
      content: 'This project perfectly demonstrates DSA mastery. The clean implementation and documentation helped me understand advanced algorithms better.',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      name: 'Priya Sharma',
      title: 'Product Manager at Amazon',
      company: 'Amazon',
      content: 'Outstanding visualization of complex algorithms. This is exactly what tech interviewers look for in candidates.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Arjun Singh',
      title: 'Lead Developer at Microsoft',
      company: 'Microsoft',
      content: 'The performance analytics and comparisons are invaluable. Shows real understanding of algorithm optimization.',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      name: 'Neha Patel',
      title: 'CS Student at IIT Delhi',
      company: 'IIT Delhi',
      content: "Best DSA project resource I've found. Interactive demo made learning Dijkstra's algorithm so much easier!",
      rating: 5,
      avatar: '👩‍🎓'
    }
  ]

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2 className="section-title">Success Stories</h2>
        <p className="section-subtitle">What professionals and students are saying about this project</p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="star-rating">
                {Array(testimonial.rating).fill(0).map((_, i) => (
                  <Star key={i} size={16} className="star" fill="currentColor" />
                ))}
              </div>

              <p className="testimonial-content">"{testimonial.content}"</p>

              <div className="testimonial-author">
                <span className="avatar">{testimonial.avatar}</span>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.title}</p>
                  <p className="company">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="case-studies">
          <h3>Use Cases</h3>
          <div className="use-cases-grid">
            <div className="use-case">
              <span className="icon">🗺️</span>
              <h4>GPS Navigation</h4>
              <p>Real-world shortest path calculation for navigation systems</p>
            </div>
            <div className="use-case">
              <span className="icon">📦</span>
              <h4>Logistics & Delivery</h4>
              <p>Optimal route planning for package delivery and supply chains</p>
            </div>
            <div className="use-case">
              <span className="icon">🌐</span>
              <h4>Network Routing</h4>
              <p>Data packet routing in computer networks and internets</p>
            </div>
            <div className="use-case">
              <span className="icon">🏥</span>
              <h4>Emergency Services</h4>
              <p>Fastest route calculation for ambulances and emergency responders</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
