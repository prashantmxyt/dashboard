import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isToday } from 'date-fns';

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const startDay = startOfMonth(currentDate);
  const endDay = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: startDay, end: endDay });

  // Add padding days for the calendar grid
  const startDayOfWeek = startDay.getDay();
  const paddingDays = Array.from({ length: startDayOfWeek }, () => null);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  // Mock events
  const hasEvent = (date) => {
    const day = date.getDate();
    return [5, 12, 14, 18, 22, 25].includes(day);
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">Schedule your time.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="btn btn-ghost" onClick={prevMonth}><ChevronLeft size={20} /></button>
          <span style={{ fontSize: '1.25rem', fontWeight: '600', minWidth: '150px', textAlign: 'center' }}>
            {format(currentDate, 'MMMM yyyy')}
          </span>
          <button className="btn btn-ghost" onClick={nextMonth}><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="glass-panel" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1rem', marginBottom: '1rem', textAlign: 'center', fontWeight: '600', color: 'var(--text-secondary)' }}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day}>{day}</div>
          ))}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1rem', flexGrow: 1 }}>
          {paddingDays.map((_, i) => (
            <div key={`pad-${i}`} style={{ opacity: 0.1, backgroundColor: 'var(--bg-base)', borderRadius: 'var(--radius-md)' }}></div>
          ))}
          
          {daysInMonth.map((day, i) => {
            const today = isToday(day);
            const eventDay = hasEvent(day);
            return (
              <div 
                key={i} 
                style={{ 
                  backgroundColor: today ? 'var(--accent-primary)' : 'var(--bg-base)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '0.75rem', 
                  display: 'flex', 
                  flexDirection: 'column',
                  border: today ? 'none' : '1px solid var(--border-color)',
                  color: today ? 'white' : 'inherit',
                  position: 'relative'
                }}
              >
                <span style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{format(day, 'd')}</span>
                {eventDay && (
                  <div style={{ 
                    width: '8px', 
                    height: '8px', 
                    backgroundColor: today ? 'white' : 'var(--accent-secondary)', 
                    borderRadius: '50%',
                    position: 'absolute',
                    bottom: '1rem',
                    left: '50%',
                    transform: 'translateX(-50%)'
                  }}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
