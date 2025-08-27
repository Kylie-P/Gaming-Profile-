import React, { useState } from 'react'

function FriendCard({ name, isOnline, avatarSrc = './assets/streamline-pixel_interface-essential-profile-female.png' }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="friend-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'all 0.3s ease',
        boxShadow: isHovered ? '0 6px 30px rgba(111, 85, 218, 0.3)' : '0 2px 10px rgba(0, 0, 0, 0.1)'
      }}
    >
      <div className="friend-avatar" style={{ backgroundImage: `url(${avatarSrc})` }} />
      
      <div className="friend-info">
        <div className="friend-name">{name}</div>
        <div className="friend-status-text" style={{ 
          color: isOnline ? '#52B642' : '#B33939',
          fontSize: '12px',
          fontWeight: '600'
        }}>
          {isOnline ? 'Online' : 'Offline'}
        </div>
      </div>
      
      <div className={`friend-status ${isOnline ? 'online' : 'offline'}`} />
      
      {isHovered && (
        <div className="friend-actions">
          <button className="friend-action-btn">Message</button>
        </div>
      )}
    </div>
  )
}

export default FriendCard


