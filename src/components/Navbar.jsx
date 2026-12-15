import React from 'react';
import {
  Briefcase,
  BookOpen,
  Building2,
  LayoutDashboard,
  Moon,
  Sun,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
  apiConnected,
  stats
}) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'jobs', label: 'Job Portal', icon: Briefcase },
    { id: 'prep', label: 'Preparation Hub', icon: BookOpen },
    { id: 'companies', label: 'Companies Hiring', icon: Building2 }
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button className="brand" onClick={() => setActiveTab('dashboard')}>
          <span className="brand-icon">
            <Sparkles size={19} />
          </span>
          <span>PrepHire</span>
        </button>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <div
            className="progress-pill"
            title={apiConnected ? 'Connected to Express backend API' : 'Offline mode'}
            style={{
              color: apiConnected ? 'var(--success)' : 'var(--text-muted)'
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: apiConnected ? 'var(--success)' : 'var(--warning)'
              }}
            />
            <span>{apiConnected ? 'API Live' : 'Local'}</span>
          </div>
          <div className="progress-pill" title="Completed topics & solved questions">
            <CheckCircle2 size={15} color="var(--success)" />
            <span>
              {stats.completedTopics}/{stats.totalTopics} Notes · {stats.solvedCount} Solved
            </span>
          </div>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
