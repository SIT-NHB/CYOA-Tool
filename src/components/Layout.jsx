import Sidebar from './Sidebar.jsx'
import './Layout.css'

/**
 * App shell: fixed sidebar + scrollable main area.
 * Pass `header` for the standard page header row (title/subtitle + actions).
 */
export default function Layout({ children, maxWidth = 1200 }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <div className="app-main-inner" style={{ maxWidth }}>
          {children}
        </div>
      </main>
    </div>
  )
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header">
      <div className="page-header-title">
        <h1 className="t-h1">{title}</h1>
        {subtitle && <p className="t-body-sm muted">{subtitle}</p>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </div>
  )
}

export function StepHeader({ title, subtitle, step, actions }) {
  return (
    <div className="page-header">
      <div className="page-header-title">
        <h1 className="t-h1">{title}</h1>
        {subtitle && <p className="t-body-sm muted">{subtitle}</p>}
      </div>
      <div className="page-header-actions">
        {step && <span className="step-pill">{step}</span>}
        {actions}
      </div>
    </div>
  )
}
