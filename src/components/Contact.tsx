'use client'
import { useEffect, useRef } from 'react'

const contacts = [
  { ico: '✉️', lb: 'Email', vl: 'rowshanaraakhter9@gmail.com', href: 'mailto:rowshanaraakhter9@gmail.com' },
  { ico: '📞', lb: 'Phone', vl: '+880 1349 817338', href: 'tel:+8801349817338' },
  { ico: '💼', lb: 'LinkedIn', vl: 'rowshanara-akhter', href: 'https://linkedin.com/in/rowshanara-akhter-4a8042258' },
  { ico: '🔗', lb: 'GitHub', vl: 'rowshanara01', href: 'https://github.com/rowshanara01' },
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.rv')
    if (!els) return
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target) } }), { threshold: .1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="contact" style={{ background: 'var(--bg2)' }}>
      <div className="s-inner" ref={ref}>
        <div className="eyebrow">{'// get in touch'}</div>
        <h2 className="s-title">Let&apos;s Work Together</h2>
        <p className="s-sub">Have a project in mind? I&apos;d love to hear about it.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'start' }} className="ct-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.9rem' }}>
            {contacts.map(c => (
              <a key={c.lb} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="ci rv" style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '.9rem 1.05rem', background: 'var(--card)',
                border: '1px solid var(--border)', borderRadius: 'var(--r)',
                textDecoration: 'none', color: 'var(--text)', transition: 'all .2s',
              }}>
                <span style={{ fontSize: '1.1rem' }}>{c.ico}</span>
                <div>
                  <div style={{ fontSize: '.7rem', color: 'var(--muted)' }}>{c.lb}</div>
                  <div style={{ fontSize: '.88rem', fontWeight: 500 }}>{c.vl}</div>
                </div>
              </a>
            ))}
          </div>
          <div className="rv" style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
            {['Your Name', 'Email'].map(label => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '.32rem' }}>
                <label style={{ fontSize: '.76rem', color: 'var(--muted)', fontWeight: 500 }}>{label}</label>
                <input type={label === 'Email' ? 'email' : 'text'} placeholder={label === 'Email' ? 'john@example.com' : 'John Doe'} style={{
                  background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8,
                  padding: '.68rem .88rem', color: 'var(--text)', fontFamily: 'inherit',
                  fontSize: '.87rem', outline: 'none',
                }} />
              </div>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.32rem' }}>
              <label style={{ fontSize: '.76rem', color: 'var(--muted)', fontWeight: 500 }}>Message</label>
              <textarea placeholder="Tell me about your project..." style={{
                background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8,
                padding: '.68rem .88rem', color: 'var(--text)', fontFamily: 'inherit',
                fontSize: '.87rem', outline: 'none', resize: 'vertical', minHeight: 108,
              }} />
            </div>
            <a href="mailto:rowshanaraakhter9@gmail.com" style={{
              padding: '.7rem 1.6rem', background: 'var(--accent)', color: 'var(--bg)',
              border: 'none', borderRadius: 6, fontSize: '.92rem', fontWeight: 600,
              textDecoration: 'none', textAlign: 'center', display: 'block', transition: 'all .2s',
            }}>
              Send Message →
            </a>
          </div>
        </div>
      </div>
      <style>{`
        .ci:hover{border-color:var(--accent)!important;transform:translateX(4px)}
        @media(max-width:860px){.ct-grid{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  )
}
