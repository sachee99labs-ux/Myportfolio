import React from 'react'

const Experience: React.FC = () => {
  const experiences = [
    {
      logo: 'MC',
      title: 'Digital Printing Assistant',
      company: 'Multy Creation Pvt. Ltd, Bibile',
      period: '2023',
      description: 'Operated digital printing systems and assisted in graphic design layouts across print formats.',
      responsibilities: [
        'Operated digital printing systems for client deliverables',
        'Assisted in graphic design layouts across print formats',
        'Supported branding and visual design requirements for projects',
        'Managed print quality control and client communications'
      ]
    },
    {
      logo: 'RS',
      title: 'Office Computer Assistant',
      company: 'Radaliyadda Junior School',
      period: '2022 · 6 months',
      description: 'Provided IT support and handled digital documentation workflows for staff and students.',
      responsibilities: [
        'Provided IT support and handled digital documentation workflows',
        'Created basic layouts and user-friendly forms for staff and students',
        'Designed visual materials for school communications',
        'Maintained computer systems and software updates'
      ]
    },
    {
      logo: 'NC',
      title: 'Clerk & Coordinator',
      company: 'Attorney-at-Law Nihal Chandrasiri',
      period: '2020',
      description: 'Managed documentation and maintained organized digital records for legal proceedings.',
      responsibilities: [
        'Managed documentation and maintained organized digital records',
        'Designed structured templates to standardize legal files',
        'Coordinated communication using computer-based tools',
        'Prepared legal documents and correspondence'
      ]
    }
  ]

  return (
    <section id="experience" className="section section--experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section-title">Experience</h2>
        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <div key={index} className="exp-card">
              <div className="exp-card__inner">
                <div className="exp-card__front">
                  <div className="exp-card__logo">{exp.logo}</div>
                  <div>
                    <h3 className="exp-card__title">{exp.title}</h3>
                    <p className="exp-card__company">{exp.company}</p>
                    <span className="exp-card__period">{exp.period}</span>
                  </div>
                  <p className="exp-card__description">
                    {exp.description}
                  </p>
                </div>
                <div className="exp-card__back">
                  <h3 className="exp-card__title">Responsibilities</h3>
                  <ul className="exp-card__responsibilities">
                    {exp.responsibilities.map((responsibility, respIndex) => (
                      <li key={respIndex}>{responsibility}</li>
                    ))}
                  </ul>
                  <button className="exp-card__btn">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"/>
                    </svg>
                    View Projects
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

