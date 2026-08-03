import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'My worlds', to: '/worlds' },
  { label: 'Templates', to: '/templates' },
  { label: 'Students', to: '/students' },
  { label: 'Assets', to: '/assets' },
  { label: 'Settings', to: '/settings' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <p className="sidebar-brand-name">CYOA Teacher</p>
        <p className="sidebar-brand-sub">Creation tool</p>
      </div>

      <nav className="sidebar-nav">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="avatar">AL</div>
        <div className="sidebar-who">
          <p className="sidebar-who-name">A. Lindqvist</p>
          <p className="sidebar-who-role">Year 5</p>
        </div>
      </div>
    </aside>
  )
}
