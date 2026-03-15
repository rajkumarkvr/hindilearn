import { Link } from 'react-router-dom';

export default function Dashboard({ progress, levelInfo, unlockedLevel, achievements, getDueCards }) {
  const dueCards = getDueCards();
  const totalProgress = Object.values(progress.moduleProgress).reduce((a, b) => a + b, 0) / Object.keys(progress.moduleProgress).length;
  const levelNames = ['', 'नींव Foundation', 'निर्माण Building', 'विकास Growth', 'प्रवाह Flow', 'दक्षता Mastery'];

  const moduleLinks = [
    { path: '/script', icon: '🔤', name: 'Devanagari Script', hindi: 'देवनागरी लिपि', key: 'script' },
    { path: '/grammar', icon: '📐', name: 'Grammar', hindi: 'व्याकरण', key: 'grammar' },
    { path: '/vocabulary', icon: '📚', name: 'Vocabulary', hindi: 'शब्दावली', key: 'vocabulary' },
    { path: '/conversation', icon: '💬', name: 'Conversation', hindi: 'बातचीत', key: 'conversation' },
    { path: '/listening', icon: '🎧', name: 'Listening', hindi: 'श्रवण', key: 'listening' },
    { path: '/reading', icon: '📖', name: 'Reading', hindi: 'पठन', key: 'reading' },
    { path: '/writing', icon: '✍️', name: 'Writing', hindi: 'लेखन', key: 'writing' },
    { path: '/culture', icon: '🎭', name: 'Culture', hindi: 'संस्कृति', key: 'culture' },
    { path: '/idioms', icon: '🗣️', name: 'Idioms', hindi: 'मुहावरे', key: 'idioms' },
    { path: '/media', icon: '📺', name: 'Media', hindi: 'मीडिया', key: 'media' },
    { path: '/formal', icon: '🏛️', name: 'Formal Hindi', hindi: 'औपचारिक', key: 'formal' },
    { path: '/literature', icon: '📜', name: 'Literature', hindi: 'साहित्य', key: 'literature' },
  ];

  const earnedAchievements = achievements.filter(a => progress.achievements.includes(a.id));

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(245,166,35,0.12), rgba(255,107,53,0.08))', marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 4 }}>
              नमस्ते! <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem', fontWeight: 400 }}>Welcome to HindiSetu</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              Level {unlockedLevel} • {levelNames[unlockedLevel]} • {Math.round(totalProgress)}% overall progress
            </p>
          </div>
          {dueCards.length > 0 && (
            <Link to="/vocabulary" className="btn btn-primary">
              📝 {dueCards.length} cards due for review
            </Link>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid stagger-children">
        <div className="glass-card stat-card glass-card--glow-gold animate-fade-in">
          <div className="stat-icon-lg">⚡</div>
          <div className="stat-number">{progress.xp}</div>
          <div className="stat-label">Total XP</div>
        </div>
        <div className="glass-card stat-card glass-card--glow-emerald animate-fade-in">
          <div className="stat-icon-lg">🔥</div>
          <div className="stat-number">{progress.streak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="glass-card stat-card glass-card--glow-purple animate-fade-in">
          <div className="stat-icon-lg">🏆</div>
          <div className="stat-number">Lv.{levelInfo.level}</div>
          <div className="stat-label">{levelInfo.currentXP}/{levelInfo.neededXP} XP</div>
        </div>
        <div className="glass-card stat-card animate-fade-in">
          <div className="stat-icon-lg">📝</div>
          <div className="stat-number">{Object.keys(progress.completedLessons).length}</div>
          <div className="stat-label">Lessons Done</div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="glass-card" style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontWeight: 600 }}>Level {levelInfo.level} Progress</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{levelInfo.currentXP} / {levelInfo.neededXP} XP</span>
        </div>
        <div className="progress-bar" style={{ height: 12 }}>
          <div className="progress-bar-fill" style={{ width: `${(levelInfo.currentXP / levelInfo.neededXP) * 100}%` }} />
        </div>
      </div>

      {/* Modules Grid */}
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>📚 Learning Modules</h2>
      <div className="grid-3 stagger-children" style={{ marginBottom: 32 }}>
        {moduleLinks.map((mod) => {
          const prog = progress.moduleProgress[mod.key] || 0;
          const locked = (mod.key === 'reading' || mod.key === 'writing' || mod.key === 'culture') && unlockedLevel < 2
            || (mod.key === 'idioms' || mod.key === 'media') && unlockedLevel < 3
            || mod.key === 'formal' && unlockedLevel < 4
            || mod.key === 'literature' && unlockedLevel < 5;

          return (
            <Link
              key={mod.path}
              to={locked ? '#' : mod.path}
              className={`glass-card animate-fade-in ${locked ? '' : 'glass-card--glow-gold'}`}
              style={{
                opacity: locked ? 0.4 : 1,
                cursor: locked ? 'not-allowed' : 'pointer',
                textDecoration: 'none',
              }}
              onClick={e => { if (locked) e.preventDefault(); }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>{locked ? '🔒' : mod.icon}</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 2 }}>{mod.name}</div>
              <div className="hindi" style={{ fontSize: '0.85rem', marginBottom: 8 }}>{mod.hindi}</div>
              {!locked && (
                <div className="progress-bar" style={{ height: 6 }}>
                  <div className="progress-bar-fill" style={{ width: `${prog}%` }} />
                </div>
              )}
              {!locked && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>{Math.round(prog)}% complete</div>}
              {locked && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unlock at higher level</div>}
            </Link>
          );
        })}
      </div>

      {/* Achievements */}
      {earnedAchievements.length > 0 && (
        <>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>🏅 Achievements ({earnedAchievements.length}/{achievements.length})</h2>
          <div className="grid-4" style={{ marginBottom: 32 }}>
            {earnedAchievements.map(a => (
              <div key={a.id} className="glass-card" style={{ textAlign: 'center', padding: 16 }}>
                <div style={{ fontSize: '1.8rem' }}>{a.icon}</div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', marginTop: 4 }}>{a.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{a.desc}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Streak Calendar */}
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>📅 Activity</h2>
      <div className="glass-card">
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {Array.from({ length: 30 }).map((_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (29 - i));
            const key = d.toISOString().split('T')[0];
            const xp = progress.streakHistory[key] || 0;
            const intensity = xp === 0 ? 0 : xp < 20 ? 1 : xp < 50 ? 2 : 3;
            const colors = ['rgba(255,255,255,0.06)', 'rgba(245,166,35,0.3)', 'rgba(245,166,35,0.55)', 'rgba(245,166,35,0.85)'];
            return (
              <div
                key={key}
                title={`${key}: ${xp} XP`}
                style={{
                  width: 20, height: 20, borderRadius: 4,
                  background: colors[intensity],
                  border: key === new Date().toISOString().split('T')[0] ? '2px solid var(--accent-gold)' : '1px solid transparent'
                }}
              />
            );
          })}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>Last 30 days • Darker = more XP earned</div>
      </div>
    </div>
  );
}
