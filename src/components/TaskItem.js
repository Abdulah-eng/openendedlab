import React from 'react';
import './TaskItem.css';

const TaskItem = ({ task, index, onToggle, onDelete, currentMode }) => {
  return (
    <li 
      className={`task-item ${task.completed ? 'completed' : ''} ${currentMode}-mode`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div 
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
      >
        {task.completed && <span className="checkmark">✓</span>}
      </div>
      
      <span className="task-text">{task.text}</span>

      <button
        className="task-delete"
        onClick={() => onDelete(task.id)}
        title="Delete task"
      >
        ×
      </button>
    </li>
  );
};

export default TaskItem;
