import React from 'react'

function About() {
  return (
    <div style={{
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ marginBottom: '1rem' }}>
        About prism-observatory-144
      </h1>
      <p style={{ marginBottom: '1.5rem' }}>
        prism-observatory-144 is a customizable design system built on the Astryx Design System,
        fully ready for AI assistants and agents.
      </p>
      <ul>
        <li>
          <a href="https://github.com/A220man/prism-observatory-144" target="_blank" rel="noopener noreferrer">
            GitHub repository
          </a>
        </li>
        <li>
          <a href="https://astryx.design" target="_blank" rel="noopener noreferrer">
            Astryx Design System
          </a>
        </li>
      </ul>
    </div>
  )
}

export default About
