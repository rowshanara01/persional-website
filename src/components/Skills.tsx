'use client'
import { useEffect, useRef } from 'react'

const skillsData = [
  { icon: '🎨', title: 'Frontend', tags: ['React.js','Next.js','TypeScript','JavaScript','Tailwind CSS','HTML5','CSS3'] },
  { icon: '⚙️', title: 'Backend',  tags: ['Node.js','Express.js','Laravel','PHP','Python','Django','Flask','REST API'] },
  { icon: '🗄️', title: 'Database & CMS', tags: ['MySQL','MongoDB','WordPress'] },
  { icon: '🛠️', title: 'Tools & DevOps', tags: ['Git','GitHub','VS Code','Postman','Stripe','SSLCommerz','CI/CD','SEO'] },
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = ref.current?.querySelectorAll('.skc')
    if (!cards) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } })
    }, { threshold: .1 })
    cards.forEach(c => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section id="skills" style={{ background: 'var(--bg2)' }}>
      <div className="s-inner" ref={ref}>
        <div className="eyebrow">{'// tech stack'}</div>
        <h2 className="s-title">My Skills</h2>
        <p className="s-sub">Technologies I work with to build modern web applications end to end.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.15rem' }}>
          {skillsData.map(s => (
            <div key={s.title} className="skc rv" style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 'var(--r)', padding: '1.35rem', transition: 'all .25s',
            }}>
              <div style={{ fontSize: '1.35rem', marginBottom: '.55rem' }}>{s.icon}</div>
              <div style={{ fontSize: '.7rem', fontWeight: 600, color: 'var(--accent)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '.65rem', fontFamily: "'Fira Code',monospace" }}>{s.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.38rem' }}>
                {s.tags.map(t => (
                  <span key={t} style={{ fontSize: '.72rem', padding: '.2rem .55rem', background: 'rgba(56,189,248,.07)', border: '1px solid rgba(56,189,248,.13)', borderRadius: 4, color: '#94a3b8', fontFamily: "'Fira Code',monospace" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`.skc:hover{border-color:var(--accent)!important;transform:translateY(-4px);box-shadow:0 12px 28px rgba(56,189,248,.07)}`}</style>
    </section>
  )
}
