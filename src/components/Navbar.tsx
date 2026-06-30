'use client'
import { useEffect, useState } from 'react'

const links = ['home', 'skills', 'experience', 'projects', 'about', 'contact']

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    sections.forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 6%',
        background: 'rgba(11,15,26,.93)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(56,189,248,0.15)',
      }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: '1rem', color: 'var(--accent)' }}>
          &lt;<span style={{ color: 'var(--text)' }}>Rowshanara</span> /&gt;
        </div>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '.2rem', listStyle: 'none' }}>
          {links.map(l => (
            <li key={l}>
              <button onClick={() => scrollTo(l)} style={{
                border: 'none',
                color: active === l ? 'var(--accent)' : 'var(--muted)',
                fontSize: '.87rem', fontWeight: 500,
                padding: '.42rem .85rem', borderRadius: 6,
                background: active === l ? 'rgba(56,189,248,.09)' : 'transparent',
                transition: 'all .2s', fontFamily: 'inherit', textTransform: 'capitalize',
              } as React.CSSProperties}>
                {l}
              </button>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '.8rem' }}>
          <a href="mailto:rowshanaraakhter9@gmail.com" style={{
            padding: '.42rem 1.1rem', border: '1px solid var(--accent)', color: 'var(--accent)',
            borderRadius: 6, fontSize: '.82rem', fontWeight: 600, textDecoration: 'none', transition: 'all .2s',
          }}>Hire Me</a>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} style={{
            display: 'none', flexDirection: 'column', gap: 5,
            background: 'none', border: 'none', padding: 4,
          }} className="hbg-btn">
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: '.3s', transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: '.3s', opacity: open ? 0 : 1 }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: '.3s', transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0, zIndex: 499,
          background: 'rgba(11,15,26,.97)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', padding: '.8rem 6% 1.2rem', gap: '.2rem',
        }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: active === l ? 'rgba(56,189,248,.09)' : 'none',
              border: 'none', color: active === l ? 'var(--accent)' : 'var(--muted)',
              fontSize: '.95rem', fontWeight: 500, padding: '.55rem .8rem',
              borderRadius: 6, textAlign: 'left', fontFamily: 'inherit', textTransform: 'capitalize',
            } as React.CSSProperties}>
              {l}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:820px){
          nav ul { display: none !important; }
          .hbg-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
