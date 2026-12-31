import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const calme = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const lire = (s: () => Storage, cle: string) => { try { return s().getItem(cle) } catch { return null } }
const noter = (s: () => Storage, cle: string, v: string) => { try { s().setItem(cle, v) } catch { /* stockage bloqué */ } }
const logos: Record<string, string> = { HTML: 'html5', CSS: 'css3', JavaScript: 'javascript', TypeScript: 'typescript', React: 'react', PHP: 'php', Python: 'python', MySQL: 'mysql', Android: 'android', Kotlin: 'kotlin', Flutter: 'flutter', Tailwind: 'tailwindcss', Angular: 'angular', Ionic: 'ionic', Figma: 'figma', Git: 'git', GitHub: 'github', VS: 'vscode', Vite: 'vitejs', Vercel: 'vercel' }
export default function Magie() {
   const [intro, setIntro] = useState(() => !calme())
  const [sombre, setSombre] = useState(() => lire(() => localStorage, 'theme') === 'sombre')
  const [nav, setNav] = useState<Element | null>(null)
  const [photo, setPhoto] = useState<Element | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = sombre ? 'sombre' : 'clair'
    noter(() => localStorage, 'theme', sombre ? 'sombre' : 'clair')
  }, [sombre])

  useEffect(() => {
    if (!intro) return
    const t = setTimeout(() => setIntro(false), 2700)
    return () => clearTimeout(t)
  }, [intro])

  useEffect(() => {
        history.replaceState(null, '', location.pathname)
    window.scrollTo({ top: 0, behavior: 'instant' })
    setNav(document.querySelector('.navigation'))
    setPhoto(document.querySelector('.accueil-photo'))

    // Lettres du nom : arrivée puis flottement
    const depart = document.querySelector('.intro') ? 2.5 : 0.2
    document.querySelectorAll<HTMLElement>('.accueil .lettre').forEach((l, i) => {
      l.style.animationDelay = `${depart + i * 0.05}s, ${depart + 1.8 + i * 0.12}s`
    })

    // Titres mot après mot
    document.querySelectorAll<HTMLElement>('main h2').forEach((h) => {
      if (h.children.length) return
      const mots = (h.textContent ?? '').split(' ')
      h.textContent = ''
      mots.forEach((m, i) => {
        const s = document.createElement('span')
        s.className = 'mot'
        s.textContent = m
        s.style.transitionDelay = `${i * 0.15}s`
        h.append(s, ' ')
      })
    })

    // Logos des technologies
    document.querySelectorAll('.categorie li').forEach((li) => {
      const nom = logos[(li.textContent ?? '').split(' ')[0]]
      if (!nom || li.querySelector('img')) return
      const img = document.createElement('img')
      img.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${nom}/${nom}-original.svg`
      img.alt = ''
      img.onerror = () => img.remove()
      li.prepend(img)
    })

    const voir = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); voir.unobserve(e.target) }
    }), { threshold: 0.05 })
    document.querySelectorAll<HTMLElement>('main h2, .a-propos-texte p, .projet, .categorie, .parcours h3, .parcours li, .plat, .contact > p, .contact > a, .contact-liens').forEach((el) => {
      const rang = Array.from(el.parentElement!.children).indexOf(el)
      el.style.setProperty('--retard', `${(rang % 4) * 0.12}s`)
      el.classList.add('reveler')
      voir.observe(el)
    })
    document.querySelectorAll('.parcours ul').forEach((ul) => voir.observe(ul))

    // Page active dans le menu
    const actif = new IntersectionObserver((es) => es.forEach((e) => {
      document.querySelector(`.liens a[href="#${e.target.id}"]`)?.classList.toggle('actif', e.isIntersecting)
    }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach((s) => actif.observe(s))

    const defiler = () => document.documentElement.style.setProperty('--defil', String(Math.min(window.scrollY, 600)))
    let aimant: HTMLElement | null = null
    const bouger = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calme()) return
      const b = (e.target as Element).closest<HTMLElement>('.bouton, .contact-liens a, .theme')
      if (aimant && aimant !== b) aimant.style.translate = ''
      aimant = b
      if (!b) return
      const r = b.getBoundingClientRect()
      b.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.2}px ${(e.clientY - r.y - r.height / 2) * 0.3}px`
    }
    window.addEventListener('scroll', defiler, { passive: true })
    window.addEventListener('pointermove', bouger)
    return () => {
      voir.disconnect(); actif.disconnect()
      window.removeEventListener('scroll', defiler)
      window.removeEventListener('pointermove', bouger)
    }
  }, [])

  return (
    <>
      {intro && (
        <div className="intro" aria-hidden="true">
          {Array.from({ length: 45 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 9) * 0.12}s` }}>{i % 3 ? '✦' : '•'}</i>
          ))}
          <strong>AMI DEV</strong>
        </div>
      )}
      {nav && createPortal(
        <button className="theme" onClick={() => setSombre(!sombre)} aria-label={sombre ? 'Passer au thème clair' : 'Passer au thème sombre'}>{sombre ? '☀' : '☾'}</button>, nav)}
      {photo && createPortal(
        ['React', 'Kotlin', 'Cuisine'].map((t, i) => <span key={t} className={`puce puce-${i}`}>{t}</span>), photo)}
    </>
  )
}
