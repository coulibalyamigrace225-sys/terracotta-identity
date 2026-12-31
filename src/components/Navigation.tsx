import { useState } from 'react'
import './Navigation.css'

const liens = [
  { id: 'accueil', nom: 'Accueil' },
  { id: 'a-propos', nom: 'À propos' },
  { id: 'projets', nom: 'Projets' },
  { id: 'competences', nom: 'Compétences' },
  { id: 'parcours', nom: 'Parcours' },
  { id: 'cuisine', nom: 'À ma table' },
  { id: 'contact', nom: 'Contact' },
]

function Navigation() {
  const [ouvert, setOuvert] = useState(false)

  return (
    <nav className="navigation">
      <a href="#accueil" className="logo">Ami Dev</a>

      <button
        className="bouton-menu"
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
      >
        {ouvert ? 'Fermer' : 'Menu'}
      </button>

      <ul className={ouvert ? 'liens ouvert' : 'liens'}>
        {liens.map((lien) => (
          <li key={lien.id}>
            <a href={`#${lien.id}`} onClick={() => setOuvert(false)}>
              {lien.nom}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation