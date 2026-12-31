import { useRef, useState } from 'react'
import { PHOTO, EMAIL, LINKS, ventures, roles, toolkit, cardPhotos } from './content.js'
import Art from './Art.jsx'

const cards = [
  { title: 'Kora', sum: 'An early-stage startup working to turn existing CCTV into context-aware safety intelligence, starting with boarding schools. It is at the prototype stage.', art: 'lens', line: 'AI-powered safety intelligence', status: 'Prototype development', to: 'kora' },
  { title: 'OMNI', sum: 'A concept for a voice-first wearable safety device that works without a phone, senses its surroundings and acts autonomously.', art: 'orbit', line: 'Voice-first safety wearable', status: 'Concept exploration', to: 'omni' },
  { title: 'ML experiments', sum: 'Hands-on experiments for learning how machine learning models work. Specific projects will be added soon.', art: 'net', line: 'Learning by building models', status: 'Details coming soon', to: 'ml' },
  { title: 'Data science', sum: 'Projects that explore data as part of my Data Science studies and interests. Specific projects will be added soon.', art: 'waves', line: 'Projects that explore data', status: 'Details coming soon', to: 'data' },
  { title: 'Web experiments', sum: 'Web development experiments, trying out ideas in the browser. Specific projects will be added soon.', art: 'layers', line: 'Ideas tried in the browser', status: 'Details coming soon', to: 'web' },
  { title: 'Hackathons', sum: 'Collaborative building with others at hackathons. Specific projects will be added soon.', art: 'converge', line: 'Collaborative building', status: 'Details coming soon', to: 'hack' },
]
const n = cards.length
const nav = ['About', 'Building', 'Leadership', 'Toolkit', 'Contact']
const Chips = ({ list }) => <ul className="chips">{list.map(x => <li key={x}>{x}</li>)}</ul>

