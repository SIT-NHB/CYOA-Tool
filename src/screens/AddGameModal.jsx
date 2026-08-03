import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui.jsx'
import './AddGameModal.css'

const CHAPTERS = [
  { id: 'hock-lee', name: 'Hock Lee Bus Riot', meta: '3 characters · ~30 min' },
  { id: 'merger', name: 'Singapore Merger', meta: '3 characters · ~30 min' },
  { id: 'separation', name: 'Singapore Separation', meta: '3 characters · ~30 min' },
]

export default function AddGameModal() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('hock-lee')

  return (
    <div className="modal-scrim" onClick={() => navigate('/')}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2 className="t-h2">Creating a new game room</h2>
          <p className="t-body-sm muted">
            Start from a chapter that is already built, or create your own adventure from scratch.
          </p>
        </div>

        <div className="dialog-options">
          {CHAPTERS.map((chapter) => (
            <button
              key={chapter.id}
              className={`option ${selected === chapter.id ? 'is-selected' : ''}`}
              onClick={() => setSelected(chapter.id)}
            >
              <div className="option-thumb">
                {selected === chapter.id && <span className="option-check">✓</span>}
              </div>
              <div className="option-body">
                <p className="t-h3">{chapter.name}</p>
                <p className="t-body-sm muted">{chapter.meta}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="fork">
          <div className="fork-copy">
            <p className="t-h3">Build your own adventure</p>
            <p className="t-body-sm muted">Set your own topic, key events and learning objectives.</p>
          </div>
          <Button variant="secondary" onClick={() => navigate('/build')}>
            Start building
          </Button>
        </div>

        <div className="dialog-footer">
          <Button variant="ghost" onClick={() => navigate('/')}>
            Cancel
          </Button>
          <Button onClick={() => navigate('/configure')}>Use this chapter</Button>
        </div>
      </div>
    </div>
  )
}
