import React, { useMemo } from 'react';
import { today, addDays, diffDays, dayLabel } from '../utils/dateUtils';
import { REVISION_INTERVALS } from '../utils/constants';
import StatCard from './shared/StatCard';
import Badge from './shared/Badge';

export default function Dashboard({ problems, onRevise, onToggle }) {
  const todayStr = today();
  const solved = problems.filter(
    (p) => p.status === 'solved' || p.status === 'needs_revision'
  );

  const revisionDue = problems.filter((p) => {
    if (p.revisionIndex >= REVISION_INTERVALS.length) return false;
    const due = p.revisionSchedule[p.revisionIndex];
    return due && due <= todayStr && p.status !== 'unsolved';
  });

  const overdue = revisionDue.filter(
    (p) => p.revisionSchedule[p.revisionIndex] < todayStr
  );

  const weekDays = useMemo(() => {
    const dates = new Set(solved.map((p) => p.solvedDate).filter(Boolean));
    return Array.from({ length: 7 }, (_, i) => {
      const d = addDays(todayStr, -(6 - i));
      return { date: d, active: dates.has(d), isToday: i === 6, label: dayLabel(d) };
    });
  }, [solved, todayStr]);

  const topicCounts = useMemo(() => {
    const m = {};
    solved.forEach((p) => {
      m[p.topic] = (m[p.topic] || 0) + 1;
    });
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [solved]);

  const maxTopic = topicCounts.length ? topicCounts[0][1] : 1;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="page-title" style={{ margin: 0 }}>Dashboard</h1>
        <span style={{ fontSize: 12, color: 'var(--text2)' }}>{todayStr}</span>
      </div>

      {/* Stat cards */}
      <div className="stat-grid">
        <StatCard label="Total Solved" value={solved.length} sub={`of ${problems.length} problems`} />
        <StatCard label="Easy" value={problems.filter(p => p.difficulty === 'Easy' && p.status !== 'unsolved').length} sub="solved" color="var(--green)" />
        <StatCard label="Medium" value={problems.filter(p => p.difficulty === 'Medium' && p.status !== 'unsolved').length} sub="solved" color="var(--yellow)" />
        <StatCard label="Hard" value={problems.filter(p => p.difficulty === 'Hard' && p.status !== 'unsolved').length} sub="solved" color="var(--red)" />
        <StatCard
          label="Due Today"
          value={revisionDue.length}
          sub={overdue.length > 0 ? `${overdue.length} overdue` : 'all good'}
          color={overdue.length > 0 ? 'var(--red)' : 'var(--accent)'}
        />
      </div>

      {/* Week activity + Topic progress */}
      <div className="grid-2 mb-4">
        <div className="card">
          <div className="section-title">This Week</div>
          <div className="week-grid">
            {weekDays.map((d) => (
              <div
                key={d.date}
                title={d.date}
                className="week-dot"
                style={{
                  background: d.active ? (d.isToday ? 'var(--green)' : 'var(--accent)') : 'var(--bg3)',
                  border: d.isToday ? '2px solid var(--accent)' : '2px solid transparent',
                }}
              >
                <span
                  className="week-dot-label"
                  style={{ color: d.active ? '#fff' : 'var(--text3)' }}
                >
                  {d.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title">Topic Progress</div>
          {topicCounts.length === 0 ? (
            <div style={{ color: 'var(--text2)', fontSize: 13 }}>No solved problems yet.</div>
          ) : (
            topicCounts.map(([topic, count]) => (
              <div key={topic} className="topic-row">
                <span className="topic-name">{topic}</span>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${(count / maxTopic) * 100}%` }}
                  />
                </div>
                <span className="topic-count">{count}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Revision due */}
      {revisionDue.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <div className="section-title" style={{ margin: 0 }}>Today's Revision</div>
            <span className="badge badge-topic">{revisionDue.length} due</span>
          </div>

          {revisionDue.slice(0, 6).map((p) => {
            const due = p.revisionSchedule[p.revisionIndex];
            const isOver = due < todayStr;
            return (
              <div key={p.id} className="revision-item">
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-2">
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
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>
                    {p.topic} ·{' '}
                    <span style={{ color: isOver ? 'var(--red)' : 'var(--blue)' }}>
                      {isOver ? `${diffDays(todayStr, due)}d overdue` : 'Due today'}
                    </span>
                    {' '}· Round {p.revisionIndex + 1}/{REVISION_INTERVALS.length}
                  </div>
                </div>
                <button className="btn btn-outline" onClick={() => onRevise(p.id)}>
                  ✓ Done
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