function Gallery() {
  const [i, setI] = useState(0)
  const [drag, setDrag] = useState(0)
  const [pick, setPick] = useState(null)
  const start = useRef(null), moved = useRef(false), dialog = useRef()
  const go = d => setI(x => (x + d + n * 9) % n)
  const step = () => Math.max(112, Math.min(innerWidth * 0.17, 240))
  const end = () => {
    if (start.current === null) return
    start.current = null
    const k = Math.round(-drag) || (Math.abs(drag) > 0.2 ? -Math.sign(drag) : 0)
    go(k); setDrag(0)
  }
  const show = k => { setI(k); setPick(cards[k]); dialog.current.showModal() }
  return (
    <div onKeyDown={e => { if (dialog.current.open) return; if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
      <div className={drag ? 'stagebox dragging' : 'stagebox'}
        onPointerDown={e => { if (e.button) return; start.current = e.clientX; moved.current = false }}
        onPointerMove={e => {
          if (start.current === null) return
          const d = e.clientX - start.current
          if (!moved.current && Math.abs(d) < 6) return
          if (!moved.current) { moved.current = true; e.currentTarget.setPointerCapture(e.pointerId) }
          setDrag(Math.max(-2.4, Math.min(2.4, d / step())))
        }}
        onPointerUp={end} onPointerCancel={end} onPointerLeave={() => { if (!moved.current) start.current = null }}>
        {cards.map((c, k) => {
          let o = k - i
          if (o > n / 2) o -= n
          if (o < -n / 2) o += n
          const x = o + drag, a = Math.abs(x)
          return (
            <button key={c.title} className={o ? 'card' : 'card active'} tabIndex={a > 2.5 ? -1 : 0}
              onClick={e => { if (!moved.current || e.detail === 0) show(k) }}
              style={{ '--o': x, '--a': a, zIndex: 100 - Math.round(a * 10), opacity: a > 2.6 ? 0 : 1, pointerEvents: a > 2.6 ? 'none' : 'auto' }}>
              {cardPhotos[c.art] ? <img className="art photo" src={cardPhotos[c.art]} alt="" draggable="false" /> : <Art name={c.art} />}
              <span className="label"><small className="stage">{c.status}</small><b>{c.title}</b><small>{c.line}</small></span>
            </button>
          )
        })}
      </div>
      <div className="glass pill">
        <button onClick={() => go(-1)} aria-label="Previous">‹</button>
        <span aria-live="polite">{cards[i].title}</span>
        <button onClick={() => go(1)} aria-label="Next">›</button>
      </div>
      <dialog ref={dialog} aria-labelledby="sum-title" onClick={e => e.target === dialog.current && dialog.current.close()}>
        {pick && <div>
          <p className="stage">{pick.status}</p>
          <h3 id="sum-title">{pick.title}</h3>
          <p>{pick.sum}</p>
          <a className="btn" href={`#${pick.to}`} onClick={() => dialog.current.close()}>Read the details</a>
          <button className="close" onClick={() => dialog.current.close()}>Close</button>
        </div>}
      </dialog>
    </div>
  )
}

export default function App() {
  return (
    <>
      <nav className="glass top" aria-label="Sections">
        <a className="brand" href="#top">Amillia Rehan</a>
        {nav.map(x => <a key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}
      </nav>
      <main>
        <header id="top" className="hero">
          <p className="giant" aria-hidden="true">PORTFOLIO</p>
          <div className="who">
            <p className="role-line">AI/ML and data science</p>
            <p>Technology leadership, entrepreneurship and innovation. Based in Kenya, East Africa.</p>
          </div>
          <figure className="me"><img src={PHOTO} alt="Portrait of Amillia Rehan" /></figure>
          <div className="say">
            <h1>Amillia Rehan</h1>
            <p>Building with intelligence and intention.</p>
            <a className="btn" href="#work">See my work</a>
          </div>
        </header>

        <div id="work" className="work">
          <h2>What I’m building</h2>
          <Gallery />
        </div>

        <section id="about">
          <h2>About me</h2>
          <p>I’m a Data Science student at KCA University, AI/ML enthusiast and emerging entrepreneur passionate about building intelligent technology that solves meaningful problems.</p>
          <p>I believe technology should move beyond theory and become something practical, accessible and impactful. I’m particularly interested in how it can help shape Africa’s future.</p>
          <p>Beyond the classroom I take part in leadership, community work, hackathons and collaborative building.</p>
          <Chips list={['Artificial intelligence', 'Machine learning', 'Computer vision', 'Software development', 'Startups', 'Social impact']} />
        </section>

        <section id="building">
          <h2>Things I’m building</h2>
          <div className="grid">{ventures.map(v => (
            <article key={v.name} id={v.name.toLowerCase()} className="panel">
              <p className="stage">{v.stage}</p><h3>{v.name}</h3><p>{v.text}</p>
              {v.points && <Chips list={v.points} />}{v.note && <p>{v.note}</p>}
            </article>
          ))}</div>
          <div className="grid more">{cards.slice(2).map(c => (
            <article key={c.to} id={c.to} className="panel"><p className="stage">{c.status}</p><h3>{c.title}</h3><p>{c.sum}</p></article>
          ))}</div>
        </section>

        <section id="leadership">
          <h2>Leadership and community</h2>
          <div className="grid">{roles.map(r => (
            <article key={r.role} className="panel"><h3>{r.role}</h3><p className="stage">{r.org}</p><p>{r.text}</p></article>
          ))}</div>
        </section>

        <section id="toolkit">
          <h2>Toolkit</h2>
          <div className="grid">{Object.entries(toolkit).map(([k, l]) => <div key={k} className="panel"><h3>{k}</h3><Chips list={l} /></div>)}</div>
        </section>

        <blockquote>
          <p>I believe the future belongs to people who are willing to learn, experiment and build.</p>
          <p>My ambition is to contribute to an Africa where innovation is not just discussed, but developed, tested and transformed into solutions that matter.</p>
        </blockquote>

        <section id="contact">
          <h2>Let’s build together</h2>
          <p>I welcome startup collaborations, AI/ML and data science opportunities, research, speaking, community engagements and technology partnerships.</p>
          <form className="contact-form" action={`https://formsubmit.co/${EMAIL}`} method="POST">
            <input type="hidden" name="_subject" value="New message from your portfolio" />
            <input type="hidden" name="_template" value="table" />
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
            <label htmlFor="contact-email">Your email</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows="6" placeholder="Tell me what you have in mind..." required />
            <button className="btn" type="submit">Send message</button>
            <p className="form-note">Your message will be sent to my email. The first submission may ask me to verify the form by email.</p>
          </form>
          <p className="contact-email">Or email me directly: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <ul className="chips">{Object.entries(LINKS).map(([k, u]) => <li key={k}>{u ? <a href={u} target="_blank" rel="noreferrer">{k}</a> : `${k} (link coming soon)`}</li>)}</ul>
        </section>
      </main>
    </>
  )
}
