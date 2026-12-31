import { projets } from '../data/projets.ts'
import './Projets.css'

function Projets() {
  return (
    <section id="projets" className="projets">
      <h2>Mes projets</h2>

      {projets.map((projet) => (
        <article key={projet.nom} className="projet">
          <div className="projet-visuel">
            {projet.capture ? (
              <img src={projet.capture} alt={`Aperçu de ${projet.nom}`} />
            ) : (
              <h3>{projet.nom}</h3>
            )}
          </div>

          <div>
            {projet.capture && <h3>{projet.nom}</h3>}
            <p className="contexte">{projet.contexte}</p>
            <p>{projet.description}</p>
            {projet.role && <p><strong>Mon rôle :</strong> {projet.role}</p>}
            {projet.technos && <p><strong>Technologies :</strong> {projet.technos}</p>}
            {projet.lien ? (
              <a href={projet.lien} target="_blank" rel="noreferrer">Voir le site</a>
            ) : (
              <p><em>Pas encore de démonstration en ligne.</em></p>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}

export default Projets