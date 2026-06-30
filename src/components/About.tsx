'use client'
import { useEffect, useRef } from 'react'

const stats = [
  { n: '5+', l: 'Years Exp', cls: '' },
  { n: '50+', l: 'Projects', cls: 'a2' },
  { n: '100%', l: 'Satisfaction', cls: 'gr' },
  { n: '10+', l: 'Technologies', cls: '' },
]
const whyItems = [
  'Full-stack expertise across modern and proven technologies',
  'Clear communication, proactive updates, on-time delivery',
  'Clean, maintainable code with long-term support',
  'Capable of managing small and large-scale systems',
  'B.Sc. Computer Science — National University, Bangladesh',
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.rv')
    if (!els) return
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target) } }), { threshold: .1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const numColor = (cls: string) => cls === 'a2' ? 'var(--accent2)' : cls === 'gr' ? 'var(--green)' : 'var(--accent)'

  return (
    <section id="about" style={{ background: 'var(--bg)' }}>
      <div className="s-inner" ref={ref}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="ab-grid">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {stats.map(s => (
              <div key={s.l} className="abc rv" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '1.35rem', textAlign: 'center', transition: 'all .2s' }}>
                <div style={{ fontSize: '1.85rem', fontWeight: 700, color: numColor(s.cls) }}>{s.n}</div>
                <div style={{ fontSize: '.73rem', color: 'var(--muted)', marginTop: '.18rem' }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div className="rv">
            <div className="eyebrow">{'// about me'}</div>
            <h2 className="s-title" style={{ marginBottom: '1rem' }}>Why Work With Me?</h2>
            <p style={{ color: '#94a3b8', marginBottom: '1rem', fontSize: '.92rem' }}>
              I&apos;m a Full Stack Developer with 5 years of experience building everything from sleek UIs to powerful backend systems. Based in Bangladesh, working globally.
            </p>
            <p style={{ color: '#94a3b8', marginBottom: '1rem', fontSize: '.92rem' }}>
              I care deeply about code quality, clean architecture, and delivering projects that actually solve problems.
            </p>
            <ul style={{ listStyle: 'none', marginTop: '1.2rem' }}>
              {whyItems.map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '.75rem', padding: '.52rem 0', borderBottom: i < whyItems.length - 1 ? '1px solid var(--border)' : 'none', color: '#94a3b8', fontSize: '.87rem' }}>
                  <span style={{ color: 'var(--green)', flexShrink: 0, fontWeight: 700 }}>✓</span>{item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <style>{`
        .abc:hover{border-color:var(--accent)!important;transform:scale(1.03)}
        @media(max-width:860px){.ab-grid{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  )
}
