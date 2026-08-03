import './ui.css'

/* ---------------- Button ---------------- */
export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button className={`btn btn-${variant} btn-${size} ${className}`} {...props}>
      {children}
    </button>
  )
}

/* ---------------- Badge ---------------- */
// tone: neutral | live | draft | success | info | accent | error
export function Badge({ children, tone = 'neutral', className = '' }) {
  return <span className={`badge badge-${tone} ${className}`}>{children}</span>
}

/* ---------------- Pill tag (rounded chip w/ dot or plain) ---------------- */
export function Tag({ children, active = false, className = '', ...props }) {
  return (
    <span className={`tag ${active ? 'tag-active' : ''} ${className}`} {...props}>
      {children}
    </span>
  )
}

/* ---------------- Card surface ---------------- */
export function Card({ children, className = '', raised = false, ...props }) {
  return (
    <div className={`card ${raised ? 'card-raised' : ''} ${className}`} {...props}>
      {children}
    </div>
  )
}

/* ---------------- Progress bar ---------------- */
export function Progress({ value = 0, tone = 'primary' }) {
  return (
    <div className="progress">
      <div
        className={`progress-fill progress-${tone}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  )
}

/* ---------------- Segmented control ---------------- */
export function Segmented({ options, value, onChange }) {
  return (
    <div className="segmented" role="tablist">
      {options.map((opt) => {
        const val = typeof opt === 'string' ? opt : opt.value
        const label = typeof opt === 'string' ? opt : opt.label
        return (
          <button
            key={val}
            role="tab"
            aria-selected={value === val}
            className={`segmented-item ${value === val ? 'is-active' : ''}`}
            onClick={() => onChange && onChange(val)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

/* ---------------- Tabs (underline) ---------------- */
export function Tabs({ options, value, onChange }) {
  return (
    <div className="tabs">
      {options.map((opt) => {
        const val = typeof opt === 'string' ? opt : opt.value
        const label = typeof opt === 'string' ? opt : opt.label
        return (
          <button
            key={val}
            className={`tab ${value === val ? 'is-active' : ''}`}
            onClick={() => onChange && onChange(val)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
