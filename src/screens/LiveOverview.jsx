import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { Button, Badge, Progress } from '../components/ui.jsx'
import './LiveOverview.css'

const STATS = [
  { value: '24', label: 'Students joined' },
  { value: '61', label: 'Quests completed' },
  { value: '188', label: 'Answers submitted' },
  { value: '12 min', label: 'Time remaining' },
]

const PROGRESS = [
  { name: 'Tan Kim Seng', value: 82, tone: 'success' },
  { name: 'Lim Chin Siong', value: 55, tone: 'accent' },
  { name: 'Bus conductor', value: 31, tone: 'info' },
]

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
const REACHED = 5

export default function LiveOverview() {
  const navigate = useNavigate()
  return (
    <Layout>
      <div className="page-header">
        <div className="page-header-title">
          <div className="live-title">
            <h1 className="t-h1">Hock Lee Bus Riot</h1>
            <Badge tone="live">Live</Badge>
          </div>
          <p className="t-body-sm muted">Class 5B · Morning · Room 331578 · Started 09:15</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/')}>
            Close game
          </Button>
        </div>
      </div>

      <div className="char-tabs">
        <button className="char-tab is-active">Game overview</button>
        <button className="char-tab" onClick={() => navigate('/quiz-results')}>
          Quiz results
        </button>
      </div>

      <div className="stat-row">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat-card">
            <p className="stat-value">{stat.value}</p>
            <p className="t-body-sm muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="cols">
        <div className="col-main">
          <div className="panel">
            <span className="panel-title">Progress by character</span>
            <div className="progress-rows">
              {PROGRESS.map((row) => (
                <div key={row.name} className="progress-row">
                  <span className="progress-name">{row.name}</span>
                  <Progress value={row.value} tone={row.tone} />
                  <span className="progress-pct muted">{row.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-side">
          <div className="panel room-card">
            <p className="overline subtle">Room code</p>
            <p className="t-h1 room-code">331578</p>
            <Button>Share with classroom</Button>
            <p className="t-body-sm muted">Students can still join while the room is live.</p>
          </div>
        </div>
      </div>

      <div className="panel">
        <span className="panel-title">Furthest scene reached</span>
        <div className="scene-list">
          {SCENES.map((scene, i) => (
            <span key={scene} className={`scene-chip ${i < REACHED ? 'is-done' : 'is-muted'}`}>
              <span className="scene-num">{i + 1}</span>
              {scene}
            </span>
          ))}
        </div>
      </div>
    </Layout>
  )
}
