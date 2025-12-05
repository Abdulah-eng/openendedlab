import React, { useEffect, useState } from 'react';
import './AchievementBadge.css';

const AchievementBadge = ({ message, currentMode, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message && currentMode === 'power') {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 500);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [message, currentMode, onClose]);

  if (!message || currentMode !== 'power') return null;

  return (
    <div className={`achievement-badge ${isVisible ? 'show' : ''}`}>
      <span className="achievement-icon">🎉</span>
      <span className="achievement-text">{message}</span>
      <button className="achievement-close" onClick={() => {
        setIsVisible(false);
        setTimeout(onClose, 500);
      }}>×</button>
    </div>
  );
};

export default AchievementBadge;

