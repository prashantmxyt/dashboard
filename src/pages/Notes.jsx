import { Plus } from 'lucide-react';

export default function Notes() {
  const notes = [
    { id: 1, title: 'Product Ideas Q4', preview: 'We need to focus on AI integration across the suite. The main pain points are user onboarding and data sync between devices...', date: 'Oct 10, 2024', color: 'note-color-blue' },
    { id: 2, title: 'Meeting Notes: Design', preview: 'The new design language should feel more organic. Soft shadows, deep backgrounds, and high-contrast accents. We also decided to use Inter for typography.', date: 'Oct 12, 2024', color: 'note-color-purple' },
    { id: 3, title: 'Marketing Copy Draft', preview: 'Nexus AI - Your second brain. Stop trying to remember everything. Let Nexus do the heavy lifting while you focus on what actually matters.', date: 'Oct 14, 2024', color: 'note-color-pink' },
    { id: 4, title: 'API Refactoring', preview: 'Endpoints to update: /api/v1/users, /api/v1/tasks. Need to implement rate limiting and better error handling for 500s.', date: 'Oct 15, 2024', color: 'note-color-orange' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Notes</h1>
          <p className="page-subtitle">Capture your thoughts and ideas.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> New Note
        </button>
      </div>

      <div className="notes-grid">
        {notes.map(note => (
          <div key={note.id} className={`note-card ${note.color}`}>
            <h3 className="note-title">{note.title}</h3>
            <p className="note-preview">{note.preview}</p>
            <div className="note-date">{note.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
