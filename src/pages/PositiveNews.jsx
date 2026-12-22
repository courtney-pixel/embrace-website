import { Link, Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import ColumnsSuggestionBox from '../components/ColumnsSuggestionBox'
import { WEEKS, TONES, photoSrc, slugOf } from '../columns/positiveNews'

// Positive News: /columns/positive-news always shows the newest week in WEEKS,
// /columns/positive-news/<week> shows an older one. Content lives in src/columns/positiveNews.js.
export default function PositiveNews() {
  const { week } = useParams()
  const current = WEEKS[0]
  const shown = week ? WEEKS.find(w => slugOf(w) === week) : current

  if (!shown) return <Navigate to="/columns/positive-news" replace />
  if (shown === current && week) return <Navigate to="/columns/positive-news" replace />

  const isCurrent = shown === current
  const past = WEEKS.filter(w => w !== shown && w !== current).slice(0, 6)

  return (
    <>
      <main className="pn-page">
        <header className="pn-hero">
          <img className="pn-hero__ph" src={photoSrc(shown.cover.photo)} alt="" style={{ objectPosition: shown.cover.heroPos || '50% 45%' }} />
          <div className="pn-hero__in">
            <h1 className="pn-coop">{isCurrent ? 'positive news this week' : 'positive news'}</h1>
            <p className="pn-hero__sub">{isCurrent ? 'scroll for the good stuff' : `posted ${shown.posted}`}</p>
          </div>
        </header>

        <div className="pn-meta">
          <Link className="col-back" to={isCurrent ? '/columns' : '/columns/positive-news'}>
            &larr; {isCurrent ? 'All columns' : "This week's good news"}
          </Link>
          {isCurrent && <span className="pn-meta__date">{shown.posted}</span>}
        </div>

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

        {past.length > 0 && (
          <>
            <h2 className="col-next-h">Past weeks</h2>
            <div className="pn-past">
              {past.map(w => (
                <Link key={w.week} to={`/columns/positive-news/${slugOf(w)}`} className="col-card pn-past__card">
                  <img src={photoSrc(w.cover.photo)} alt="" loading="lazy" style={{ objectPosition: w.cover.pos }} />
                  <div className="col-card__in">
                    <h3>{w.posted}</h3>
                    <p>{w.stories.length} stories</p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        <ColumnsSuggestionBox />
      </main>
      <Footer />
    </>
  )
}
