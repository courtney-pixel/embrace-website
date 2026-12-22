import { Link, Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import ColumnsSuggestionBox from '../components/ColumnsSuggestionBox'
import { WEEKS, TONES, photoSrc } from '../columns/positiveNews'

// Positive News: /columns/positive-news shows the newest week in WEEKS. Older weeks are not shown,
// and /columns/positive-news/<week> redirects here. Content lives in src/columns/positiveNews.js.
export default function PositiveNews() {
  const { week } = useParams()
  const shown = WEEKS[0]

  if (week) return <Navigate to="/columns/positive-news" replace />

  return (
    <>
      <main className="pn-page">
        <header className="col-hero">
          <div className="col-hero__l">
            <Link className="col-back" to="/columns">&larr; All columns</Link>
            <div>
              <h1>Positive news <span className="col-hl">this week</span></h1>
              <p className="col-dek">Scroll for the good stuff</p>
              <p className="col-date">{shown.posted}</p>
            </div>
            <span />
          </div>
          <div className="col-hero__r"><img src={photoSrc(shown.cover.photo)} alt="" style={{ objectPosition: shown.cover.pos }} /></div>
        </header>

        <div className="pn-grid">
          {shown.stories.map(s => {
            const t = TONES[s.tone] || TONES.white
            return (
              <article key={s.url} className="pn-card" style={{ '--pn-bg': t.bg, '--pn-head': t.head }}>
                <div className="pn-card__pic">
                  <img src={photoSrc(s.photo)} alt="" loading="lazy" decoding="async" style={{ objectPosition: s.pos }} />
                  <span className="pn-card__cred">Photo: {s.credit}</span>
                </div>
                <div className="pn-card__in">
                  <p className="pn-lead">{s.lead}</p>
                  <h2 className="pn-coop pn-head">{s.head}</h2>
                  {s.body && <p className="pn-body">{s.body}</p>}
                  <a className="pn-src" href={s.url} target="_blank" rel="noopener noreferrer">{s.outlet}, {s.date}</a>
                </div>
              </article>
            )
          })}
        </div>

        <ColumnsSuggestionBox />
      </main>
      <Footer />
    </>
  )
}
