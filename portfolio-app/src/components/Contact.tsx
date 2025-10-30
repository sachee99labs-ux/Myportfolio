import React from 'react'

const Contact: React.FC = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'http://www.linkedin.com/in/sachee-aththanayaka',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.1 3.8-2.1 4.06 0 4.8 2.67 4.8 6.14V24h-4v-6.4c0-1.53-.03-3.5-2.13-3.5-2.12 0-2.44 1.66-2.44 3.39V24h-4z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/sachisaththanayaka?igsh=MTNtdDdrdTNlZ2Ixag%3D%3D&utm_source=qr',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 107 13a5.5 5.5 0 005-5.5zm6.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z"/>
        </svg>
      )
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/+94703016339',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.47 14.37a4.17 4.17 0 01-1.23-.19c-.19-.08-.43-.2-.7-.35-.27-.15-.57-.33-.9-.54-.33-.22-.68-.48-1.04-.8-.37-.32-.76-.72-1.17-1.2-.41-.48-.81-1.03-1.18-1.64-.37-.6-.66-1.2-.88-1.78-.21-.58-.32-1.08-.32-1.5 0-.36.1-.64.3-.85.2-.21.45-.32.75-.32h.57c.18 0 .33.01.44.04.12.02.22.06.3.11.08.06.15.14.2.26l.43 1.02c.06.16.09.28.09.39 0 .17-.05.34-.15.51-.1.17-.23.33-.37.48-.14.15-.21.25-.21.31 0 .06.03.14.10.25.06.10.15.22.26.35.12.14.26.30.42.47.16.18.35.36.57.55.22.20.45.38.69.55.24.17.47.31.67.44.20.12.37.20.50.25.13.04.22.06.29.06.09 0 .19-.05.33-.14.14-.10.30-.23.48-.40.17-.17.31-.30.41-.39.10-.08.19-.12.28-.12.10 0 .21.03.34.09l1.04.49c.12.06.21.13.27.22.06.09.09.21.09.36 0 .30-.10.62-.29.96-.20.34-.47.69-.81 1.05-.35.36-.73.65-1.16.86-.42.20-.83.31-1.23.31zM12 2a10 10 0 018.5 15.26L20 22l-4.76-1.25A10 10 0 1112 2z"/>
        </svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:sachee99labs@gmail.com',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 13L2 6.76V18a2 2 0 002 2h16a2 2 0 002-2V6.76L12 13zm10-8H2l10 6 10-6z"/>
        </svg>
      )
    }
  ]

  return (
    <section id="contact" className="section section--alt" aria-labelledby="contact-title">
      <div className="container reveal">
        <h2 id="contact-title" className="section-title">Get In Touch</h2>
       
        <div className="contact__grid">
         

          <aside className="contact__aside">
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-neon-blue)' }}>Let's Connect</h3>
              <p style={{ marginBottom: '1.5rem', color: 'rgba(226, 232, 240, 0.8)' }}>
                Prefer a direct approach? Reach out via any of these channels:
              </p>
            </div>
            
            <div className="socials">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url} 
                  className="icon-btn" 
                  target="_blank" 
                  rel="noopener" 
                  aria-label={social.name}
                  style={{ margin: '0.5rem' }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            
          {/* Contact Information Card */}
          <div className="contact-card" style={{ marginTop: '2rem' }}>
            <h3>Contact Information</h3>
            <div className="contact-item">
              <div className="contact-icon-wrap" aria-hidden>
                <svg viewBox="0 0 24 24" className="contact-icon"><path d="M12 13L2 6.76V18a2 2 0 002 2h16a2 2 0 002-2V6.76L12 13zm10-8H2l10 6 10-6z"/></svg>
              </div>
              <div>
                <strong>Email:</strong>
                <p><a href="mailto:sachee9957@gmail.com">sachee9957@gmail.com</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-wrap" aria-hidden>
                <svg viewBox="0 0 24 24" className="contact-icon"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V21a1 1 0 01-1 1C10.85 22 2 13.15 2 2a1 1 0 011-1h3.49a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.2 2.2z"/></svg>
              </div>
              <div>
                <strong>Phone:</strong>
                <p><a href="tel:+94703016339">+94 70 301 6339</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-wrap" aria-hidden>
                <svg viewBox="0 0 24 24" className="contact-icon"><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 119.5 9 2.5 2.5 0 0112 11.5z"/></svg>
              </div>
              <div>
                <strong>Location:</strong>
                <p>Bibile, Sri Lanka</p>
              </div>
            </div>
            <div className="contact-actions">
              <a className="action-btn email-btn" href="mailto:sachee9957@gmail.com">
                <svg viewBox="0 0 24 24" className="btn-icon"><path d="M12 13L2 6.76V18a2 2 0 002 2h16a2 2 0 002-2V6.76L12 13zm10-8H2l10 6 10-6z"/></svg>
                Email Me
              </a>
              <a className="action-btn whatsapp-btn" href="https://wa.me/94703016339" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" className="btn-icon"><path d="M17.47 14.37a4.17 4.17 0 01-1.23-.19c-.19-.08-.43-.2-.7-.35-.27-.15-.57-.33-.9-.54-.33-.22-.68-.48-1.04-.8-.37-.32-.76-.72-1.17-1.2-.41-.48-.81-1.03-1.18-1.64-.37-.6-.66-1.2-.88-1.78-.21-.58-.32-1.08-.32-1.5 0-.36.1-.64.3-.85.2-.21.45-.32.75-.32h.57c.18 0 .33.01.44.04.12.02.22.06.3.11.08.06.15.14.2.26l.43 1.02c.06.16.09.28.09.39 0 .17-.05.34-.15.51-.1.17-.23.33-.37.48-.14.15-.21.25-.21.31 0 .06.03.14.10.25.06.10.15.22.26.35.12.14.26.30.42.47.16.18.35.36.57.55.22.20.45.38.69.55.24.17.47.31.67.44.20.12.37.20.50.25.13.04.22.06.29.06.09 0 .19-.05.33-.14.14-.10.30-.23.48-.40.17-.17.31-.30.41-.39.10-.08.19-.12.28-.12.10 0 .21.03.34.09l1.04.49c.12.06.21.13.27.22.06.09.09.21.09.36 0 .30-.10.62-.29.96-.20.34-.47.69-.81 1.05-.35.36-.73.65-1.16.86-.42.20-.83.31-1.23.31zM12 2a10 10 0 018.5 15.26L20 22l-4.76-1.25A10 10 0 1112 2z"/></svg>
                WhatsApp Me
              </a>
            </div>
          </div>

            
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Contact
