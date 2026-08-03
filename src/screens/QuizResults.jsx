import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { Button } from '../components/ui.jsx'
import './QuizResults.css'

const QUIZ_TABS = ['Quiz 1', 'Quiz 2', 'Quiz 3', 'Quiz 4', 'Quiz 5 · open', 'Quiz 6 · critical']

const ANSWERS = [
  { label: '1953', students: 3, pct: 13, correct: false },
  { label: '1955', students: 17, pct: 71, correct: true },
  { label: '1959', students: 2, pct: 8, correct: false },
  { label: '1963', students: 2, pct: 8, correct: false },
]

const ROWS = [
  ['S-1042', '1955', true],
  ['S-1043', '1955', true],
  ['S-1044', '1953', false],
  ['S-1045', '1955', true],
  ['S-1046', '1959', false],
  ['S-1047', '1955', true],
  ['S-1048', '1955', true],
  ['S-1049', '1963', false],
  ['S-1050', '1955', true],
  ['S-1051', '1955', true],
  ['S-1052', '1955', true],
]

export default function QuizResults() {
  const navigate = useNavigate()
  const [activeQuiz, setActiveQuiz] = useState(0)

  return (
    <Layout>
      <div className="page-header">
        <div className="page-header-title">
          <h1 className="t-h1">Quiz results · Room 331578</h1>
          <p className="t-body-sm muted">Hock Lee Bus Riot · Class 5B · 24 of 24 students answered</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary">Save as Excel</Button>
        </div>
      </div>

      <div className="char-tabs">
        <button className="char-tab" onClick={() => navigate('/live')}>
          Game overview
        </button>
        <button className="char-tab is-active">Quiz results</button>
      </div>

      <div className="quiz-pills">
        {QUIZ_TABS.map((tab, i) => (
          <button
            key={tab}
            className={`quiz-pill ${activeQuiz === i ? 'is-active' : ''}`}
            onClick={() => setActiveQuiz(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="results-cols">
        <div className="results-left">
          <div className="panel">
            <span className="qr-type">Fact based · multiple choice</span>
            <p className="t-body">In which year did the Hock Lee bus workers go on strike?</p>
            <div className="dist">
              {ANSWERS.map((a) => (
                <div key={a.label} className="dist-item">
                  <div className="dist-top">
                    <span className={`dist-label ${a.correct ? 'is-correct' : ''}`}>{a.label}</span>
                    <span className="t-body-sm muted">
                      {a.students} students · {a.pct}%
                    </span>
                  </div>
                  <div className="dist-bar">
                    <div
                      className={`dist-fill ${a.correct ? 'is-correct' : ''}`}
                      style={{ width: `${a.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="popular">
            <p className="overline" style={{ color: 'var(--color-success)' }}>
              Most popular answer
            </p>
            <p className="t-body">1955 — chosen by 17 of 24 students</p>
          </div>
        </div>

        <div className="results-right">
          <div className="results-table">
            <div className="rt-head">
              <span>Student ID</span>
              <span>Answer</span>
              <span className="rt-right">Result</span>
            </div>
            {ROWS.map(([id, answer, correct], i) => (
              <div key={id} className={`rt-row ${i % 2 ? 'is-alt' : ''}`}>
                <span className="muted">{id}</span>
                <span>{answer}</span>
                <span className="rt-right">
                  <span className={`badge ${correct ? 'badge-success' : 'badge-error'}`}>
                    {correct ? 'Correct' : 'Missed'}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
