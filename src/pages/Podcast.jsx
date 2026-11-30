import { useState } from 'react'
import Footer from '../components/Footer'

const SHOW = {
  spotify: 'https://open.spotify.com/show/09tDwQ4JnctsSYOvv08yKv',
  apple: 'https://podcasts.apple.com/us/podcast/embrace-conversation/id1599584716',
  youtube: 'https://www.youtube.com/@embracethecommunity',
}

// Newest first. The first entry fills the "latest episode" card. Episode links fall back to the
// show page until the platform lists the episode (Apple had not picked up Ep 1 on 30 Nov 2026).
const EPISODES = [
  {
    num: '01',
    title: 'The why behind Embrace',
    who: 'with Courtney King',
    blurb: "Courtney talks through where Embrace came from and what's coming next. From here it's a guest every episode... because everyone has something to teach you if you're willing to listen & learn.",
    short: "Where Embrace came from, what it will cover, and what's next for the podcast.",
    wide: '/podcast/ep01-wide.jpg',
    square: '/podcast/ep01-sq.jpg',
    alt: 'Courtney recording Episode 1',
    spotify: SHOW.spotify,
    apple: SHOW.apple,
    youtube: 'https://youtu.be/15AUgsRuYOU',
  },
]

// Platform marks from Simple Icons (CC0)
const ICONS = {
  spotify: 'M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z',
  apple: 'M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.224 1.272 1.912 2.619 2.264 4.392.12.59.12 2.2.007 2.864a8.506 8.506 0 01-3.24 5.296c-.608.46-2.096 1.261-2.336 1.261-.088 0-.096-.091-.056-.46.072-.592.144-.715.48-.856.536-.224 1.448-.874 2.008-1.435a7.644 7.644 0 002.008-3.536c.208-.824.184-2.656-.048-3.504-.728-2.696-2.928-4.792-5.624-5.352-.784-.16-2.208-.16-3 0-2.728.56-4.984 2.76-5.672 5.528-.184.752-.184 2.584 0 3.336.456 1.832 1.64 3.512 3.192 4.512.304.2.672.408.824.472.336.144.408.264.472.856.04.36.03.464-.056.464-.056 0-.464-.176-.896-.384l-.04-.03c-2.472-1.216-4.056-3.274-4.632-6.012-.144-.706-.168-2.392-.03-3.04.36-1.74 1.048-3.1 2.192-4.304 1.648-1.737 3.768-2.656 6.128-2.656zm.134 2.81c.409.004.803.04 1.106.106 2.784.62 4.76 3.408 4.376 6.174-.152 1.114-.536 2.03-1.216 2.88-.336.43-1.152 1.15-1.296 1.15-.023 0-.048-.272-.048-.603v-.605l.416-.496c1.568-1.878 1.456-4.502-.256-6.224-.664-.67-1.432-1.064-2.424-1.246-.64-.118-.776-.118-1.448-.008-1.02.167-1.81.562-2.512 1.256-1.72 1.704-1.832 4.342-.264 6.222l.413.496v.608c0 .336-.027.608-.06.608-.03 0-.264-.16-.512-.36l-.034-.011c-.832-.664-1.568-1.842-1.872-2.997-.184-.698-.184-2.024.008-2.72.504-1.878 1.888-3.335 3.808-4.019.41-.145 1.133-.22 1.814-.211zm-.13 2.99c.31 0 .62.06.844.178.488.253.888.745 1.04 1.259.464 1.578-1.208 2.96-2.72 2.254h-.015c-.712-.331-1.096-.956-1.104-1.77 0-.733.408-1.371 1.112-1.745.224-.117.534-.176.844-.176zm-.011 4.728c.988-.004 1.706.349 1.97.97.198.464.124 1.932-.218 4.302-.232 1.656-.36 2.074-.68 2.356-.44.39-1.064.498-1.656.288h-.003c-.716-.257-.87-.605-1.164-2.644-.341-2.37-.416-3.838-.218-4.302.262-.616.974-.966 1.97-.97z',
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
}

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function PlayOn({ ep }) {
  return (
    <div className="pod-plays">
      <b>Play on</b>
      <a className="pod-ico" href={ep.spotify} aria-label="Spotify" {...ext}><svg viewBox="0 0 24 24"><path d={ICONS.spotify} /></svg></a>
      <a className="pod-ico" href={ep.apple} aria-label="Apple Podcasts" {...ext}><svg viewBox="0 0 24 24"><path d={ICONS.apple} /></svg></a>
      <a className="pod-ico" href={ep.youtube} aria-label="YouTube" {...ext}><svg viewBox="0 0 24 24"><path d={ICONS.youtube} /></svg></a>
    </div>
  )
}

