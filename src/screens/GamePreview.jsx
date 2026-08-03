import { useNavigate } from 'react-router-dom'
import Layout, { StepHeader } from '../components/Layout.jsx'
import { Button } from '../components/ui.jsx'
import './GamePreview.css'

const TIMELINE = [
  'Wage dispute begins',
  'Workers unionise',
  'Talks break down',
  'Picket at the depot',
  'Riot, 12 May 1955',
]

const CHARACTERS = [
  { name: 'Bus worker', role: 'Rode the picket line' },
  { name: 'Student union rep', role: 'Organised support' },
]

export default function GamePreview() {
  const navigate = useNavigate()
  return (
    <Layout>
      <StepHeader
        title="Game preview"
        subtitle="Step 3 of 4 — this is what your class will play. Edit any section before generating the quiz."
        step="Step 3 / 4"
      />

      <div className="cols">
        <div className="col-main">
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">The Hock Lee Bus Riots</span>
              <span className="panel-meta preview-tagline">Short play · 25 min</span>
              <button className="link-edit">Edit</button>
            </div>
            <p className="t-body muted">
              A short unit on industrial action in 1950s Singapore, aimed at Year 5. Students
              investigate why the strike turned violent.
            </p>
          </div>

          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Timeline</span>
              <span className="panel-meta">1954 – 1956</span>
              <button className="link-edit">Edit</button>
            </div>
            <div className="scene-list">
              {TIMELINE.map((event, i) => (
                <span key={event} className="scene-chip is-done">
                  <span className="scene-num">{i + 1}</span>
                  {event}
                </span>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Characters</span>
              <span className="panel-meta">2 of 3</span>
              <button className="link-edit">Edit</button>
            </div>
            <div className="char-cards">
              {CHARACTERS.map((c) => (
                <div key={c.name} className="char-card">
                  <div className="char-avatar" />
                  <div>
                    <p className="t-body" style={{ fontWeight: 500 }}>
                      {c.name}
                    </p>
                    <p className="t-body-sm muted">{c.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-side">
          <div className="panel">
            <span className="panel-title">Learning objectives</span>
            <div className="obj-row">
              <span className="obj-check" />
              <p className="t-body-sm">Explain why the Hock Lee bus workers went on strike.</p>
            </div>
            <div className="obj-row">
              <span className="obj-check is-done">✓</span>
              <p className="t-body-sm">Weigh competing accounts of how the violence began.</p>
            </div>
          </div>

          <div className="panel">
            <span className="panel-title">Artefacts</span>
            <div className="scene-list">
              <span className="artefact-chip">Wage notice</span>
              <span className="artefact-chip">Newspaper report</span>
            </div>
          </div>

          <div className="next-step">
            <p className="panel-title" style={{ color: 'var(--color-info)' }}>
              Next step
            </p>
            <p className="t-body-sm muted">
              The quiz is generated from your objectives — 4 multiple choice, 1 contextual and 1
              critical thinking question. You can edit every one.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <Button variant="ghost" onClick={() => navigate('/build')}>
          Back
        </Button>
        <Button onClick={() => navigate('/quiz-list')}>Generate quiz</Button>
      </div>
    </Layout>
  )
}
