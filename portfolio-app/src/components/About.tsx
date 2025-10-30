import React from 'react'

const About: React.FC = () => {
  const tools = [
    'Figma', 'Adobe XD', 'Sketch', 'Adobe AfterEffect', 'Adobe Photoshop', 
    'Adobe Illustrator', 'Wireframing', 'Canva', 'Adobe Premiere Pro', 
    'Prototyping', 'User Interface Design', 'Logo Design', 'Color Theory', 
    'Typography', 'Visual Storytelling', 'Social Media Posts', 'Web Banners', 
    'Email Templates'
  ]

  const facts = [
    'Fan of clean, minimalist aesthetics.',
    'Collaborative partner for devs and PMs.',
    'Always iterating based on real user feedback.'
  ]

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about__grid reveal">
        <div className="about__media">
          <img 
            src="/assets/amali.jpg" 
            alt="Portrait of amali" 
            className="about__photo" 
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = 'data:image/svg+xml;utf8,'
            }}
          />
        </div>
        <div className="about__content">
          <h2 id="about-title">About Me</h2>
          <p>
            I'm a passionate and creative UI/UX designer in training, with hands-on skills in graphic design, 
            wireframing, and video editing. I enjoy creating clean, user-friendly designs using tools like 
            Photoshop, Illustrator, Figma, and Adobe XD. I'm currently studying HNDIT at SLIATE and learning 
            full-stack web development, along with Sinhala and English typesetting. With a background in IT and 
            design, I'm eager to grow through real-world experience, solve problems, and bring ideas to life through design.
          </p>
          <div className="about__tools" aria-label="Tools I use">
            {tools.map((tool, index) => (
              <span key={index} className="badge">{tool}</span>
            ))}
          </div>
          <ul className="about__facts">
            {facts.map((fact, index) => (
              <li key={index}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About

