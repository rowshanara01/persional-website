'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import styles from './Hero.module.css'

const roles = ['Full Stack Developer', 'React & Next.js Expert', 'Laravel & Node.js Dev', 'API Architect']

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const ptsRef = useRef<HTMLDivElement>(null)

  // Typed animation
  useEffect(() => {
    let ri = 0, ci = 0, del = false
    const tick = () => {
      const word = roles[ri]
      setDisplayed(del ? word.slice(0, ci--) : word.slice(0, ci++))
      if (!del && ci > word.length) { del = true; setTimeout(tick, 1500); return }
      if (del && ci < 0) { del = false; ri = (ri + 1) % roles.length; ci = 0 }
      setTimeout(tick, del ? 55 : 95)
    }
    tick()
  }, [])

  // Particles
  useEffect(() => {
    if (!ptsRef.current) return
    const container = ptsRef.current
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div')
      const size = Math.random() * 4 + 2
      p.style.cssText = `
        position:absolute;border-radius:50%;
        width:${size}px;height:${size}px;
        left:${Math.random() * 100}%;
        animation:fup ${8 + Math.random() * 14}s linear ${-Math.random() * 14}s infinite;
        background:${Math.random() > 0.5 ? '#38bdf8' : '#818cf8'};
        opacity:.15;
      `
      container.appendChild(p)
    }
  }, [])

  return (
    <section id="home" className={styles.home}>
      <div className={styles.heroBg} />
      <div ref={ptsRef} className={styles.pts} />
      <div className={styles.heroGrid}>
        <div className={styles.heroText}>
          <div className={styles.eyebrow}>Hello, World!</div>
          <h1>
            I&apos;m{' '}
            <span className={styles.nm}>Rowshanara Akhter</span>
          </h1>
          <p className={styles.role}>
            <span className={styles.hl}>{displayed}</span>
            <span className={styles.cb} />
          </p>
          <p className={styles.desc}>
            Building responsive, scalable, and high-performance web applications —
            from pixel-perfect UIs to robust backend APIs.
            Clean code, modern stack, reliable delivery.
          </p>
          <div className={styles.btns}>
            <a href="#projects" className={styles.bp}>View My Work</a>
            <a href="#contact" className={styles.bo}>Get In Touch</a>
          </div>
          <div className={styles.social}>
            <a href="https://github.com/rowshanara01" target="_blank" rel="noreferrer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="https://linkedin.com/in/rowshanara-akhter-4a8042258" target="_blank" rel="noreferrer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="mailto:rowshanaraakhter9@gmail.com">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
          <div className={styles.stats}>
            <div><div className={styles.sn}>5+</div><div className={styles.sl}>Years Exp</div></div>
            <div><div className={styles.sn}>50+</div><div className={styles.sl}>Projects</div></div>
            <div><div className={styles.sn}>10+</div><div className={styles.sl}>Technologies</div></div>
          </div>
        </div>

        <div className={styles.avatar}>
          <Image src="/profile.jpg" alt="Rowshanara Akhter" fill style={{ objectFit: 'cover' }} priority />
        </div>
      </div>
    </section>
  )
}
