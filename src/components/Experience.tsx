'use client'
import { useEffect, useRef } from 'react'

const items = [
  'Designed and built full-stack apps using React, Next.js, Node.js, Express.js, Laravel, and Python.',
  'Developed scalable RESTful APIs with secure JWT and session-based authentication systems.',
  'Integrated Stripe and SSLCommerz payment gateways for e-commerce and SaaS projects.',
  'Built responsive mobile-first UIs with Tailwind CSS, achieving high Lighthouse scores.',
  'Delivered SEO-optimized WordPress themes and plugins across multiple industries.',
  'Managed full deployment lifecycle including server config, CI/CD setup, and post-launch support.',
]

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.rv')
    if (!els) return
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target) } }), { threshold: .1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="experience" style={{ background: 'var(--bg)' }}>
      <div className="s-inner" ref={ref}>
        <div className="eyebrow">{'// work history'}</div>
        <h2 className="s-title">Experience</h2>
        <p className="s-sub">My professional journey building real-world web solutions.</p>
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom,var(--accent),var(--accent2),transparent)' }} />
          <div className="rv" style={{ position: 'relative', padding: '1.35rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)' }}>
            <div style={{ position: 'absolute', left: '-2.55rem', top: '1.5rem', width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 0 3px rgba(56,189,248,.2)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '.4rem', marginBottom: '.8rem' }}>
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>Full Stack Web Developer</div>
                <div style={{ color: 'var(--accent)', fontSize: '.86rem', marginTop: 2 }}>Freelance / Remote</div>
              </div>
              <div style={{ fontFamily: "'Fira Code',monospace", fontSize: '.74rem', color: 'var(--muted)', background: 'rgba(56,189,248,.06)', border: '1px solid var(--border)', padding: '.2rem .6rem', borderRadius: 4 }}>2019 — Present</div>
            </div>
            <ul style={{ listStyle: 'none' }}>
              {items.map((item, i) => (
                <li key={i} style={{ padding: '.32rem 0', color: '#94a3b8', fontSize: '.89rem', display: 'flex', gap: '.55rem' }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0 }}>▸</span>{item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
