import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { Button, Badge } from '../components/ui.jsx'
import './Published.css'

export default function Published() {
  const navigate = useNavigate()
  return (
    <Layout>
      <div className="publish-wrap">
        <div className="publish-card">
          <Badge tone="success">Published</Badge>
          <h2 className="t-h2">Your game room is live</h2>

          <div className="code-box">
            <p className="overline subtle">Room code</p>
            <p className="t-display">331578</p>
          </div>

          <p className="t-body-sm muted publish-hint">
            Share this code with your class. Students enter it to join and play with your
            customisations.
          </p>

          <div className="publish-actions">
            <Button variant="secondary">Copy code</Button>
            <Button>Share with classroom</Button>
          </div>

          <button className="publish-back" onClick={() => navigate('/')}>
            Back to all game rooms
          </button>
        </div>
      </div>
    </Layout>
  )
}
