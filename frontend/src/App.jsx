import React, { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: trimmed }),
      });
      const created = await res.json();
      setTasks(prev => [created, ...prev]);
      setNewTask('');
    } catch (err) {
      setError('Failed to add task.');
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: '24px',
    }}>
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        padding: '40px',
        width: '100%',
        maxWidth: '520px',
      }}>
        {/* Header */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#1e1b4b',
            margin: 0,
          }}>
            ✅ My Tasks
          </h1>
          <p style={{ color: '#6b7280', marginTop: '6px', fontSize: '0.95rem' }}>
            Stay organized and get things done
          </p>
        </div>

        {/* Input Row */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '28px' }}>
          <input
            type="text"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a new task..."
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '10px',
              border: '2px solid #e5e7eb',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.2s',
              color: '#1f2937',
            }}
            onFocus={e => e.target.style.borderColor = '#667eea'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
          />
          <button
            onClick={addTask}
            style={{
              padding: '12px 22px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(102,126,234,0.4)',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.target.style.opacity = '0.88'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >
            + Add
          </button>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: '#fee2e2',
            color: '#b91c1c',
            padding: '10px 14px',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '0.9rem',
          }}>
            {error}
          </div>
        )}

        {/* Task Count */}
        {!loading && (
          <div style={{
            fontSize: '0.85rem',
            color: '#9ca3af',
            marginBottom: '14px',
            fontWeight: '500',
          }}>
            {tasks.length === 0 ? 'No tasks yet' : `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
          </div>
        )}

        {/* Task List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', color: '#9ca3af', padding: '24px 0', fontSize: '0.95rem' }}>
              Loading tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div style={{
              textAlign: 'center',
              color: '#d1d5db',
              padding: '40px 0',
              fontSize: '3rem',
            }}>
              🗒️
              <p style={{ fontSize: '0.95rem', color: '#9ca3af', marginTop: '8px' }}>
                Nothing here yet. Add your first task!
              </p>
            </div>
          ) : (
            tasks.map(task => (
              <div
                key={task.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  background: '#f9fafb',
                  borderRadius: '10px',
                  border: '1px solid #f3f4f6',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f0f4ff'}
                onMouseLeave={e => e.currentTarget.style.background = '#f9fafb'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: '1.1rem' }}>📌</span>
                  <span style={{
                    color: '#1f2937',
                    fontSize: '0.97rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {task.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#d1d5db',
                    fontSize: '1.2rem',
                    padding: '4px 6px',
                    borderRadius: '6px',
                    lineHeight: 1,
                    transition: 'color 0.2s, background 0.2s',
                    marginLeft: '10px',
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => { e.target.style.color = '#ef4444'; e.target.style.background = '#fee2e2'; }}
                  onMouseLeave={e => { e.target.style.color = '#d1d5db'; e.target.style.background = 'none'; }}
                  title="Delete task"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}