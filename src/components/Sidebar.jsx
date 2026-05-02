import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, StickyNote, Calendar, Bot, Menu } from 'lucide-react';

export default function Sidebar({ collapsed, setCollapsed }) {
  const navItems = [
    { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/tasks', icon: <CheckSquare size={20} />, label: 'Tasks' },
    { path: '/notes', icon: <StickyNote size={20} />, label: 'Notes' },
    { path: '/calendar', icon: <Calendar size={20} />, label: 'Calendar' },
    { path: '/assistant', icon: <Bot size={20} />, label: 'AI Assistant' },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-icon" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <Menu size={18} /> : 'N'}
        </div>
        {!collapsed && <span className="logo-text text-gradient">Nexus AI</span>}
      </div>
      
      <nav className="nav-links">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={collapsed ? item.label : ''}
          >
            <div className="nav-icon">{item.icon}</div>
            <span className="nav-text">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
