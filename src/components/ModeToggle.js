import React from 'react';
import './ModeToggle.css';

const ModeToggle = ({ currentMode, onToggle }) => {
  return (
    <button 
      className={`mode-toggle ${currentMode}-mode`}
      onClick={onToggle}
      aria-label={`Switch to ${currentMode === 'zen' ? 'Power' : 'Zen'} mode`}
    >
      <span className="mode-label">{currentMode === 'zen' ? 'Zen' : 'Power'}</span>
      <span className="toggle-switch">
        <span className="toggle-slider"></span>
      </span>
    </button>
  );
};

export default ModeToggle;
