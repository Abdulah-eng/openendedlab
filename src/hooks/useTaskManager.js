import { useState, useEffect } from 'react';

export const useTaskManager = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskManagerData');
    return saved ? JSON.parse(saved).tasks || [] : [];
  });

  const [currentFilter, setCurrentFilter] = useState(() => {
    const saved = localStorage.getItem('taskManagerData');
    return saved ? JSON.parse(saved).currentFilter || 'all' : 'all';
  });

  useEffect(() => {
    const data = {
      tasks,
      currentFilter,
      ...JSON.parse(localStorage.getItem('taskManagerData') || '{}')
    };
    localStorage.setItem('taskManagerData', JSON.stringify(data));
  }, [tasks, currentFilter]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  const clearAll = () => {
    setTasks([]);
  };

  return {
    tasks,
    currentFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    clearAll,
    setFilter: setCurrentFilter
  };
};
