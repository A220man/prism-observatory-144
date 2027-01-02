import React from 'react';
import About from './routes/about'

function App() {
  return (
    <div style={{
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ marginBottom: '1rem' }}>
        prism-observatory-144 — Astryx Design System
      </h1>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        A customizable design system fully ready for AI assistants and agents.
      </p>
      <nav style={{ marginBottom: '1.5rem' }}>
        <a href="/about" style={{ marginRight: '1rem', textDecoration: 'none', color: '#0066cc' }}>
          About
        </a>
      </nav>
      <hr />
      <p>
        This is a basic Astryx-configured React application.
        Import components from @astryxdesign/core to build UIs.
      </p>
    </div>
  );
}

export default App
