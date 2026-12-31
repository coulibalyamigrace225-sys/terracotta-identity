import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { plats, type Plat } from '../data/plats.ts'
import './Cuisine.css'

function Cuisine() {
  const [choisi, setChoisi] = useState<Plat | null>(null)
  const fenetre = useRef<HTMLDialogElement>(null)
  const titre = useRef<SVGSVGElement>(null)
  const dernier = useRef({ x: 0, y: 0, n: 0 })

  // Animation du titre
  useEffect(() => {
    const observateur = new IntersectionObserver(([entree]) => {
      entree.target.classList.toggle('actif', entree.isIntersecting)
    })
    if (titre.current) observateur.observe(titre.current)
    return () => observateur.disconnect()
  }, [])

  function ouvrir(plat: Plat) {
    setChoisi(plat)
    fenetre.current?.showModal()
  }

  // Traînée d'images
  function trainer(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || plats.length === 0 || fenetre.current?.open) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const d = dernier.current
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 120) return

    const zone = e.currentTarget.getBoundingClientRect()
    const image = document.createElement('img')
    image.src = plats[d.n % plats.length].image
    image.alt = ''
    image.className = 'trainee'
    image.style.left = `${e.clientX - zone.left}px`
    image.style.top = `${e.clientY - zone.top}px`
    image.onanimationend = () => image.remove()
    e.currentTarget.appendChild(image)

    d.x = e.clientX
    d.y = e.clientY
    d.n++
  }

  return (
    <section id="cuisine" className="cuisine" onPointerMove={trainer}>
      <h2>
        <svg ref={titre} className="remplissage" viewBox="0 0 420 90" role="img" aria-label="À ma table">
          <text x="2" y="70">À ma table</text>
        </svg>
      </h2>
      <p>J'aime cuisiner, découvrir des recettes et mettre en valeur les plats africains.</p>

      {plats.length === 0 && <p><em>Les photos de mes plats arrivent bientôt.</em></p>}

      <div className="mosaique">
        {plats.map((plat) => (
          <button key={plat.image} className="plat" onClick={() => ouvrir(plat)}>
            <img src={plat.image} alt={plat.nom} loading="lazy" />
            <strong>{plat.nom}</strong>
            <span>{plat.description}</span>
          </button>
        ))}
      </div>

      <dialog ref={fenetre} className="visionneuse">
        {choisi && (
          <>
            <img src={choisi.image} alt={choisi.nom} />
            <h3>{choisi.nom}</h3>
            <p>{choisi.description}</p>
          </>
        )}
        <button onClick={() => fenetre.current?.close()}>Fermer</button>
      </dialog>
    </section>
  )
}

export default Cuisine