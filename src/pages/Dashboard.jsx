import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Target, Clock, FileText, Zap, Calendar as CalendarIcon } from 'lucide-react';
import WeatherWidget from '../components/widgets/WeatherWidget';

export default function Dashboard() {
  const productivityData = [
    { name: 'Mon', focus: 4 },
    { name: 'Tue', focus: 6 },
    { name: 'Wed', focus: 5 },
    { name: 'Thu', focus: 8 },
    { name: 'Fri', focus: 7 },
    { name: 'Sat', focus: 3 },
    { name: 'Sun', focus: 2 },
  ];

  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'short' });

  const agenda = [
    { time: '09:00 AM', title: 'Team Sync', color: 'var(--accent-primary)' },
    { time: '11:30 AM', title: 'Design Review', color: 'var(--accent-secondary)' },
    { time: '02:00 PM', title: 'Deep Work Block', color: 'var(--accent-success)' },
    { time: '04:30 PM', title: 'Client Call', color: 'var(--accent-warning)' }
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Good Morning, Prashant!</h1>
          <p className="page-subtitle">Here is your daily productivity overview.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Stats Row */}
        <div className="col-span-12" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span>Active Tasks</span>
              <div className="stat-icon"><Target size={20} /></div>
            </div>
            <div className="stat-value">12</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--accent-success)' }}>+3 from yesterday</div>
          </div>
          
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span>Focus Time</span>
              <div className="stat-icon" style={{ color: 'var(--accent-secondary)' }}><Clock size={20} /></div>
            </div>
            <div className="stat-value">4h 20m</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Daily average</div>
          </div>
          
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span>Notes Taken</span>
              <div className="stat-icon" style={{ color: 'var(--accent-warning)' }}><FileText size={20} /></div>
            </div>
            <div className="stat-value">28</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Across 4 folders</div>
          </div>
          
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span>Current Streak</span>
              <div className="stat-icon" style={{ color: 'var(--accent-success)' }}><Zap size={20} /></div>
            </div>
            <div className="stat-value">5 Days</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Keep it up!</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="widget-panel glass-panel" style={{ height: '350px' }}>
            <div className="widget-header">
              <h3 className="widget-title">Weekly Productivity Trend</h3>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} 
                  contentStyle={{ backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                />
                <Bar dataKey="focus" radius={[4, 4, 0, 0]}>
                  {productivityData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.name === currentDay ? 'var(--accent-secondary)' : 'var(--accent-primary)'} 
                      style={{ transition: 'all 0.3s ease' }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <WeatherWidget />
          
          <div className="widget-panel glass-panel" style={{ flexGrow: 1 }}>
            <div className="widget-header">
              <h3 className="widget-title">
                <CalendarIcon size={20} className="text-gradient" />
                Today's Agenda
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {agenda.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '4px', height: '100%', minHeight: '40px', backgroundColor: item.color, borderRadius: '4px' }}></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontWeight: '600' }}>{item.title}</span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
