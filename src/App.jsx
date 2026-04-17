import React, { useState, useEffect } from 'react';
import { useStorage } from './hooks/useStorage';
import { useProblems } from './hooks/useProblems';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import Problems from './components/Problems';
import Revision from './components/Revision';
import Stats from './components/Stats';
import AddModal from './components/AddModal';

export default function App() {
  const [theme, setTheme] = useStorage('dsa_theme', 'light');
  const [page, setPage] = useState('dashboard');
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const { problems, addOrUpdate, deleteProblem, toggleSolved, markRevised } =
    useProblems();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleOpenAdd = () => {
    setEditId(null);
    setModal(true);
  };

  const handleOpenEdit = (id) => {
    setEditId(id);
    setModal(true);
  };

  const handleSave = (data) => {
    addOrUpdate(data, editId);
    setModal(false);
    setEditId(null);
  };

  const handleCloseModal = () => {
    setModal(false);
    setEditId(null);
  };

  const editingProblem = editId ? problems.find((p) => p.id === editId) : null;

  return (
    <div className="app">
      <TopBar
        page={page}
        setPage={setPage}
        theme={theme}
        setTheme={setTheme}
        onAdd={handleOpenAdd}
      />

      <div className="main">
        {page === 'dashboard' && (
          <Dashboard
            problems={problems}
            onRevise={markRevised}
            onToggle={toggleSolved}
          />
        )}
        {page === 'problems' && (
          <Problems
            problems={problems}
            onAdd={handleOpenAdd}
            onEdit={handleOpenEdit}
            onDelete={deleteProblem}
            onToggle={toggleSolved}
          />
        )}
        {page === 'revision' && (
          <Revision
            problems={problems}
            onRevise={markRevised}
            onToggle={toggleSolved}
          />
        )}
        {page === 'stats' && <Stats problems={problems} />}
      </div>

      {modal && (
        <AddModal
          onClose={handleCloseModal}
          onSave={handleSave}
          initial={editingProblem}
        />
      )}
    </div>
  );
}
