import React, { useMemo } from 'react';
import './Dashboard.css';

const Dashboard = ({ tasks, gamification, currentMode }) => {
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length;
    const overdue = tasks.filter(t => {
      if (!t.dueDate || t.completed) return false;
      return new Date(t.dueDate) < new Date();
    }).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, active, highPriority, overdue, completionRate };
  }, [tasks]);

  if (currentMode === 'zen') {
    return (
      <div className="dashboard dashboard-zen">
        <div className="dashboard-stats-minimal">
          <span className="stat-minimal">{stats.total} tasks</span>
          <span className="stat-minimal">{stats.completed} done</span>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard dashboard-power">
      <div className="dashboard-header">
        <h2 className="dashboard-title">📊 Dashboard</h2>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-icon">📋</div>
          <div className="card-content">
            <div className="card-value">{stats.total}</div>
            <div className="card-label">Total Tasks</div>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-icon">✅</div>
          <div className="card-content">
            <div className="card-value">{stats.completed}</div>
            <div className="card-label">Completed</div>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-icon">⚡</div>
          <div className="card-content">
            <div className="card-value">{stats.active}</div>
            <div className="card-label">Active</div>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-icon">🎯</div>
          <div className="card-content">
            <div className="card-value">{stats.completionRate}%</div>
            <div className="card-label">Progress</div>
          </div>
        </div>
        {stats.highPriority > 0 && (
          <div className="dashboard-card priority-card">
            <div className="card-icon">🔥</div>
            <div className="card-content">
              <div className="card-value">{stats.highPriority}</div>
              <div className="card-label">High Priority</div>
            </div>
          </div>
        )}
        {stats.overdue > 0 && (
          <div className="dashboard-card overdue-card">
            <div className="card-icon">⚠️</div>
            <div className="card-content">
              <div className="card-value">{stats.overdue}</div>
              <div className="card-label">Overdue</div>
            </div>
          </div>
        )}
      </div>
      {stats.total > 0 && (
        <div className="progress-bar-container">
          <div className="progress-label">Completion Progress</div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${stats.completionRate}%` }}
            ></div>
          </div>
          <div className="progress-text">{stats.completionRate}%</div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

