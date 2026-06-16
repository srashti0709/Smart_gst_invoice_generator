import { useMemo } from 'react'

export default function Header({ darkMode, toggleDarkMode }) {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 2,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  }, [])

  return (
    <header className="header">
      {/* Particle field */}
      <div className="particle-field" aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.id}
            className="dot"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      <div className="header-left">
        <svg
          className="header-logo"
          width="44"
          height="44"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="8" y="4" width="48" height="56" rx="6" stroke="currentColor" strokeWidth="2.5" fill="rgba(255,255,255,0.1)" />
          <path d="M20 18h24M20 28h24M20 38h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 44l4 4 8-8" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="header-text">
          <h1>Smart GST Invoice Generator</h1>
          <p>Create GST invoices instantly</p>
        </div>
      </div>
      <div className="header-right">
        <button
          className="theme-toggle"
          onClick={toggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
