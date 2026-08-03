import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout, { StepHeader } from '../components/Layout.jsx'
import { Button, Segmented } from '../components/ui.jsx'
import './BuildAdventure.css'

const KEY_EVENTS = [
  'Wage dispute begins',
  'Workers unionise',
  'Talks break down',
  'Picket at the depot',
  'Riot, 12 May 1955',
]

export default function BuildAdventure() {
  const navigate = useNavigate()
  const [length, setLength] = useState('Short')
  const [duration, setDuration] = useState(25)

  return (
    <Layout>
      <StepHeader
        title="Build your own adventure"
        subtitle="Step 1 of 4 — set the topic. Everything here shapes what the game generates."
        step="Step 1 / 4"
      />

      <div className="cols">
        <div className="col-main">
          {/* Topic */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Topic</span>
              <span className="panel-meta">Unit or chapter title</span>
            </div>
            <input className="input" defaultValue="The Hock Lee Bus Riots" />
            <textarea
              className="textarea"
              rows={2}
              defaultValue="A short unit on industrial action in 1950s Singapore, aimed at Year 5. Students investigate why the strike turned violent."
            />
          </div>

          {/* Key events */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Key events</span>
              <span className="panel-meta">Recommended · 5 of 8</span>
            </div>
            <div className="years-row">
              <input className="input year-input" defaultValue="1954" />
              <span className="muted">to</span>
              <input className="input year-input" defaultValue="1956" />
              <span className="panel-meta years-hint">Sets the timeline students move along</span>
            </div>
            <div className="scene-list">
              {KEY_EVENTS.map((event) => (
                <span key={event} className="data-chip">
                  {event}
                </span>
              ))}
              <button className="add-chip">+ Add event</button>
            </div>
          </div>

          {/* Learning objectives */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Learning objectives</span>
              <span className="panel-meta">2 of 3</span>
            </div>
            <div className="obj-row">
              <span className="obj-check" />
              <input
                className="input"
                defaultValue="Explain why the Hock Lee bus workers went on strike."
              />
            </div>
            <div className="obj-row">
              <span className="obj-check is-done">✓</span>
              <input
                className="input"
                defaultValue="Weigh competing accounts of how the violence began."
              />
            </div>
            <button className="add-chip">+ Add objective</button>
          </div>
        </div>

        <div className="col-side">
          <div className="panel">
            <span className="panel-title">Play length</span>
            <Segmented options={['Short', 'Medium', 'Long']} value={length} onChange={setLength} />
            <p className="t-body-sm muted">
              Short play = 4 turns, 5 key events and 1 learning objective per character.
            </p>
          </div>

          <div className="panel">
            <span className="panel-title">Gameplay duration</span>
            <div className="stepper">
              <button className="stepper-btn" onClick={() => setDuration((d) => Math.max(5, d - 5))}>
                −
              </button>
              <span className="stepper-value">{duration} min</span>
              <button className="stepper-btn" onClick={() => setDuration((d) => d + 5)}>
                +
              </button>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Playable characters</span>
              <span className="panel-meta">Max 3</span>
            </div>
            <div className="scene-list">
              <span className="data-chip">Bus worker</span>
              <span className="data-chip">Student union rep</span>
              <button className="add-chip">+ Add character</button>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Playable artefacts</span>
              <span className="panel-meta">Limited by duration</span>
            </div>
            <div className="scene-list">
              <span className="data-chip">Wage notice</span>
              <span className="data-chip">Newspaper report</span>
              <button className="add-chip">+ Add</button>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Exclusion list</span>
              <span className="panel-meta">Optional</span>
            </div>
            <input className="input" placeholder="Graphic injury detail, named casualties" />
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <Button variant="ghost" onClick={() => navigate('/')}>
          Save draft
        </Button>
        <Button onClick={() => navigate('/preview')}>Next: characters</Button>
      </div>
    </Layout>
  )
}
