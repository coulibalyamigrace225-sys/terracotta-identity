import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { projets } from '../data/projets.ts'
import './Projets.css'

const n = projets.length

function Projets() {
  const [actif, setActif] = useState(0)
  const [lecture, setLecture] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [survol, setPause] = useState(false)
  const [clavier, setClavier] = useState(false)
  const scene = useRef<HTMLDivElement>(null)
  const cartes = useRef<(HTMLButtonElement | null)[]>([])
  const cible = useRef(0)
  const depart = useRef<number | null>(null)
  const glisse = useRef(false)

  const tourner = useCallback((pas: number) => {
    cible.current += pas
    setActif(((cible.current % n) + n) % n)
  }, [])

  // Mouvement circulaire : la position glisse en douceur vers la cible
  useEffect(() => {
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let position = cible.current
    let avant = performance.now()
    let image = 0
    const dessiner = (maintenant: number) => {
      const dt = Math.min((maintenant - avant) / 1000, 0.05)
      avant = maintenant
      position = calme ? cible.current : position + (cible.current - position) * Math.min(1, dt * 4)
      const largeur = scene.current?.clientWidth ?? 800
      const rayon = Math.min(largeur * 0.38, 430)
      cartes.current.forEach((carte, i) => {
        if (!carte) return
        const angle = ((i - position) * 2 * Math.PI) / n
        const profondeur = (Math.cos(angle) + 1) / 2 // 1 devant, 0 derrière
        const x = Math.sin(angle) * rayon
        const z = (Math.cos(angle) - 1) * 220
        carte.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${profondeur * 50 - 25}px, ${z}px) rotateY(${-Math.sin(angle) * 35}deg) scale(${0.8 + profondeur * 0.2})`
        carte.style.zIndex = String(Math.round(profondeur * 100))
        carte.style.filter = `brightness(${0.5 + profondeur * 0.5}) saturate(${0.4 + profondeur * 0.6})`
      })
      image = requestAnimationFrame(dessiner)
    }
    image = requestAnimationFrame(dessiner)
    return () => cancelAnimationFrame(image)
  }, [])

  // Rotation automatique, en pause pendant l'interaction
  useEffect(() => {
    if (!lecture || survol || clavier) return
    const minuteur = setInterval(() => tourner(1), 3500)
    return () => clearInterval(minuteur)
  }, [lecture, survol, clavier, actif, tourner])

  function choisir(i: number) {
    if (glisse.current) return
    let pas = (i - actif + n) % n
    if (pas > n / 2) pas -= n
    tourner(pas)
  }

  function relacher(e: PointerEvent) {
    if (depart.current !== null) {
      const dx = e.clientX - depart.current
      if (Math.abs(dx) > 40) {
        glisse.current = true
        tourner(dx < 0 ? 1 : -1)
      }
    }
    depart.current = null
    setPause(false)
  }

  const projet = projets[actif]

  return (
    <section id="projets" className="projets">
      <h2>Mes projets</h2>

      <div
       
        onFocus={(e) => e.target.matches(':focus-visible') && setClavier(true)}
        onBlur={() => setClavier(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') tourner(-1)
          if (e.key === 'ArrowRight') tourner(1)
        }}
      >
        <div
          ref={scene}
          className="c3d-scene"
          onPointerDown={(e) => { depart.current = e.clientX; glisse.current = false; setPause(true) }}
          onPointerUp={relacher}
          onPointerCancel={() => { depart.current = null; setPause(false) }}
        >
          {projets.map((p, i) => (
            <button
              key={p.nom}
              ref={(el) => { cartes.current[i] = el }}
              className={i === actif ? 'c3d-carte devant' : 'c3d-carte'}
                            
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPause(true)}
              onPointerLeave={() => setPause(false)}
              onClick={() => choisir(i)}
              aria-label={`Afficher ${p.nom}`}
              aria-current={i === actif}
            >
              <span className="c3d-face">
                {p.capture
                  ? <img src={p.capture} alt="" draggable={false} />
                  : <span className="c3d-vide">{p.nom}</span>}
                <span className="c3d-nom">{p.nom}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="c3d-commandes">
          <button onClick={() => tourner(-1)} aria-label="Projet précédent">←</button>
          {projets.map((p, i) => (
            <button key={p.nom} className={i === actif ? 'point actif' : 'point'} onClick={() => { glisse.current = false; choisir(i) }} aria-label={p.nom} />
          ))}
          <button onClick={() => tourner(1)} aria-label="Projet suivant">→</button>
          <button onClick={() => setLecture(!lecture)} aria-label={lecture ? 'Mettre en pause' : 'Lancer la rotation'}>{lecture ? '❚❚' : '▶'}</button>
        </div>

        <div key={projet.nom} className="c3d-fiche">
          <h3>{projet.nom}</h3>
          <p><em>{projet.contexte}</em></p>
          <p>{projet.description}</p>
          {projet.role && <p><strong>Mon rôle :</strong> {projet.role}</p>}
          {projet.technos && <p><strong>Technologies :</strong> {projet.technos}</p>}
          {projet.lien
            ? <a className="c3d-lien" href={projet.lien} target="_blank" rel="noreferrer">Voir le site</a>
            : <p><em>Pas encore de démonstration en ligne.</em></p>}
        </div>
      </div>
    </section>
  )
}

export default Projets
