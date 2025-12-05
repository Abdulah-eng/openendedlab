import React, { useState } from 'react';
import './TaskInput.css';

const TaskInput = ({ onAddTask, currentMode }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTask(text.trim());
      setText('');
    }
  };

  return (
    <section className="task-input-section">
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="task-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          autoComplete="off"
        />
        <button type="submit" className="add-button">
          <span className="button-text">Add</span>
          <span className="button-icon">+</span>
        </button>
      </form>
    </section>
  );
};

export default TaskInput;
