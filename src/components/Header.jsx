import React from 'react'

function Header() {
  return (
    <header className="header">
      <div className="header-eyebrow">Portfolio Platform · Creative Studio</div>

      <div className="header-main">
        <div>
          <h1 className="header-title">Selected work, curated in one place.</h1>
          <p className="header-subtitle">
            A single-page portfolio for case studies, experiments, and launches. Easily add new
            projects as your work evolves.
          </p>
        </div>

        <div className="header-badge">
          <span className="header-badge-pill">Live portfolio</span>
          <div className="header-badge-metric">
            <span className="header-badge-number">2025</span>
            <span className="header-badge-label">Studio edition</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

