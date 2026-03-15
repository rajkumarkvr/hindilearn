import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'hindisetu_progress';

const DEFAULT_PROGRESS = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: null,
  completedLessons: {},
  quizScores: {},
  vocabMastered: 0,
  totalVocabSeen: 0,
  achievements: [],
  srsCards: {},
  streakHistory: {},
  currentLevel: 1,
  moduleProgress: {
    script: 0, grammar: 0, vocabulary: 0, conversation: 0,
    reading: 0, listening: 0, writing: 0, idioms: 0,
    formal: 0, culture: 0, media: 0, literature: 0
  }
};

// SM-2 Spaced Repetition Algorithm
function calculateSRS(card, quality) {
  // quality: 0-5 (0=blackout, 5=perfect)
  let { easeFactor, interval, repetitions } = card;

  if (quality >= 3) {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  } else {
    repetitions = 0;
    interval = 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);

  return { easeFactor, interval, repetitions, nextReview: nextReview.toISOString() };
}

// XP thresholds for levels (exponential curve)
function getXPForLevel(level) {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

function getLevelFromXP(xp) {
  let level = 1;
  let threshold = 0;
  while (threshold + getXPForLevel(level) <= xp && level < 50) {
    threshold += getXPForLevel(level);
    level++;
  }
  return { level, currentXP: xp - threshold, neededXP: getXPForLevel(level) };
}

// All achievements
const ACHIEVEMENTS = [
  { id: 'first_lesson', name: 'First Step', icon: '🎯', desc: 'Complete your first lesson' },
  { id: 'first_word', name: 'शब्द Scholar', icon: '📝', desc: 'Learn your first word' },
  { id: 'ten_words', name: 'Word Collector', icon: '📚', desc: 'Learn 10 words' },
  { id: 'fifty_words', name: 'Vocabulary Builder', icon: '🧠', desc: 'Learn 50 words' },
  { id: 'hundred_words', name: 'शब्दकोश Master', icon: '🏆', desc: 'Learn 100 words' },
  { id: 'five_hundred_words', name: 'Word Wizard', icon: '🧙', desc: 'Learn 500 words' },
  { id: 'week_streak', name: 'Week Warrior', icon: '🔥', desc: '7-day streak' },
  { id: 'month_streak', name: 'Monthly Master', icon: '💪', desc: '30-day streak' },
  { id: 'grammar_5', name: 'Grammar Guru', icon: '📐', desc: 'Complete 5 grammar lessons' },
  { id: 'grammar_all', name: 'व्याकरण Expert', icon: '👑', desc: 'Complete all grammar lessons' },
  { id: 'script_done', name: 'Script Scholar', icon: '🔤', desc: 'Master Devanagari script' },
  { id: 'level_a2', name: 'Level Up: A2', icon: '⬆️', desc: 'Reach A2 level' },
  { id: 'level_b1', name: 'Level Up: B1', icon: '🚀', desc: 'Reach B1 level' },
  { id: 'level_b2', name: 'Level Up: B2', icon: '✨', desc: 'Reach B2 level' },
  { id: 'level_c1', name: 'Level Up: C1', icon: '🏅', desc: 'Reach C1 mastery' },
  { id: 'quiz_perfect', name: 'Perfect Score', icon: '💯', desc: 'Get 100% on any quiz' },
  { id: 'xp_1000', name: 'XP Hunter', icon: '⚡', desc: 'Earn 1000 XP' },
  { id: 'xp_10000', name: 'XP Legend', icon: '🌟', desc: 'Earn 10000 XP' },
];

export default function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_PROGRESS, ...parsed };
      }
    } catch (e) { /* ignore */ }
    return { ...DEFAULT_PROGRESS };
  });

  const [newAchievement, setNewAchievement] = useState(null);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Check streak on load
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (progress.lastActiveDate === yesterdayStr) {
        // Continue streak
      } else if (progress.lastActiveDate && progress.lastActiveDate !== today) {
        // Streak broken
        setProgress(p => ({ ...p, streak: 0 }));
      }
    }
  }, []);

  const unlockAchievement = useCallback((id) => {
    setProgress(prev => {
      if (prev.achievements.includes(id)) return prev;
      const achievement = ACHIEVEMENTS.find(a => a.id === id);
      if (achievement) setNewAchievement(achievement);
      return { ...prev, achievements: [...prev.achievements, id] };
    });
  }, []);

  const dismissAchievement = useCallback(() => setNewAchievement(null), []);

  const addXP = useCallback((amount) => {
    setProgress(prev => {
      const newXP = prev.xp + amount;
      const today = new Date().toISOString().split('T')[0];
      const newStreak = prev.lastActiveDate === today ? prev.streak : prev.streak + 1;
      const newHistory = { ...prev.streakHistory, [today]: (prev.streakHistory[today] || 0) + amount };

      const updated = {
        ...prev,
        xp: newXP,
        streak: newStreak,
        lastActiveDate: today,
        streakHistory: newHistory
      };

      // Check XP achievements
      if (newXP >= 1000 && !prev.achievements.includes('xp_1000')) {
        setTimeout(() => unlockAchievement('xp_1000'), 500);
      }
      if (newXP >= 10000 && !prev.achievements.includes('xp_10000')) {
        setTimeout(() => unlockAchievement('xp_10000'), 500);
      }
      // Streak achievements
      if (newStreak >= 7 && !prev.achievements.includes('week_streak')) {
        setTimeout(() => unlockAchievement('week_streak'), 500);
      }
      if (newStreak >= 30 && !prev.achievements.includes('month_streak')) {
        setTimeout(() => unlockAchievement('month_streak'), 500);
      }

      return updated;
    });
  }, [unlockAchievement]);

  const completeLesson = useCallback((moduleId, lessonId, score) => {
    setProgress(prev => {
      const key = `${moduleId}_${lessonId}`;
      const newCompleted = { ...prev.completedLessons, [key]: { score, date: new Date().toISOString() } };
      const newScores = { ...prev.quizScores, [key]: score };

      const updated = { ...prev, completedLessons: newCompleted, quizScores: newScores };

      // First lesson achievement
      if (Object.keys(newCompleted).length === 1) {
        setTimeout(() => unlockAchievement('first_lesson'), 500);
      }
      // Perfect score
      if (score === 100 && !prev.achievements.includes('quiz_perfect')) {
        setTimeout(() => unlockAchievement('quiz_perfect'), 800);
      }

      return updated;
    });
    addXP(score >= 80 ? 30 : 15);
  }, [addXP, unlockAchievement]);

  const updateModuleProgress = useCallback((moduleId, percentage) => {
    setProgress(prev => ({
      ...prev,
      moduleProgress: { ...prev.moduleProgress, [moduleId]: percentage }
    }));
  }, []);

  const reviewSRSCard = useCallback((cardId, quality) => {
    setProgress(prev => {
      const card = prev.srsCards[cardId] || { easeFactor: 2.5, interval: 1, repetitions: 0 };
      const updated = calculateSRS(card, quality);
      return { ...prev, srsCards: { ...prev.srsCards, [cardId]: updated } };
    });
  }, []);

  const getDueCards = useCallback(() => {
    const now = new Date();
    return Object.entries(progress.srsCards)
      .filter(([, card]) => !card.nextReview || new Date(card.nextReview) <= now)
      .map(([id]) => id);
  }, [progress.srsCards]);

  const isLessonCompleted = useCallback((moduleId, lessonId) => {
    return !!progress.completedLessons[`${moduleId}_${lessonId}`];
  }, [progress.completedLessons]);

  const getLessonScore = useCallback((moduleId, lessonId) => {
    return progress.quizScores[`${moduleId}_${lessonId}`] || 0;
  }, [progress.quizScores]);

  const getUnlockedLevel = useCallback(() => {
    // Level 1 always unlocked. Each subsequent level needs 80% of previous level modules
    const { moduleProgress } = progress;
    const level1Modules = ['script', 'grammar', 'vocabulary', 'conversation', 'listening'];
    const level1Avg = level1Modules.reduce((sum, m) => sum + (moduleProgress[m] || 0), 0) / level1Modules.length;
    if (level1Avg < 80) return 1;

    const level2Modules = ['grammar', 'vocabulary', 'conversation', 'reading', 'listening', 'culture'];
    const level2Avg = level2Modules.reduce((sum, m) => sum + (moduleProgress[m] || 0), 0) / level2Modules.length;
    if (level2Avg < 80) return 2;

    const level3Avg = Object.values(moduleProgress).reduce((sum, v) => sum + v, 0) / Object.keys(moduleProgress).length;
    if (level3Avg < 60) return 3;
    if (level3Avg < 75) return 4;
    return 5;
  }, [progress.moduleProgress]);

  const levelInfo = getLevelFromXP(progress.xp);
  const unlockedLevel = getUnlockedLevel();

  return {
    progress,
    levelInfo,
    unlockedLevel,
    newAchievement,
    achievements: ACHIEVEMENTS,
    addXP,
    completeLesson,
    updateModuleProgress,
    reviewSRSCard,
    getDueCards,
    isLessonCompleted,
    getLessonScore,
    unlockAchievement,
    dismissAchievement
  };
}
