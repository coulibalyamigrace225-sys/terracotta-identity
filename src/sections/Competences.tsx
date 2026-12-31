import './Competences.css'

const categories = [
  { nom: 'Front-End', liste: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
  { nom: 'Back-End', liste: ['PHP', 'Python'] },
  { nom: 'Bases de données', liste: ['MySQL'] },
  { nom: 'Mobile', liste: ['Android', 'Kotlin', 'Flutter'] },
  { nom: 'Design', liste: ['Création de sites web', "Design d'interfaces"] },
]

function Competences() {
  return (
    <section id="competences" className="competences">
      <h2>Mes compétences</h2>

      {categories.map((categorie) => (
        <div key={categorie.nom} className="categorie">
          <h3>{categorie.nom}</h3>
          <ul>
            {categorie.liste.map((competence) => (
              <li key={competence}>{competence}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Competences