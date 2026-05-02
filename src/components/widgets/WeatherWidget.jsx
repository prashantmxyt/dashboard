import { useState } from 'react';
import { CloudRain, Wind, Thermometer, Droplets } from 'lucide-react';

export default function WeatherWidget() {
  const [unit, setUnit] = useState('C');
  const tempC = 28;
  const tempF = Math.round((tempC * 9/5) + 32);

  return (
    <div className="widget-panel glass-panel">
      <div className="widget-header">
        <h3 className="widget-title">
          <CloudRain size={20} className="text-gradient" />
          Faridabad Weather
        </h3>
        <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--bg-base)', padding: '2px', borderRadius: 'var(--radius-md)' }}>
          <button 
            className={`btn ${unit === 'C' ? 'btn-primary' : 'btn-ghost'}`} 
            style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
            onClick={() => setUnit('C')}
          >°C</button>
          <button 
            className={`btn ${unit === 'F' ? 'btn-primary' : 'btn-ghost'}`} 
            style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
            onClick={() => setUnit('F')}
          >°F</button>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ fontSize: '3rem', fontWeight: '700', lineHeight: 1 }}>
            {unit === 'C' ? tempC : tempF}°
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>Light Rain • Feels like {unit === 'C' ? tempC + 2 : tempF + 3}°</div>
        </div>
        <div style={{ color: 'var(--accent-primary)' }}>
          <CloudRain size={64} strokeWidth={1.5} />
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          <Droplets size={16} color="var(--accent-primary)" />
          <div>
            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>78%</div>
            <div style={{ fontSize: '0.75rem' }}>Humidity</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          <Wind size={16} color="var(--accent-success)" />
          <div>
            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>12 km/h</div>
            <div style={{ fontSize: '0.75rem' }}>Wind</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          <Thermometer size={16} color="var(--accent-warning)" />
          <div>
            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>85</div>
            <div style={{ fontSize: '0.75rem' }}>AQI</div>
          </div>
        </div>
      </div>
    </div>
  );
}
