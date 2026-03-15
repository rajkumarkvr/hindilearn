import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import useProgress from './hooks/useProgress';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ScriptPage from './pages/ScriptPage';
import GrammarPage from './pages/GrammarPage';
import VocabularyPage from './pages/VocabularyPage';
import ConversationPage from './pages/ConversationPage';
import ReadingPage from './pages/ReadingPage';
import ListeningPage from './pages/ListeningPage';
import WritingPage from './pages/WritingPage';
import IdiomsPage from './pages/IdiomsPage';
import FormalPage from './pages/FormalPage';
import CulturePage from './pages/CulturePage';
import MediaPage from './pages/MediaPage';
import LiteraturePage from './pages/LiteraturePage';

function App() {
  const progressData = useProgress();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { progress, levelInfo, unlockedLevel, newAchievement, dismissAchievement } = progressData;

  const levelNames = { 1: 'नींव Foundation (A1)', 2: 'निर्माण Building (A2)', 3: 'विकास Growth (B1)', 4: 'प्रवाह Flow (B2)', 5: 'दक्षता Mastery (C1)' };

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        progress={progress}
        unlockedLevel={unlockedLevel}
        levelName={levelNames[unlockedLevel]}
      />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="main-area">
        {/* Topbar */}
        <div className="topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} id="menu-toggle">☰</button>
            <span className="topbar-brand">HindiSetu</span>
            <span className="topbar-level-text">
              Lv.{unlockedLevel} • {levelNames[unlockedLevel]}
            </span>
          </div>
          <div className="topbar-right">
            <div className="topbar-stat">
              <span className="stat-icon">🔥</span>
              <span className="stat-value">{progress.streak}</span>
              <span className="stat-text">streak</span>
            </div>
            <div className="topbar-stat">
              <span className="stat-icon">⚡</span>
              <span className="stat-value">{progress.xp}</span>
              <span className="stat-text">XP</span>
            </div>
            <div className="topbar-stat">
              <span className="stat-icon">🏆</span>
              <span className="stat-value">Lv.{levelInfo.level}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard {...progressData} />} />
            <Route path="/script" element={<ScriptPage {...progressData} />} />
            <Route path="/grammar" element={<GrammarPage {...progressData} />} />
            <Route path="/vocabulary" element={<VocabularyPage {...progressData} />} />
            <Route path="/conversation" element={<ConversationPage {...progressData} />} />
            <Route path="/reading" element={<ReadingPage {...progressData} />} />
            <Route path="/listening" element={<ListeningPage {...progressData} />} />
            <Route path="/writing" element={<WritingPage {...progressData} />} />
            <Route path="/idioms" element={<IdiomsPage {...progressData} />} />
            <Route path="/formal" element={<FormalPage {...progressData} />} />
            <Route path="/culture" element={<CulturePage {...progressData} />} />
            <Route path="/media" element={<MediaPage {...progressData} />} />
            <Route path="/literature" element={<LiteraturePage {...progressData} />} />
          </Routes>
        </div>
      </div>

      {/* Achievement Popup */}
      {newAchievement && (
        <div className="achievement-popup" onClick={dismissAchievement}>
          <span className="achievement-icon">{newAchievement.icon}</span>
          <div>
            <div className="achievement-name">🎉 {newAchievement.name}</div>
            <div className="achievement-text">{newAchievement.desc}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
