'use client'
import { useEffect, useRef } from 'react'

const projects = [
  {
    icon: '🚀', name: 'Portfolio & Landing Page',
    desc: 'Modern landing page with responsive design, smooth animations, and production-ready deployment on Vercel.',
    stack: ['Next.js','Tailwind CSS','Vercel'],
    link: 'https://ius-landing-page-dusky.vercel.app/', type: 'live',
  },
  {
    icon: '🛒', name: 'Laravel E-Commerce App',
    desc: 'Full-featured app with authentication, payment integration, and admin panel using MVC architecture and MySQL.',
    stack: ['Laravel','PHP','MySQL','SSLCommerz'],
    link: 'https://github.com/rowshanara01', type: 'github',
  },
  {
    icon: '⚡', name: 'REST API with JWT Auth',
    desc: 'Scalable Node.js + Express backend with JWT authentication, role management, and clean RESTful architecture.',
    stack: ['Node.js','Express.js','MongoDB','JWT'],
    link: 'https://github.com/rowshanara01', type: 'github',
  },
]

const LiveIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)
const GhIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.rv')
    if (!els) return
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target) } }), { threshold: .1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="projects" style={{ background: 'var(--bg2)' }}>
      <div className="s-inner" ref={ref}>
        <div className="eyebrow">{'// featured work'}</div>
        <h2 className="s-title">Projects</h2>
        <p className="s-sub">Things I&apos;ve built that I&apos;m proud of.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: '1.2rem' }}>
          {projects.map(p => (
            <div key={p.name} className="prc rv" style={{
              background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)',
              padding: '1.55rem', transition: 'all .25s', display: 'flex', flexDirection: 'column', gap: '.85rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.65rem' }}>{p.icon}</span>
                <a href={p.link} target="_blank" rel="noreferrer" style={{
                  width: 29, height: 29, borderRadius: 6, border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--muted)', textDecoration: 'none', transition: 'all .2s',
                }}>
                  {p.type === 'live' ? <LiveIcon /> : <GhIcon />}
                </a>
              </div>
              <div style={{ fontSize: '1.08rem', fontWeight: 600 }}>{p.name}</div>
              <div style={{ fontSize: '.87rem', color: '#94a3b8', lineHeight: 1.7 }}>{p.desc}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.38rem', marginTop: 'auto' }}>
                {p.stack.map(t => (
                  <span key={t} style={{ fontSize: '.68rem', padding: '.17rem .48rem', background: 'rgba(129,140,248,.08)', border: '1px solid rgba(129,140,248,.15)', borderRadius: 4, color: 'var(--accent2)', fontFamily: "'Fira Code',monospace" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`.prc:hover{border-color:var(--accent2)!important;transform:translateY(-4px);box-shadow:0 12px 28px rgba(129,140,248,.08)}`}</style>
    </section>
  )
}
