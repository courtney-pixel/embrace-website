import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import { IN_THE_WORKS } from '../events/inTheWorks'

// Topics visitors can vote for. Each vote posts to /api/submit as an "events" submission.
const VOTE_TOPICS = ['Investing', 'Cost of living', 'Relationships']

async function post(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, _honey: '' }),
  })
  if (!res.ok) throw new Error()
}

function InterestForm({ event }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [instagram, setInstagram] = useState('')
  const [times, setTimes] = useState([])
  const [status, setStatus] = useState('idle')

  function toggleTime(t) {
    setTimes(list => (list.includes(t) ? list.filter(x => x !== t) : [...list, t]))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setStatus('loading')
    try {
      await post('/api/submit', {
        type: 'events',
        kind: 'interest',
        event: event.id,
        eventName: event.name,
        name: name.trim(),
        email: email.trim(),
        instagram: instagram.trim().replace(/^@+/, ''),
        times: event.times.filter(t => times.includes(t)).join(', '),
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return <p className="ev-eoi__thanks">You're on the list for this one. We'll email you when it has a date.</p>
  }

  const busy = status === 'loading'

  return (
    <form className="ev-eoi__form" onSubmit={handleSubmit}>
      <div className="ev-eoi__fields">
        <input
          type="text"
          aria-label="Your name"
          placeholder="Your name"
          autoComplete="name"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={busy}
        />
        <input
          type="email"
          aria-label="Your email"
          placeholder="Your email"
          autoComplete="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={busy}
        />
        <input
          type="text"
          aria-label="Instagram handle, optional"
          placeholder="@instagram (optional)"
          value={instagram}
          onChange={e => setInstagram(e.target.value)}
          disabled={busy}
        />
      </div>
      {event.times.length > 0 && <div className="ev-eoi__times" role="group" aria-label="When suits you, optional">
        <span className="ev-eoi__q">When suits you? <em>Optional</em></span>
        {event.times.map(t => {
          const on = times.includes(t)
          return (
            <button key={t} type="button" className={`ev-eoi__time${on ? ' on' : ''}`} aria-pressed={on} onClick={() => toggleTime(t)} disabled={busy}>
              {t}
            </button>
          )
        })}
      </div>}
      <div className="ev-eoi__send">
        <button type="submit" className="ev-btn" disabled={busy}>
          {busy ? '...' : 'Count me in'}
        </button>
        <p className="ev-eoi__note">We'll only email you about this event.</p>
      </div>
      {status === 'error' && <p className="ev-eoi__error">Something went wrong. Try again.</p>}
    </form>
  )
}

function InTheWorksRow({ event }) {
  const { hash } = useLocation()
  const fromLink = hash === `#${event.id}`
  const [open, setOpen] = useState(fromLink)
  const panelId = `eoi-${event.id}`

  // The homepage events section links to /events#<id>: open that event's form and bring it into view.
  useEffect(() => {
    if (!fromLink) return
    setOpen(true)
    // Deferred so it lands after the app's scroll-to-top on route change.
    const t = setTimeout(() => document.getElementById(event.id)?.scrollIntoView({ block: 'center' }), 120)
    return () => clearTimeout(t)
  }, [fromLink, event.id])

  return (
    <div id={event.id} className={`ev-row${open ? ' is-open' : ''}`}>
      <div className="ev-row__top">
        <div className="ev-date">
          <span>Date</span>
          <b>TBC</b>
        </div>
        <div className="ev-main">
          <h3>{event.title}</h3>
          <p>{event.line}</p>
          {event.meta && <span className="ev-when">{event.meta}</span>}
        </div>
        <div className="ev-side">
          <button
            type="button"
            className={`ev-btn${open ? ' ev-btn--line' : ''}`}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen(o => !o)}
          >
            {open ? 'Close' : "I'm interested"}
          </button>
        </div>
      </div>
      {open && (
        <div className="ev-eoi" id={panelId}>
          <InterestForm event={event} />
        </div>
      )}
    </div>
  )
}

function InTheWorks() {
  return (
    <>
      <h2 className="ev-works-h">
        In the works
        <svg className="ev-works-h__line" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 11 C 60 4, 120 13, 180 7 S 270 5, 296 9" />
        </svg>
      </h2>
      <div className="ev-list">
        {IN_THE_WORKS.map(e => <InTheWorksRow key={e.id} event={e} />)}
      </div>
    </>
  )
}

function TopicVote() {
  const [voted, setVoted] = useState([])
  const [voteError, setVoteError] = useState(false)
  const [value, setValue] = useState('')
  const [status, setStatus] = useState('idle')

  async function vote(topic) {
    if (voted.includes(topic)) return
    setVoted(v => [...v, topic])
    setVoteError(false)
    try {
      await post('/api/submit', { type: 'events', idea: topic, location: 'unspecified', kind: 'vote' })
    } catch {
      setVoted(v => v.filter(t => t !== topic))
      setVoteError(true)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!value.trim()) return
    setStatus('loading')
    try {
      await post('/api/submit', { type: 'events', idea: value, location: 'unspecified', kind: 'suggestion' })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="ev-suggest">
      <div className="ev-suggest__box">
        <div>
          <span className="ev-suggest__lbl">Suggestion box</span>
          <h2>What event topics would you love to see?</h2>
        </div>
        <div className="ev-vlist">
          {VOTE_TOPICS.map(t => {
            const on = voted.includes(t)
            return (
              <button key={t} type="button" className={`ev-vopt${on ? ' on' : ''}`} onClick={() => vote(t)} aria-pressed={on}>
                {t}<span>{on ? 'Voted' : 'Vote'}</span>
              </button>
            )
          })}
          {voteError && <p className="ev-suggest__error">That vote didn't go through. Try again.</p>}
          {status === 'success' ? (
            <p className="ev-suggest__thanks">Got it. Thanks for sharing.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="ev-vown">
                <input
                  type="text"
                  aria-label="Suggest another event topic"
                  className="ev-suggest__input"
                  placeholder="Something else..."
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  disabled={status === 'loading'}
                />
                <button type="submit" className="ev-suggest__btn" disabled={status === 'loading'}>
                  {status === 'loading' ? '...' : 'Send'}
                </button>
              </div>
              {status === 'error' && <p className="ev-suggest__error">Something went wrong. Try again.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default function Events() {
  return (
    <>
      <main className="ev-feed">
        <header className="ev-head">
          <h1 className="ev-title">
            <img src="/events/embrace-events-blue.svg" alt="Events" />
            <span className="ev-title__scr" aria-hidden="true">be better together</span>
          </h1>
        </header>

        <div className="ev-wrap">
          <InTheWorks />
        </div>

        <TopicVote />
      </main>
      <Footer />
    </>
  )
}
