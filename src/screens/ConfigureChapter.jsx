import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout, { StepHeader } from '../components/Layout.jsx'
import { Button, Badge } from '../components/ui.jsx'
import './ConfigureChapter.css'

const CHARACTERS = ['Tan Kim Seng', 'Lim Chin Siong', 'Bus conductor']

const SCENES = [
  'Arrival at the depot',
  'Wage notice posted',
  'Workers meet',
  'Union forms',
  'Talks break down',
  'Picket line',
  'Night vigil',
  'Confrontation',
  'Aftermath',
]

const QUESTS = [
  {
    tone: 'info',
    label: 'Artefact chat',
    text: 'Ask Tan Kim Seng about the wage notice and record what he says.',
  },
  {
    tone: 'accent',
    label: 'Artefact collection',
    text: 'Find the posted notice and add it to your evidence folder.',
  },
  {
    tone: 'success',
    label: 'Information collection',
    text: 'Gather three workers’ accounts of the same evening.',
  },
]

export default function ConfigureChapter() {
  const navigate = useNavigate()
  const [active, setActive] = useState(0)
  const [duration, setDuration] = useState(30)

  return (
    <Layout>
      <StepHeader
        title="New game room · Hock Lee Bus Riot"
        subtitle="Step 1 of 3 — review the chapter and set how long your class will play."
        step="Step 1 / 3"
      />

      <div className="cols">
        <div className="col-main">
          {/* Character panel */}
          <div className="panel">
            <div className="char-tabs">
              {CHARACTERS.map((name, i) => (
                <button
                  key={name}
                  className={`char-tab ${active === i ? 'is-active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="char-row">
              <div className="char-thumb" />
              <div className="char-fields">
                <div className="field-row">
                  <div className="field">
                    <label className="field-label">Name</label>
                    <input className="input" defaultValue="Tan Kim Seng" />
                  </div>
                  <div className="field">
                    <label className="field-label">Role</label>
                    <input className="input" defaultValue="Bus company owner" />
                  </div>
                </div>
                <div className="field">
                  <label className="field-label">Character description</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    defaultValue="A cautious businessman caught between his workers and the colonial administration. Students can question him about wages and working hours."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scenes panel */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Scenes</span>
              <Badge tone="neutral">9 scenes</Badge>
              <span className="panel-meta">Set by the chapter</span>
            </div>
            <div className="scene-list">
              {SCENES.map((scene, i) => (
                <span key={scene} className="scene-chip">
                  <span className="scene-num">{i + 1}</span>
                  {scene}
                </span>
              ))}
            </div>
          </div>

          {/* Quests */}
          <div className="quests">
            <p className="field-label">Quests for this character</p>
            <div className="quest-grid">
              {QUESTS.map((quest) => (
                <div key={quest.label} className="quest-card">
                  <Badge tone={quest.tone}>{quest.label}</Badge>
                  <p className="t-body-sm muted">{quest.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-side">
          <div className="panel panel-sunken">
            <span className="panel-title">Chapter description</span>
            <p className="t-body-sm muted">
              In April 1955, workers at the Hock Lee Amalgamated Bus Company went on strike over
              pay and hours. Students meet three people caught up in the events and piece together
              what happened.
            </p>
          </div>

          <div className="panel panel-sunken">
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
            <p className="t-body-sm muted">
              Adjusts in 5 minute steps. Recommended 30 min for this chapter.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <Button variant="ghost" onClick={() => navigate('/')}>
          Back
        </Button>
        <Button onClick={() => navigate('/quiz-list')}>Next: quiz list</Button>
      </div>
    </Layout>
  )
}
