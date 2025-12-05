import React from 'react';
import './Footer.css';

const Footer = ({ currentMode }) => {
  return (
    <footer className="footer">
      <p className="footer-text">
        TaskFlow - Balance simplicity with engagement
      </p>
      <p className="footer-subtext">
        {currentMode === 'zen' 
          ? 'Find your focus in simplicity' 
          : 'Power up your productivity'}
      </p>
    </footer>
  );
};

export default Footer;

