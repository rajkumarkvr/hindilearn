import { NavLink } from 'react-router-dom';

const modules = [
  { path: '/', icon: '🏠', label: 'Dashboard', id: 'dashboard', minLevel: 1 },
  { path: '/script', icon: '🔤', label: 'Devanagari Script', id: 'script', minLevel: 1 },
  { path: '/grammar', icon: '📐', label: 'Grammar', id: 'grammar', minLevel: 1 },
  { path: '/vocabulary', icon: '📚', label: 'Vocabulary', id: 'vocabulary', minLevel: 1 },
  { path: '/conversation', icon: '💬', label: 'Conversation', id: 'conversation', minLevel: 1 },
  { path: '/listening', icon: '🎧', label: 'Listening', id: 'listening', minLevel: 1 },
  { path: '/reading', icon: '📖', label: 'Reading', id: 'reading', minLevel: 2 },
  { path: '/writing', icon: '✍️', label: 'Writing', id: 'writing', minLevel: 2 },
  { path: '/culture', icon: '🎭', label: 'Culture & Context', id: 'culture', minLevel: 2 },
  { path: '/idioms', icon: '🗣️', label: 'Idioms & Proverbs', id: 'idioms', minLevel: 3 },
  { path: '/media', icon: '📺', label: 'Media', id: 'media', minLevel: 3 },
  { path: '/formal', icon: '🏛️', label: 'Formal Hindi', id: 'formal', minLevel: 4 },
  { path: '/literature', icon: '📜', label: 'Literature', id: 'literature', minLevel: 5 },
];

export default function Sidebar({ isOpen, onClose, progress, unlockedLevel, levelName }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      <div className="sidebar-logo">
        <div>
          <h1>HindiSetu</h1>
          <div className="logo-hindi">हिंदीसेतु</div>
        </div>
      </div>

      <div className="sidebar-level">
        <div className="sidebar-level-label">Current Level</div>
        <div className="sidebar-level-name">{levelName}</div>
        <div className="progress-bar" style={{ marginTop: 8 }}>
          <div
            className="progress-bar-fill"
            style={{ width: `${Math.min(100, (Object.values(progress.moduleProgress).reduce((a, b) => a + b, 0) / (Object.keys(progress.moduleProgress).length)) || 0)}%` }}
          />
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Modules</div>
        {modules.map((mod) => {
          const locked = mod.minLevel > unlockedLevel;
          const prog = mod.id !== 'dashboard' ? (progress.moduleProgress[mod.id] || 0) : null;

          return (
            <NavLink
              key={mod.path}
              to={locked ? '#' : mod.path}
              end={mod.path === '/'}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item--active' : ''} ${locked ? 'nav-item--locked' : ''}`
              }
              onClick={(e) => {
                if (locked) e.preventDefault();
                if (onClose) onClose();
              }}
            >
              <span className="nav-icon">{locked ? '🔒' : mod.icon}</span>
              <span>{mod.label}</span>
              {prog !== null && !locked && (
                <span className="nav-progress">{Math.round(prog)}%</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div style={{ padding: '16px 20px', borderTop: '1px solid var(--bg-glass-border)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        HindiSetu v1.0 • Made with ❤️
      </div>
    </aside>
  );
}
