import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ tasks, currentFilter, onToggle, onDelete, currentMode }) => {
  const getFilteredTasks = () => {
    switch (currentFilter) {
      case 'active':
        return tasks.filter(t => !t.completed);
      case 'completed':
        return tasks.filter(t => t.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  if (filteredTasks.length === 0) {
    return (
      <section className="task-list-section">
        <ul className="task-list"></ul>
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <p className="empty-text">No tasks yet. Add one to get started!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="task-list-section">
      <ul className="task-list">
        {filteredTasks.map((task, index) => (
          <TaskItem
            key={task.id}
            task={task}
            index={index}
            onToggle={onToggle}
            onDelete={onDelete}
            currentMode={currentMode}
          />
        ))}
      </ul>
    </section>
  );
};

export default TaskList;
