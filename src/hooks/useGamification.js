import { useState, useEffect, useCallback } from 'react';

export const useGamification = (currentMode) => {
  const [gamification, setGamification] = useState(() => {
    const saved = localStorage.getItem('taskManagerData');
    return saved ? JSON.parse(saved).gamification || {
      points: 0,
      streak: 0,
      level: 1,
      completed: 0,
      lastCompletedDate: null
    } : {
      points: 0,
      streak: 0,
      level: 1,
      completed: 0,
      lastCompletedDate: null
    };
  });

  const [achievementMessage, setAchievementMessage] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('taskManagerData') || '{}');
    data.gamification = gamification;
    localStorage.setItem('taskManagerData', JSON.stringify(data));
  }, [gamification]);

  const checkStreak = useCallback(() => {
    if (currentMode !== 'power') return;

    const today = new Date().toDateString();
    const lastDate = gamification.lastCompletedDate 
      ? new Date(gamification.lastCompletedDate).toDateString()
      : null;

    if (lastDate && lastDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      if (lastDate !== yesterdayStr) {
        setGamification(prev => ({ ...prev, streak: 0 }));
      }
    }
  }, [currentMode, gamification.lastCompletedDate]);

  const showAchievement = useCallback((message) => {
    setAchievementMessage(message);
  }, []);

  const handleTaskCompletion = useCallback(() => {
    if (currentMode !== 'power') return;

    const basePoints = 10;
    const bonusPoints = Math.floor(Math.random() * 5) + 1;

    setGamification(prev => {
      const newPoints = prev.points + basePoints + bonusPoints;
      const newLevel = Math.floor(newPoints / 100) + 1;
      const newCompleted = prev.completed + 1;

      const updated = {
        ...prev,
        points: newPoints,
        completed: newCompleted
      };

      if (newLevel > prev.level) {
        updated.level = newLevel;
        setTimeout(() => showAchievement(`Level Up! 🚀 Level ${newLevel}`), 0);
      } else {
        setTimeout(() => showAchievement(`+${basePoints + bonusPoints} points! ⭐`), 0);
      }

      return updated;
    });

    updateStreak();
  }, [currentMode, showAchievement]);

  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    
    setGamification(prev => {
      const lastDate = prev.lastCompletedDate 
        ? new Date(prev.lastCompletedDate).toDateString()
        : null;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      let newStreak = prev.streak;

      if (lastDate === yesterdayStr || lastDate === null) {
        newStreak = prev.streak + 1;
      } else if (lastDate !== today) {
        newStreak = 1;
      }

      if (newStreak > 0 && newStreak % 7 === 0) {
        setTimeout(() => showAchievement(`${newStreak} day streak! 🔥`), 0);
      }

      return {
        ...prev,
        streak: newStreak,
        lastCompletedDate: today
      };
    });
  }, [showAchievement]);

  return {
    gamification,
    handleTaskCompletion,
    showAchievement,
    achievementMessage,
    checkStreak
  };
};

