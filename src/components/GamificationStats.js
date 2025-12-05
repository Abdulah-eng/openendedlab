import React from 'react';
import './GamificationStats.css';

const GamificationStats = ({ gamification, currentMode }) => {
  if (currentMode !== 'power') return null;

  const stats = [
    { icon: '⭐', value: gamification.points, label: 'Points', color: '#ffd700' },
    { icon: '🔥', value: gamification.streak, label: 'Day Streak', color: '#ff6b35' },
    { icon: '🏆', value: gamification.level, label: 'Level', color: '#ffd700' },
    { icon: '✅', value: gamification.completed, label: 'Completed', color: '#4ecdc4' },
  ];

  return (
    <div className="gamification-stats">
      {stats.map((stat, index) => (
        <div 
          key={stat.label}
          className="stat-item"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <span className="stat-icon" style={{ color: stat.color }}>
            {stat.icon}
          </span>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default GamificationStats;

