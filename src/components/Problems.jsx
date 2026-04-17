import React, { useState, useMemo } from 'react';
import { TOPICS, DIFFICULTIES } from '../utils/constants';
import Badge from './shared/Badge';

export default function Problems({ problems, onAdd, onEdit, onDelete, onToggle }) {
  const [search, setSearch] = useState('');
  const [fTopic, setFTopic] = useState('');
  const [fDiff, setFDiff] = useState('');
  const [fStatus, setFStatus] = useState('');
  const [expandedNotes, setExpandedNotes] = useState(null);

  const filtered = useMemo(
    () =>
      problems.filter((p) => {
        if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (fTopic && p.topic !== fTopic) return false;
        if (fDiff && p.difficulty !== fDiff) return false;
        if (fStatus && p.status !== fStatus) return false;
        return true;
      }),
    [problems, search, fTopic, fDiff, fStatus]
  );

  const clearFilters = () => {
    setSearch('');
    setFTopic('');
    setFDiff('');
    setFStatus('');
  };

  const hasFilters = search || fTopic || fDiff || fStatus;

  const statusLabel = (status) => {
    if (status === 'solved') return 'Solved';
    if (status === 'needs_revision') return 'Needs Revision';
    return 'Unsolved';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h1 className="page-title" style={{ margin: 0 }}>
          Problems ({filtered.length})
        </h1>
        <button className="btn btn-primary" onClick={onAdd}>
          + Add Problem
        </button>
      </div>

      {/* Filter bar */}
      <div className="filter-bar">
        <div className="search-bar">
          <span style={{ color: 'var(--text3)', fontSize: 14 }}>🔍</span>
          <input
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={fTopic} onChange={(e) => setFTopic(e.target.value)}>
          <option value="">All Topics</option>
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select value={fDiff} onChange={(e) => setFDiff(e.target.value)}>
          <option value="">All Difficulties</option>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select value={fStatus} onChange={(e) => setFStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
          <option value="needs_revision">Needs Revision</option>
        </select>

        {hasFilters && (
          <button className="btn btn-ghost" onClick={clearFilters} style={{ fontSize: 12 }}>
            ✕ Clear
          </button>
        )}
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <div className="empty-title">No problems found</div>
          <div style={{ fontSize: 13, color: 'var(--text3)' }}>
            Try adjusting your filters or add a new problem.
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="problem-table">
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Title</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Platform</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <React.Fragment key={p.id}>
                  <tr>
                    {/* Solved toggle */}
                    <td>
                      <button
                        onClick={() => onToggle(p.id)}
                        title={p.status !== 'unsolved' ? 'Mark unsolved' : 'Mark solved'}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          border: `2px solid ${p.status !== 'unsolved' ? 'var(--green)' : 'var(--border2)'}`,
                          background: p.status !== 'unsolved' ? 'var(--green)' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          color: '#fff',
                          fontSize: 11,
                          flexShrink: 0,
                        }}
                      >
                        {p.status !== 'unsolved' ? '✓' : ''}
                      </button>
                    </td>

                    {/* Title */}
                    <td>
                      <div className="flex items-center gap-2">
                        <a
                          href={p.link || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontWeight: 500, fontSize: 13, color: 'var(--text)' }}
                        >
                          {p.title}
                        </a>
                        {p.notes && (
                          <button
                            title="View notes"
                            onClick={() =>
                              setExpandedNotes(expandedNotes === p.id ? null : p.id)
                            }
                            style={{
                              fontSize: 12,
                              color: 'var(--accent)',
                              opacity: 0.7,
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                            }}
                          >
                            📝
                          </button>
                        )}
                      </div>
                    </td>

                    <td><Badge type="topic">{p.topic}</Badge></td>
                    <td><Badge type={p.difficulty.toLowerCase()}>{p.difficulty}</Badge></td>
                    <td>
                      <span className="platform-badge">{p.platform}</span>
                    </td>
                    <td>
                      <Badge type={p.status}>{statusLabel(p.status)}</Badge>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onEdit(p.id)}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 4,
                            border: '1px solid var(--border2)',
                            background: 'none',
                            cursor: 'pointer',
                            fontSize: 11,
                            color: 'var(--text2)',
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(p.id)}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 4,
                            border: '1px solid var(--red)',
                            background: 'none',
                            cursor: 'pointer',
                            fontSize: 11,
                            color: 'var(--red)',
                          }}
                        >
                          Del
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Expanded notes row */}
                  {expandedNotes === p.id && p.notes && (
                    <tr>
                      <td colSpan={7} style={{ padding: '0 12px 10px 52px' }}>
                        <div className="notes-preview">{p.notes}</div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
