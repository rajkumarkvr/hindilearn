import { useState } from 'react';
import { grammarLessonsL1, grammarLessonsL2 } from '../data/grammar';
import { grammarLessonsL3, grammarLessonsL4, grammarLessonsL5 } from '../data/grammarAdvanced';

const allLessons = { 1: grammarLessonsL1, 2: grammarLessonsL2, 3: grammarLessonsL3, 4: grammarLessonsL4, 5: grammarLessonsL5 };
const levelLabels = ['', 'A1 Foundation', 'A2 Building', 'B1 Growth', 'B2 Flow', 'C1 Mastery'];

export default function GrammarPage({ unlockedLevel, isLessonCompleted, completeLesson, addXP }) {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [activeLesson, setActiveLesson] = useState(null);
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);

  const lessons = allLessons[selectedLevel] || [];
  const locked = selectedLevel > unlockedLevel;

  const checkAnswer = (exercise) => {
    let correct = false;
    if (exercise.type === 'mcq') {
      correct = parseInt(answer) === exercise.answer;
    } else if (exercise.type === 'fill' || exercise.type === 'translate') {
      correct = answer.trim().toLowerCase() === (exercise.answer || '').toLowerCase()
        || answer.trim() === exercise.answer;
    }
    setFeedback(correct);
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback(null); setAnswer('');
      if (exerciseIdx + 1 >= activeLesson.exercises.length) {
        const finalScore = Math.round(((correct ? score + 1 : score) / activeLesson.exercises.length) * 100);
        completeLesson('grammar', activeLesson.id, finalScore);
        setActiveLesson(null); setExerciseIdx(0); setScore(0);
      } else {
        setExerciseIdx(i => i + 1);
      }
    }, 1500);
  };

  if (activeLesson) {
    const ex = activeLesson.exercises[exerciseIdx];
    return (
      <div className="animate-fade-in">
        <button className="btn btn-secondary btn-sm" onClick={() => { setActiveLesson(null); setExerciseIdx(0); setScore(0); }} style={{ marginBottom: 16 }}>← Back to lessons</button>
        <div className="page-header">
          <h1>{activeLesson.title} <span className="hindi">{activeLesson.titleHindi}</span></h1>
        </div>

        {/* Rule */}
        <div className="glass-card" style={{ marginBottom: 16, borderLeft: '3px solid var(--accent-gold)' }}>
          <h3 style={{ color: 'var(--accent-gold)', marginBottom: 8 }}>📐 Rule</h3>
          <p style={{ lineHeight: 1.6 }}>{activeLesson.rule}</p>
        </div>

        {/* Comparison */}
        {activeLesson.comparison && (
          <div className="comparison-panel" style={{ marginBottom: 16 }}>
            <div className="comparison-side comparison-side--english">
              <div className="comparison-label">🇬🇧 {activeLesson.comparison.english.label}</div>
              {activeLesson.comparison.english.examples.map((e, i) => <div key={i} style={{ marginBottom: 4 }}>{e}</div>)}
            </div>
            <div className="comparison-side comparison-side--hindi">
              <div className="comparison-label">🇮🇳 {activeLesson.comparison.hindi.label}</div>
              {activeLesson.comparison.hindi.examples.map((e, i) => (
                <div key={i} style={{ marginBottom: 4 }}>
                  <span className="hindi">{e}</span>
                  {activeLesson.comparison.hindi.romanized?.[i] && (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: 8 }}>({activeLesson.comparison.hindi.romanized[i]})</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Culture Note */}
        {activeLesson.cultureNote && (
          <div className="glass-card" style={{ marginBottom: 16, borderLeft: '3px solid var(--accent-purple)', background: 'rgba(139,92,246,0.06)' }}>
            <h4 style={{ color: 'var(--accent-purple)', marginBottom: 4 }}>🎭 Culture Note</h4>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{activeLesson.cultureNote}</p>
          </div>
        )}

        {/* Key Points */}
        {activeLesson.keyPoints && (
          <div className="glass-card" style={{ marginBottom: 24 }}>
            <h4 style={{ marginBottom: 8 }}>📌 Key Points</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {activeLesson.keyPoints.map((p, i) => (
                <li key={i} style={{ padding: '4px 0', fontSize: '0.9rem', borderBottom: '1px solid var(--bg-glass-border)' }}>
                  • {p}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Exercise */}
        <div className="glass-card" style={{ maxWidth: 600 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span className="badge badge-gold">Exercise {exerciseIdx + 1}/{activeLesson.exercises.length}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Score: {score}</span>
          </div>
          <div className="progress-bar" style={{ marginBottom: 16, height: 4 }}>
            <div className="progress-bar-fill" style={{ width: `${((exerciseIdx + 1) / activeLesson.exercises.length) * 100}%` }} />
          </div>
          <p style={{ fontWeight: 600, marginBottom: 12, fontSize: '1.05rem' }}>{ex.question}</p>
          {ex.hint && <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 8 }}>💡 Hint: {ex.hint}</p>}

          {ex.type === 'mcq' ? (
            <div>
              {ex.options.map((opt, i) => {
                let cls = 'quiz-option';
                if (feedback !== null) {
                  if (i === ex.answer) cls += ' quiz-option--correct';
                  else if (parseInt(answer) === i && !feedback) cls += ' quiz-option--wrong';
                }
                return <button key={i} className={cls} disabled={feedback !== null} onClick={() => { setAnswer(String(i)); setTimeout(() => checkAnswer(ex), 100); }}>{opt}</button>;
              })}
            </div>
          ) : (
            <div>
              <input value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer..." style={{ width: '100%', marginBottom: 12, padding: '12px 16px', fontSize: '1rem' }} onKeyDown={e => { if (e.key === 'Enter') checkAnswer(ex); }} />
              <button className="btn btn-primary" onClick={() => checkAnswer(ex)}>Check →</button>
            </div>
          )}

          {feedback !== null && (
            <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: feedback ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', color: feedback ? 'var(--accent-emerald)' : 'var(--accent-rose)', fontWeight: 600 }}>
              {feedback ? '✅ Correct!' : `❌ Answer: ${ex.answer}${ex.romanized ? ` (${ex.romanized})` : ''}`}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📐 Grammar <span className="hindi">व्याकरण</span></h1>
        <p className="page-subtitle">Master Hindi grammar — Rule → English Comparison → Practice</p>
      </div>

      {/* Level Tabs */}
      <div className="tabs">
        {[1, 2, 3, 4, 5].map(l => (
          <button key={l} className={`tab ${selectedLevel === l ? 'tab--active' : ''}`} style={{ opacity: l > unlockedLevel ? 0.4 : 1 }} onClick={() => { if (l <= unlockedLevel) setSelectedLevel(l); }}>
            {l > unlockedLevel ? '🔒' : ''} Level {l} ({levelLabels[l]})
          </button>
        ))}
      </div>

      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: '3rem' }}>🔒</div>
          <h3 style={{ marginTop: 12 }}>Level {selectedLevel} Locked</h3>
          <p style={{ color: 'var(--text-muted)' }}>Complete 80% of previous level to unlock.</p>
        </div>
      ) : (
        <div className="stagger-children">
          {lessons.map((lesson, i) => {
            const completed = isLessonCompleted('grammar', lesson.id);
            return (
              <div key={lesson.id} className={`lesson-card animate-fade-in ${completed ? 'lesson-card--completed' : 'lesson-card--active'}`} onClick={() => { setActiveLesson(lesson); setExerciseIdx(0); setScore(0); setAnswer(''); setFeedback(null); }}>
                <div className={`lesson-number`} style={{ background: completed ? 'var(--accent-emerald)' : 'var(--gradient-primary)', color: '#000' }}>
                  {completed ? '✓' : i + 1}
                </div>
                <div className="lesson-info">
                  <div className="lesson-title">{lesson.title}</div>
                  <div className="lesson-subtitle"><span className="hindi">{lesson.titleHindi}</span></div>
                </div>
                {completed && <span className="badge badge-emerald">Done</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
