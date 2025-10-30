import React from 'react'

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="section section--hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">SACHITHRA AMALI</h1>
          <p className="hero__subtitle">UI/UX Designer</p>
          <p className="hero__tagline">I design clean, accessible, and user-centered interfaces that make products feel effortless.</p>
          <div className="hero__actions">
            <button 
              className="btn btn--primary" 
              onClick={() => scrollToSection('skills')}
            >
              View My Skills
            </button>
            <a href="/assets/Sachithra%20Amali%20-%20CV.pdf" className="btn btn--outline" download>
              Download Resume
            </a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="floating-shapes">
            <div className="shape shape--1"></div>
            <div className="shape shape--2"></div>
            <div className="shape shape--3"></div>
          </div>
          <img 
            src="/assets/amali.jpg" 
            alt="Portrait of amali" 
            className="hero__image" 
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = 'data:image/svg+xml;utf8,'
            }}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero

