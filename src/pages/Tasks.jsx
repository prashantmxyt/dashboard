import { useState } from 'react';
import { Plus, Filter, Calendar as CalendarIcon, Check } from 'lucide-react';

export default function Tasks() {
  const [filter, setFilter] = useState('All'); // All, Active, Done
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Finalize presentation deck', priority: 'high', date: 'Today', completed: false },
    { id: 2, title: 'Review Q3 marketing metrics', priority: 'medium', date: 'Tomorrow', completed: false },
    { id: 3, title: 'Update documentation for API', priority: 'low', date: 'Oct 15', completed: true },
    { id: 4, title: 'Weekly sync with engineering', priority: 'medium', date: 'Today', completed: false },
    { id: 5, title: 'Draft newsletter', priority: 'low', date: 'Oct 18', completed: false },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Done') return t.completed;
    return true;
  });

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Manage your daily priorities.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['All', 'Active', 'Done'].map(f => (
              <button 
                key={f}
                className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <button className="btn btn-ghost">
            <Filter size={18} /> Filter
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filteredTasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No tasks found for this filter.
            </div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div 
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed && <Check size={14} strokeWidth={3} />}
                </div>
                
                <div className="task-content">
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <CalendarIcon size={12} /> {task.date}
                    </span>
                    <span className={`badge badge-${task.priority}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
