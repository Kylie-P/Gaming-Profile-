import React, { useState } from 'react'

function GameCard({ title, subtitle, meta, align = 'left', imageSrc }) {
  const [isHovered, setIsHovered] = useState(false);
  const [showStats, setShowStats] = useState(false);

  return (
    <div 
      className={`game-card game-card-${align} ${showStats ? 'is-open' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.3s ease',
        boxShadow: isHovered ? '0 8px 25px rgba(111, 85, 218,   0.4)' : '0 4px 15px rgba(0, 0, 0, 0.2)'
      }}
    >
      <div className="game-card-summary">
        <div className="game-card-title">{title}</div>
        {subtitle && (
          <div className="game-card-sub">{subtitle}</div>
        )}
        <div className="game-card-actions">
          <button 
            className="game-card-btn"
            onClick={() => setShowStats(!showStats)}
          >
            {showStats ? 'Hide stats' : 'View stats'}
          </button>
        </div>
      </div>

      {showStats && meta && meta.length > 0 && (
        <div className="game-card-details">
          <ul className="game-card-details-list">
            {meta.map((item, idx) => (
              <li key={idx} className="game-card-details-item">{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default GameCard



