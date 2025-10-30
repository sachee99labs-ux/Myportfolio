import React from 'react'

const Skills: React.FC = () => {
  const skills = [
    {
      icon: '🎨',
      title: 'Design Tools',
      description: 'Figma, Adobe AfterEffect, Adobe Photoshop, Adobe Illustrator, Canva, Adobe XD'
    },
    {
      icon: '📐',
      title: 'UI/UX Design',
      description: 'Wireframing, Prototyping, User Interface Design, User Research, Usability Testing'
    },
    {
      icon: '🏷️',
      title: 'Branding & Identity',
      description: 'Logo Design, Color Theory, Typography, Visual Storytelling, Brand Guidelines'
    },
    {
      icon: '📱',
      title: 'Digital Media',
      description: 'Social Media Post Design, Web Banners, Email Templates, Infographics, Digital Marketing Materials'
    },
    {
      icon: '🖨️',
      title: 'Print Design',
      description: 'Brochures, Flyers, Posters, Business Cards, Packaging Design, Stationery'
    },
    {
      icon: '✨',
      title: 'Design Principles',
      description: 'Layout & Composition, Balance, Contrast, Visual Hierarchy, Grid Systems'
    },
    {
      icon: '📄',
      title: 'File Formats',
      description: 'PNG, JPG, SVG, PDF, PSD, AI, EPS, INDD, Export & Optimization'
    },
    {
      icon: '🛠️',
      title: 'Other Tools',
      description: 'Lightroom, After Effects (for motion graphics), CapCut, Adobe Premiere Pro'
    },
    {
      icon: '💼',
      title: 'Office & Documentation',
      description: 'MS Office, Typing & Documentation, Internet Research, Report Preparation'
    },
    {
      icon: '💻',
      title: 'Programming Languages',
      description: 'HTML, CSS, JavaScript Basics, Responsive Web Design, Front-end Development'
    },
    {
      icon: '🔄',
      title: 'DevOps',
      description: 'GitHub, VSCode, Version Control, Code Collaboration, Development Workflows'
    },
    {
      icon: '🎬',
      title: 'Motion Graphics',
      description: 'Animation, Video Editing, Visual Effects, Motion Design, Storyboarding'
    }
  ]

  return (
    <section id="skills" className="section section--skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-card__header">
                <div className="skill-card__icon">{skill.icon}</div>
                <h3 className="skill-card__title">{skill.title}</h3>
              </div>
              <p className="skill-card__description">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

