import React from 'react'

const Education: React.FC = () => {
  const education = [
    {
      title: 'Higher National Diploma in Information Technology',
      institution: 'Sri Lanka Institute of Advanced Technological Education (SLIATE) - Badulla',
      period: '2023 - 2025',
      description: 'Comprehensive program covering software development, database management, and information systems with a focus on practical applications.'
    },
    {
      title: 'NVQ Level 4 - Field Assistant (Agriculture Extension)',
      institution: 'District Agriculture Training Center - Bibile',
      period: '2023',
      description: 'Specialized training in agricultural extension services, crop management, and rural development practices.'
    },
    {
      title: 'NVQ Level 4 - Information & Communication Technology Technician',
      institution: 'Vocational Training Authority (VTA) - Bibile',
      period: '2022',
      description: 'Technical training in computer hardware, networking, and software troubleshooting for ICT support roles.'
    },
    {
      title: 'Diploma in Information Technology',
      institution: 'Thurunu Shakthi Vocational Training Department - Online',
      period: '2021',
      description: 'Foundational IT skills training covering computer applications, programming basics, and digital literacy.'
    },
    {
      title: 'Diploma in English',
      institution: 'Thurunu Shakthi Vocational Training Department - Online',
      period: '2021',
      description: 'Language proficiency development focusing on communication skills, grammar, and professional English usage.'
    },
    {
      title: 'Certificate in Office Package & Photoshop',
      institution: 'Thurunu Shakthi Vocational Training Department - Online',
      period: '2021',
      description: 'Practical skills in Microsoft Office applications and Adobe Photoshop for document processing and digital image editing.'
    },
    {
      title: 'Certificate in English Language',
      institution: 'Thurunu Shakthi Vocational Training Department - Online',
      period: '2021',
      description: 'Basic English language training focusing on vocabulary building, conversation skills, and written communication.'
    },
    {
      title: 'G.C.E. Advanced Level (A/L)',
      institution: 'St. Anne\'s College',
      period: '2022 (2023)',
      description: 'Completed advanced studies in Science Stream with distinction in mathematics. Index No: 7887973'
    },
    {
      title: 'G.C.E. Ordinary Level (O/L)',
      institution: 'St. Anne\'s College',
      period: 'Completed',
      description: 'Completed secondary education with comprehensive foundation in core subjects. Index No: 55218636'
    }
  ]

  return (
    <section id="education" className="section section--education-space" aria-labelledby="education-title">
      <div className="container">
        <h2 id="education-title" className="section-title">Education</h2>
        <div className="education-grid">
          {education.map((edu, index) => (
            <div key={index} className="edu-card">
              <div className="edu-card__content">
                <h3 className="edu-card__title">{edu.title}</h3>
                <p className="edu-card__institution">{edu.institution}</p>
                <span className="edu-card__period">{edu.period}</span>
                <p className="edu-card__description">
                  {edu.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education

