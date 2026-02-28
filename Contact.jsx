import React, { useState } from 'react'
import { Mail, MessageSquare, Send, Github, Linkedin, Twitter, Phone } from 'lucide-react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [subscribed, setSubscribed] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    setSubscribed(true)
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <section className="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have questions or want to collaborate? We'd love to hear from you!</p>

        <div className="contact-content">
          <div className="contact-form">
            <h3>Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Project collaboration"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your message here..."
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="btn btn-submit">
                <Send size={18} />
                Send Message
              </button>

              {submitted && (
                <div className="success-message">✓ Message sent successfully!</div>
              )}
            </form>
          </div>

          <div className="contact-info">
            <div className="info-box">
              <h4>Contact Person</h4>
              <p>LAVISH HOON</p>
            </div>

            <div className="info-box">
              <Mail size={24} />
              <h4>Email</h4>
              <p><a href="mailto:hoonlavish2@gmail.com" style={{color: 'inherit', textDecoration: 'none'}}>hoonlavish2@gmail.com</a></p>
            </div>

            <div className="info-box">
              <Phone size={24} />
              <h4>Phone</h4>
              <p><a href="tel:8534091640" style={{color: 'inherit', textDecoration: 'none'}}>8534091640</a></p>
            </div>

            <div className="info-box">
              <MessageSquare size={24} />
              <h4>Feedback</h4>
              <p>We value your feedback and suggestions</p>
            </div>

            <div className="info-box">
              <Github size={24} />
              <h4>GitHub</h4>
              <p><a href="https://github.com/Lavish12345" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'none'}}>github.com/Lavish12345</a></p>
            </div>

            <div className="info-box">
              <Linkedin size={24} />
              <h4>LinkedIn</h4>
              <p><a href="https://www.linkedin.com/in/lavish-hoon-b663b2247/" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'none'}}>linkedin.com/in/lavish-hoon</a></p>
            </div>

            <div className="social-links">
              <h4>Connect With Us</h4>
              <div className="social-icons">
                <a href="https://github.com/Lavish12345" target="_blank" rel="noopener noreferrer" className="social-icon github" title="GitHub">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/lavish-hoon-b663b2247/" target="_blank" rel="noopener noreferrer" className="social-icon linkedin" title="LinkedIn">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="social-icon twitter" title="Twitter">
                  <Twitter size={24} />
                </a>
              </div>
            </div>

            <div className="newsletter">
              <h4>Subscribe to Updates</h4>
              <form onSubmit={handleSubscribe}>
                <div className="newsletter-input">
                  <input type="email" placeholder="Your email" required />
                  <button type="submit">Subscribe</button>
                </div>
              </form>
              {subscribed && (
                <p className="success-message subscribed">✓ Subscribed successfully!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
