import React from 'react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <p>© {currentYear} SACHITHRA AMALI. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer

