import React, { useState } from 'react';
import { today, diffDays } from '../utils/dateUtils';
import { REVISION_INTERVALS } from '../utils/constants';
import Badge from './shared/Badge';

function categorize(p, todayStr) {
  if (!p.revisionSchedule.length || p.revisionIndex >= REVISION_INTERVALS.length) return null;
  const due = p.revisionSchedule[p.revisionIndex];
  if (!due) return null;
  if (due < todayStr) return 'overdue';
  if (due === todayStr) return 'today';
  const dd = diffDays(due, todayStr);
  return dd <= 3 ? 'soon' : 'upcoming';
}

export default function Revision({ problems, onRevise }) {
  const todayStr = today();
  const [tab, setTab] = useState('today');

  const grouped = { overdue: [], today: [], soon: [], upcoming: [] };
  problems.forEach((p) => {
    if (p.status !== 'unsolved') {
      const cat = categorize(p, todayStr);
      if (cat) grouped[cat].push(p);
    }
  });

  const tabs = [
    { key: 'today', label: `Today (${grouped.today.length})` },
    { key: 'overdue', label: `Overdue (${grouped.overdue.length})` },
    { key: 'soon', label: `Soon (${grouped.soon.length})` },
    { key: 'upcoming', label: `Upcoming (${grouped.upcoming.length})` },
  ];

  const items = grouped[tab];

  return (
    <div>
      <h1 className="page-title">Revision Schedule</h1>

      {/* Spaced repetition info */}
      <div className="card mb-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent)', padding: '12px 16px' }}>
        <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500, marginBottom: 4 }}>
          Spaced Repetition Schedule
        </div>
        <div style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {REVISION_INTERVALS.map((d, i) => (
            <span key={d}>Round {i + 1}: Day +{d}</span>
          ))}
        </div>
      </div>

      <div className="tab-pills">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab-pill ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">{tab === 'today' ? '🎉' : '📅'}</div>
          <div className="empty-title">
            {tab === 'today' ? 'All caught up!' : 'Nothing here'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text3)' }}>
            {tab === 'today'
              ? 'No revisions due today. Keep solving!'
              : 'No problems in this category.'}
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: 0 }}>
          {items.map((p) => {
            const due = p.revisionSchedule[p.revisionIndex];
            const isOver = due < todayStr;
            const daysUntil = diffDays(due, todayStr);

            return (
              <div key={p.id} className="revision-item">
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-2 mb-1">
                    <a
                      href={p.link || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 500, fontSize: 13, color: 'var(--text)' }}
                    >
                      {p.title}
                    </a>
                    <Badge type={p.difficulty.toLowerCase()}>{p.difficulty}</Badge>
                  </div>

                  <div
                    className="flex gap-3"
                    style={{ fontSize: 12, color: 'var(--text2)', flexWrap: 'wrap' }}
                  >
                    <span>{p.topic}</span>
                    <span style={{ color: 'var(--text3)' }}>{p.platform}</span>
                    <span
                      style={{
                        color: isOver
                          ? 'var(--red)'
                          : due === todayStr
                          ? 'var(--blue)'
                          : 'var(--text3)',
                      }}
                    >
                      {isOver
                        ? `${Math.abs(daysUntil)}d overdue`
                        : due === todayStr
                        ? 'Due today'
                        : `Due in ${daysUntil}d`}
                    </span>
                    <span style={{ color: 'var(--text3)' }}>
                      Round {p.revisionIndex + 1}/{REVISION_INTERVALS.length}
                    </span>
                  </div>

                  {p.notes && (
                    <div className="notes-preview" style={{ marginTop: 6 }}>
                      {p.notes.slice(0, 100)}
                      {p.notes.length > 100 ? '...' : ''}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onRevise(p.id)}
                  style={{
                    padding: '5px 14px',
                    borderRadius: 6,
                    border: '1px solid var(--accent)',
                    background: 'var(--accent-bg)',
                    color: 'var(--accent)',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  ✓ Mark Revised
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
