import React from 'react';
import './Header.css';

const Header = ({ currentMode, ModeToggle }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="app-title">TaskFlow</h1>
        {ModeToggle}
      </div>
    </header>
  );
};

export default Header;
