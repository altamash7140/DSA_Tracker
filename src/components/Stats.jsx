import React, { useEffect, useRef, useMemo } from 'react';
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { REVISION_INTERVALS } from '../utils/constants';
import StatCard from './shared/StatCard';

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Stats({ problems }) {
  const diffRef = useRef(null);
  const topicRef = useRef(null);
  const diffChart = useRef(null);
  const topicChart = useRef(null);

  const solved = problems.filter((p) => p.status !== 'unsolved');

  const topicEntries = useMemo(() => {
    const m = {};
    solved.forEach((p) => { m[p.topic] = (m[p.topic] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [solved]);

  const platformMap = useMemo(() => {
    const m = {};
    problems.forEach((p) => { m[p.platform] = (m[p.platform] || 0) + 1; });
    return m;
  }, [problems]);

  const completion = problems.length
    ? Math.round((solved.length / problems.length) * 100)
    : 0;

  // Difficulty doughnut chart
  useEffect(() => {
    if (!diffRef.current) return;
    if (diffChart.current) diffChart.current.destroy();

    const easy = problems.filter((p) => p.difficulty === 'Easy' && p.status !== 'unsolved').length;
    const med = problems.filter((p) => p.difficulty === 'Medium' && p.status !== 'unsolved').length;
    const hard = problems.filter((p) => p.difficulty === 'Hard' && p.status !== 'unsolved').length;

    diffChart.current = new Chart(diffRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Easy', 'Medium', 'Hard'],
        datasets: [{
          data: [easy, med, hard],
          backgroundColor: ['#22c55e', '#f59e0b', '#ef4444'],
          borderWidth: 0,
          hoverOffset: 4,
        }],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 10, font: { size: 11 }, color: '#9ca3af' },
          },
        },
      },
    });
    return () => { if (diffChart.current) diffChart.current.destroy(); };
  }, [problems]);

  // Topic bar chart
  useEffect(() => {
    if (!topicRef.current || !topicEntries.length) return;
    if (topicChart.current) topicChart.current.destroy();

    topicChart.current = new Chart(topicRef.current, {
      type: 'bar',
      data: {
        labels: topicEntries.map((e) => e[0]),
        datasets: [{
          data: topicEntries.map((e) => e[1]),
          backgroundColor: 'rgba(99, 102, 241, 0.7)',
          borderRadius: 4,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: { color: 'rgba(150,150,150,.1)' },
            ticks: { color: '#9ca3af', font: { size: 10 } },
          },
          y: {
            grid: { display: false },
            ticks: { color: '#9ca3af', font: { size: 11 } },
          },
        },
      },
    });
    return () => { if (topicChart.current) topicChart.current.destroy(); };
  }, [topicEntries]);

  return (
    <div>
      <h1 className="page-title">Statistics</h1>

      <div className="stat-grid">
        <StatCard label="Completion" value={`${completion}%`} sub={`${solved.length}/${problems.length} solved`} />
        <StatCard label="Easy Solved" value={problems.filter(p => p.difficulty === 'Easy' && p.status !== 'unsolved').length} color="var(--green)" />
        <StatCard label="Medium Solved" value={problems.filter(p => p.difficulty === 'Medium' && p.status !== 'unsolved').length} color="var(--yellow)" />
        <StatCard label="Hard Solved" value={problems.filter(p => p.difficulty === 'Hard' && p.status !== 'unsolved').length} color="var(--red)" />
      </div>

      <div className="grid-2 mb-4">
        <div className="card">
          <div className="section-title">Difficulty Distribution</div>
          <canvas ref={diffRef} style={{ maxHeight: 200 }} />
        </div>

        <div className="card">
          <div className="section-title">Top Topics</div>
          {topicEntries.length ? (
            <canvas ref={topicRef} style={{ maxHeight: 200 }} />
          ) : (
            <div style={{ color: 'var(--text2)', fontSize: 13, padding: '16px 0' }}>
              Solve problems to see topic stats.
            </div>
          )}
        </div>
      </div>

      {/* Platform breakdown */}
      <div className="card mb-4">
        <div className="section-title">Platform Breakdown</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Object.entries(platformMap).map(([pl, cnt]) => (
            <div
              key={pl}
              style={{
                background: 'var(--bg2)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                padding: '10px 16px',
                textAlign: 'center',
                minWidth: 80,
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>{cnt}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{pl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Spaced repetition progress */}
      <div className="card">
        <div className="section-title">Spaced Repetition Completion</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {REVISION_INTERVALS.map((interval, i) => {
            const cnt = problems.filter(
              (p) => p.revisionIndex > i && p.status !== 'unsolved'
            ).length;
            return (
              <div
                key={interval}
                style={{
                  background: 'var(--bg2)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '10px 16px',
                  textAlign: 'center',
                  minWidth: 80,
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>{cnt}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 2 }}>Day {interval}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>completed</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
