import './Parcours.css'

const experiences = [
  { date: '2026', titre: 'Stagiaire Développeuse Front-End', lieu: 'MANORA CONSULTING, Abidjan', detail: "Développement et intégration de pages web et d'interfaces utilisateur." },
  { date: '2025', titre: "Stagiaire Développeuse d'Applications", lieu: 'Afrique Informatique Bureautique (AiB), Abidjan', detail: 'Participation à la conception de fonctionnalités web et collaboration sur des projets internes.' },
  { date: '2025', titre: "Stage d'immersion", lieu: 'SODEFOR, Abidjan', detail: 'Travaux administratifs et tâches de bureau.' },
]

const formations = [
  { date: '2026–2027', titre: "Licence 3 Développement d'Applications et Systèmes d'Information (DASI)", lieu: 'ESATIC', detail: 'En cours.' },
  { date: '2024–2025', titre: "BTS Informatique, option Développeur d'Applications", lieu: 'Groupe LOKO', detail: '' },
  { date: '2023', titre: 'Baccalauréat Série D', lieu: 'Lycée Moderne de Treichville', detail: '' },
]

function Liste({ elements }: { elements: typeof experiences }) {
  return (
    <ul>
      {elements.map((e) => (
        <li key={e.titre}>
          <span className="date">{e.date}</span>
          <div>
            <h4>{e.titre}</h4>
            <p>{e.lieu}</p>
            {e.detail && <p>{e.detail}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

function Parcours() {
  return (
    <section id="parcours" className="parcours">
      <h2>Expériences et formation</h2>
      <h3>Expériences</h3>
      <Liste elements={experiences} />
      <h3>Formation</h3>
      <Liste elements={formations} />
      <h3>Certification</h3>
      <p>Programme de mentorat ASR Africa × Yelenba Women in Action (ESATIC), octobre à décembre 2026.</p>
      <h3>Langues</h3>
      <p>Français courant, anglais intermédiaire.</p>
    </section>
  )
}

export default Parcours