function Suggest() {
  const [value, setValue] = useState('')
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!value.trim()) return
    setStatus('loading')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'podcast', topic: value, _honey: '' }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="pod-suggest" onSubmit={handleSubmit}>
      <div>
        <span className="pod-suggest__lbl">Suggestion box</span>
        <h2>Got a topic or a guest we should have on?</h2>
      </div>
      {status === 'success' ? (
        <p className="pod-suggest__thanks">Love it. Thanks for the suggestion.</p>
      ) : (
        <div>
          <div className="pod-suggest__row">
            <input
              type="text"
              aria-label="Suggest a topic or guest"
              className="pod-suggest__input"
              placeholder="Tell us what you're thinking..."
              value={value}
              onChange={e => setValue(e.target.value)}
              disabled={status === 'loading'}
            />
            <button type="submit" className="pod-btn pod-btn--y" disabled={status === 'loading'}>
              {status === 'loading' ? '...' : 'Send'}
            </button>
          </div>
          {status === 'error' && <p className="pod-suggest__error">Something went wrong. Try again.</p>}
        </div>
      )}
    </form>
  )
}

export default function Podcast() {
  const latest = EPISODES[0]

  return (
    <>
      <main className="pod-page">
        <header className="pod-head">
          <h1 className="pod-title"><img src="/podcast/embrace-conversation.svg" alt="Embrace Conversation" /></h1>
          <div className="pod-btns pod-btns--c">
            <a className="pod-btn pod-btn--ol" href={SHOW.spotify} {...ext}>Spotify</a>
            <a className="pod-btn pod-btn--ol" href={SHOW.apple} {...ext}>Apple Podcasts</a>
            <a className="pod-btn pod-btn--ol" href={SHOW.youtube} {...ext}>YouTube</a>
          </div>
        </header>

        <div className="pod-wrap">
          <div className="pod-sec-h"><h2>Latest episode of the pod</h2></div>
          <article className="pod-latest">
            <a className="pod-latest__img" href={latest.youtube} aria-label={`Watch Episode ${Number(latest.num)}`} {...ext}>
              <img src={latest.wide} alt={latest.alt} />
              <span className="pod-play" />
            </a>
            <div className="pod-latest__in">
              <h3>{latest.title}</h3>
              <div className="pod-latest__who">Episode {Number(latest.num)}, {latest.who}</div>
              <p>{latest.blurb}</p>
              <div className="pod-btns">
                <a className="pod-btn pod-btn--b" href={latest.spotify} {...ext}>Listen now</a>
                <a className="pod-btn pod-btn--ol pod-btn--dk" href={latest.youtube} {...ext}>Watch</a>
              </div>
            </div>
          </article>

          <div className="pod-sec-h"><h2>All episodes</h2><span>New episodes weekly</span></div>
          <ul className="pod-list">
            {EPISODES.map(ep => (
              <li className="pod-row" key={ep.num}>
                <span className="pod-row__num">{ep.num}</span>
                <img src={ep.square} alt="" />
                <div>
                  <h4>{ep.title}</h4>
                  <div className="pod-row__who">{ep.who}</div>
                  <p>{ep.short}</p>
                </div>
                <PlayOn ep={ep} />
              </li>
            ))}
          </ul>

          <Suggest />
        </div>
      </main>
      <Footer />
    </>
  )
}
