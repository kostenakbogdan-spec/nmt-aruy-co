'use client';

import { useState, useEffect } from 'react';

export interface UserProgress {
  xp: number;
  completedTopics: string[];
  streak: number;
  lastActiveDate: string;
}

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  completedTopics: [],
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Завантаження прогресу з localStorage при першому рендері
  useEffect(() => {
    const saved = localStorage.getItem('nmt_aruy_progress');
    if (saved) {
      try {
        const parsed: UserProgress = JSON.parse(saved);
        setProgress(parsed);
      } catch (e) {
        console.error('Помилка зчитування прогресу:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Збереження прогресу при змінах
  const saveProgress = (newProgress: Partial<UserProgress>) => {
    setProgress((prev) => {
      const updated = { ...prev, ...newProgress };
      localStorage.setItem('nmt_aruy_progress', JSON.stringify(updated));
      return updated;
    });
  };

  const addXp = (amount: number) => {
    saveProgress({ xp: progress.xp + amount });
  };

  const toggleTopic = (topicId: string) => {
    const exists = progress.completedTopics.includes(topicId);
    const updatedTopics = exists
      ? progress.completedTopics.filter((id) => id !== topicId)
      : [...progress.completedTopics, topicId];

    // Додаємо +50 XP за кожну закриту тему
    const xpBonus = exists ? -50 : 50;
    saveProgress({
      completedTopics: updatedTopics,
      xp: Math.max(0, progress.xp + xpBonus),
    });
  };

  return {
    progress,
    isLoaded,
    addXp,
    toggleTopic,
  };
}