import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { SHOW, EPISODES } from '../podcast/episodes'

// Homepage teaser for the podcast. Reuses the Podcast page's pod-* styles so the two stay in step,
// and reads everything from src/podcast/episodes.js: the newest episode is EPISODES[0].
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function LatestEpisode() {
  const latest = EPISODES[0]
  if (!latest) return null

  return (
    <section className="pod-page" style={{ paddingTop: 'clamp(3.5rem, 7vw, 6rem)', position: 'relative', zIndex: 1 }}>
      <div className="pod-wrap">
        <div className="pod-sec-h">
          <h2>Latest episode of the pod</h2>
          <Link to="/podcast" style={{ color: 'inherit', fontSize: '.85rem', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '.25em' }}>
            All episodes
          </Link>
        </div>

        <motion.article
          className="pod-latest"
          style={{ marginBottom: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -5% 0px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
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
        </motion.article>

        <div className="pod-btns pod-btns--c">
          <a className="pod-btn pod-btn--ol" href={SHOW.spotify} {...ext}>Spotify</a>
          <a className="pod-btn pod-btn--ol" href={SHOW.apple} {...ext}>Apple Podcasts</a>
          <a className="pod-btn pod-btn--ol" href={SHOW.youtube} {...ext}>YouTube</a>
        </div>
      </div>
    </section>
  )
}
