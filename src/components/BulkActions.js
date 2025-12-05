import React from 'react';
import './BulkActions.css';

const BulkActions = ({ onClearCompleted, onClearAll, hasTasks, currentMode }) => {
  if (currentMode !== 'power' || !hasTasks) return null;

  return (
    <div className="bulk-actions">
      <button 
        className="action-btn"
        onClick={onClearCompleted}
      >
        Clear Completed
      </button>
      <button 
        className="action-btn"
        onClick={() => {
          if (window.confirm('Are you sure you want to clear all tasks?')) {
            onClearAll();
          }
        }}
      >
        Clear All
      </button>
    </div>
  );
};

export default BulkActions;
