import React from 'react';

const TABS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'problems', label: 'Problems' },
  { key: 'revision', label: 'Revision' },
  { key: 'stats', label: 'Stats' },
];

export default function TopBar({ page, setPage, theme, setTheme, onAdd }) {
  return (
    <div className="topbar">
      <div className="topbar-logo">
        DSA<span>Tracker</span>
      </div>

      <nav className="topbar-nav">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={page === t.key ? 'active' : ''}
            onClick={() => setPage(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="topbar-right">
        <button
          className="icon-btn"
          onClick={() => setTheme((th) => (th === 'dark' ? 'light' : 'dark'))}
          title="Toggle dark mode"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className="btn btn-primary" onClick={onAdd}>
          + Add Problem
        </button>
      </div>
    </div>
  );
}
