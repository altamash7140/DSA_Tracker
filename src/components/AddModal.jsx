import React, { useState } from 'react';
import { TOPICS, PLATFORMS, DIFFICULTIES, STATUS_OPTIONS } from '../utils/constants';

export default function AddModal({ onClose, onSave, initial }) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    platform: initial?.platform || 'LeetCode',
    difficulty: initial?.difficulty || 'Medium',
    topic: initial?.topic || 'Arrays',
    link: initial?.link || '',
    status: initial?.status || 'unsolved',
    notes: initial?.notes || '',
  });

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const isValid = form.title.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-title">{initial ? 'Edit Problem' : 'Add New Problem'}</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Problem Title *</label>
            <input
              type="text"
              placeholder="e.g. Two Sum"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Problem Link</label>
            <input
              type="url"
              placeholder="https://leetcode.com/problems/..."
              value={form.link}
              onChange={(e) => set('link', e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Platform</label>
              <select value={form.platform} onChange={(e) => set('platform', e.target.value)}>
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select value={form.difficulty} onChange={(e) => set('difficulty', e.target.value)}>
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Topic</label>
            <select value={form.topic} onChange={(e) => set('topic', e.target.value)}>
              {TOPICS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value)}>
              {STATUS_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Notes / Key Patterns</label>
            <textarea
              placeholder="Approach, key insight, time complexity, patterns..."
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
            />
          </div>

          <div className="flex gap-2 justify-between" style={{ marginTop: 20 }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!isValid}
            >
              {initial ? 'Save Changes' : 'Add Problem'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
