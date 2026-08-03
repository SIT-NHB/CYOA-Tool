import { useNavigate } from 'react-router-dom'
import Layout, { PageHeader } from '../components/Layout.jsx'
import { Button, Badge } from '../components/ui.jsx'
import AddGameModal from './AddGameModal.jsx'
import './Landing.css'

const GROUPS = [
  {
    title: 'Hock Lee Bus Riot',
    badge: '2 rooms',
    cards: [
      {
        status: 'live',
        name: 'Class 5B · Morning',
        code: '331578',
        meta: 'Created 12 May 2026',
        to: '/live',
      },
      {
        status: 'live',
        name: 'Class 5C · Afternoon',
        code: '331612',
        meta: 'Created 14 May 2026',
        to: '/live',
      },
    ],
  },
  {
    title: 'Singapore Merger and Separation',
    badge: '1 draft',
    cards: [
      {
        status: 'draft',
        name: 'Class 5B · Term 3',
        code: '— — — — — —',
        meta: 'Edited 19 May 2026',
        to: '/configure',
      },
    ],
  },
]

function GameCard({ card }) {
  const navigate = useNavigate()
  const isDraft = card.status === 'draft'
  return (
    <button className="game-card" onClick={() => navigate(card.to)}>
      <div className={`game-card-thumb ${isDraft ? 'is-draft' : ''}`}>
        {isDraft ? <Badge tone="draft">Draft</Badge> : <Badge tone="live">Live</Badge>}
      </div>
      <div className="game-card-body">
        <p className="t-h3">{card.name}</p>
        <div style={{ height: 6 }} />
        <p className="overline subtle">Game room code</p>
        <p className={`t-numeric ${isDraft ? 'subtle' : ''}`}>{card.code}</p>
        <p className="t-body-sm muted" style={{ marginTop: 2 }}>
          {card.meta}
        </p>
      </div>
    </button>
  )
}

export default function Landing({ showAddModal = false }) {
  const navigate = useNavigate()
  return (
    <Layout>
      {showAddModal && <AddGameModal />}
      <PageHeader
        title="Educator Creation Tool"
        subtitle="3 game rooms · 2 live, 1 draft"
        actions={<Button onClick={() => navigate('/add-game')}>+&nbsp;&nbsp;Add Game</Button>}
      />
      <div className="divider" />

      {GROUPS.map((group) => (
        <section key={group.title} className="group">
          <div className="group-header">
            <h2 className="t-h2">{group.title}</h2>
            <Badge tone="neutral">{group.badge}</Badge>
          </div>
          <div className="card-grid">
            {group.cards.map((card) => (
              <GameCard key={card.name} card={card} />
            ))}
          </div>
        </section>
      ))}
    </Layout>
  )
}
