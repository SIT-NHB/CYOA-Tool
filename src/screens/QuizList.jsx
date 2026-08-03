import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout, { StepHeader } from '../components/Layout.jsx'
import { Button, Badge, Progress } from '../components/ui.jsx'
import './QuizList.css'

const CHARACTERS = ['Tan Kim Seng', 'Lim Chin Siong', 'Bus conductor']

const QUESTIONS = [
  {
    n: 1,
    type: 'Fact based',
    tone: 'info',
    q: 'In which year did the Hock Lee bus workers go on strike?',
    options: ['1953', '1955', '1959', '1963'],
    correct: '1955',
  },
  {
    n: 2,
    type: 'Fact based',
    tone: 'info',
    q: 'What was the main issue the workers were protesting about?',
    options: ['School fees', 'Pay and working hours', 'Bus routes', 'Fuel prices'],
    correct: 'Pay and working hours',
  },
  {
    n: 3,
    type: 'Contextual',
    tone: 'accent',
    q: 'Tan Kim Seng said he could not afford higher wages. Using what you found in the depot, explain whether you believe him.',
    open: true,
  },
  {
    n: 4,
    type: 'Critical thinking',
    tone: 'success',
    q: 'The strike ended in violence. Was there a point where it could have gone differently? Say when, and why.',
    open: true,
  },
]

export default function QuizList() {
  const navigate = useNavigate()
  const [active, setActive] = useState(0)

  return (
    <Layout>
      <StepHeader
        title="Quiz list · Hock Lee Bus Riot"
        subtitle="Step 2 of 3 — these came with the chapter. Edit any of them before you publish."
        step="Step 2 / 3"
      />

      <div className="panel">
        <div className="panel-header qs-header">
          <span className="panel-title">Question set</span>
          <Badge tone="success">12 of 12 ready</Badge>
          <span className="qs-per muted">4 questions per character</span>
          <Badge tone="info">6 multiple choice</Badge>
          <Badge tone="accent">3 contextual</Badge>
          <Badge tone="success">3 critical thinking</Badge>
        </div>
        <Progress value={100} tone="success" />
      </div>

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

      <div className="q-list">
        {QUESTIONS.map((question) => (
          <div key={question.n} className="q-card">
            <div className="q-num">{question.n}</div>
            <div className="q-body">
              <Badge tone={question.tone}>{question.type}</Badge>
              <p className="t-body">{question.q}</p>
              {question.open ? (
                <p className="t-body-sm subtle">Open response · students answer in their own words</p>
              ) : (
                <div className="q-options">
                  {question.options.map((opt) => (
                    <span
                      key={opt}
                      className={`option-chip ${opt === question.correct ? 'is-correct' : ''}`}
                    >
                      {opt === question.correct && <span className="chk">✓</span>}
                      {opt}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button className="q-edit">Edit</button>
          </div>
        ))}
      </div>

      <div className="footer-bar">
        <Button variant="ghost" onClick={() => navigate('/configure')}>
          Back
        </Button>
        <Button onClick={() => navigate('/published')}>Publish game room</Button>
      </div>
    </Layout>
  )
}
