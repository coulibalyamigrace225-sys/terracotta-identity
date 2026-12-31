import './Accueil.css'

// Mets true si ta photo est dans public/images/portrait/
const photoDisponible = true
const mots = 'Coulibaly Ami Grace Pauline'.split(' ')
const bande = 'Code ✦ Cuisine ✦ Web ✦ Mobile ✦ Créativité ✦ '

function Accueil() {
  return (
    <>
      <section id="accueil" className="accueil">
        <div className="accueil-texte">
          <h1 aria-label={mots.join(' ')}>
  {mots.flatMap((mot, i) => [
    <span
      key={mot}
      aria-hidden="true"
      className={i === 1 || i === 2 ? 'accent' : ''}
      style={{ display: 'inline-block' }}
    >
      {mot.split('').map((lettre, j) => (
        <span key={j} className="lettre" style={{ animationDelay: `${3 + i * 0.3 + j * 0.06}s` }}>
          {lettre}
        </span>
      ))}
    </span>,
    i === 2 ? <br key="saut" /> : ' ',
  ])}
</h1>
          <p className="titre-pro">Développeuse d'applications web et mobile</p>
          <p>Je crée des applications avec le même soin qu'un plat : pour qu'on ait envie d'y revenir.</p>
          <div className="actions">
            <a href="#projets" className="bouton">Voir mes projets</a>
            <a href="#contact" className="bouton secondaire">Me contacter</a>
          </div>
        </div>

        <div className="accueil-photo" style={{ position: 'relative' }}>
          {photoDisponible ? (
            <img src="/images/portrait/portrait.jpg" alt="Portrait d'Ami Coulibaly" />
          ) : (
            <p>Ma photo ici</p>
          )}
          <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
            <path id="rond" fill="none" d="M60 15a45 45 0 1 1-0.1 0" />
            <text>
              <textPath href="#rond" textLength="278">CODE • CUISINE • CRÉATIVITÉ •</textPath>
            </text>
          </svg>
        </div>
      </section>

      <div className="bande" aria-hidden="true">
        <div>{bande.repeat(3)}</div>
        <div>{bande.repeat(3)}</div>
      </div>
    </>
  )
}

export default Accueil