import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { IN_THE_WORKS } from '../events/inTheWorks'

// Homepage events section. Reads the same list as the Events page (src/events/inTheWorks.js),
// and each card links to /events#<id>, which opens that event's interest form.
// Cards are cut like ticket stubs: a notch either side of the tear line, coloured per event from `color`.
export default function EventsInTheWorks() {
  if (!IN_THE_WORKS.length) return null

  return (
    <section className="ev-home">
      <div className="ev-home__wrap">
        <div className="ev-home__h">
          <h2>Events in the works</h2>
          <Link to="/events">All events</Link>
        </div>

        <div className="ev-home__grid">
          {IN_THE_WORKS.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -5% 0px' }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: 'easeOut' }}
            >
              <Link to={`/events#${event.id}`} className="ev-home__card" style={{ '--tk': event.color }}>
                <div className="ev-home__main">
                  <span className="ev-home__dot" />
                  <h3>{event.title}</h3>
                </div>
                <div className="ev-home__stub">
                  <span className="ev-home__no">No. {String(i + 1).padStart(3, '0')}</span>
                  <span className="ev-btn ev-home__btn">I'm interested</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
