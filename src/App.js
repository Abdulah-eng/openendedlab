import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ModeToggle from './components/ModeToggle';
import GamificationStats from './components/GamificationStats';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';
import BulkActions from './components/BulkActions';
import AchievementBadge from './components/AchievementBadge';
import Footer from './components/Footer';
import { useTaskManager } from './hooks/useTaskManager';
import { useGamification } from './hooks/useGamification';
import './App.css';

function App() {
  const [currentMode, setCurrentMode] = useState(() => {
    const saved = localStorage.getItem('taskManagerData');
    return saved ? JSON.parse(saved).currentMode || 'zen' : 'zen';
  });

  const {
    tasks,
    currentFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    clearAll,
    setFilter
  } = useTaskManager();

  const {
    gamification,
    handleTaskCompletion,
    showAchievement,
    achievementMessage,
    checkStreak
  } = useGamification(currentMode);

  useEffect(() => {
    const container = document.getElementById('app-container');
    container.classList.remove('zen-mode', 'power-mode');
    container.classList.add(`${currentMode}-mode`);
    localStorage.setItem('taskManagerData', JSON.stringify({
      currentMode,
      tasks,
      currentFilter,
      gamification
    }));
  }, [currentMode, tasks, currentFilter, gamification]);

  useEffect(() => {
    checkStreak();
  }, [checkStreak]);

  const handleToggleMode = () => {
    setCurrentMode(prev => prev === 'zen' ? 'power' : 'zen');
  };

  const handleAddTask = (text) => {
    addTask(text);
  };

  const handleToggleTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task && !task.completed) {
      handleTaskCompletion();
    }
    toggleTask(id);
  };

  return (
    <div className="app-container" id="app-container">
      <Header 
        currentMode={currentMode}
        ModeToggle={<ModeToggle currentMode={currentMode} onToggle={handleToggleMode} />}
      />
      
      <GamificationStats 
        gamification={gamification} 
        currentMode={currentMode} 
      />

      <main className="main-content">
        <TaskInput 
          onAddTask={handleAddTask}
          currentMode={currentMode}
        />

        <FilterButtons 
          currentFilter={currentFilter}
          onFilterChange={setFilter}
          currentMode={currentMode}
        />

        <TaskList 
          tasks={tasks}
          currentFilter={currentFilter}
          onToggle={handleToggleTask}
          onDelete={deleteTask}
          currentMode={currentMode}
        />

        <BulkActions 
          onClearCompleted={clearCompleted}
          onClearAll={clearAll}
          hasTasks={tasks.length > 0}
          currentMode={currentMode}
        />
      </main>

      <AchievementBadge 
        message={achievementMessage}
        currentMode={currentMode}
        onClose={() => showAchievement('')}
      />

      <Footer currentMode={currentMode} />
    </div>
  );
}

export default App;
