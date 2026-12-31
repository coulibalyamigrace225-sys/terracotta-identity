import './Competences.css'

const categories = [
  { nom: 'Front-End', liste: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
  { nom: 'Frameworks et UI', liste: ['Tailwind CSS', 'Mantine', 'Angular (en apprentissage)', 'Ionic (en apprentissage)'] },
  { nom: 'Back-End', liste: ['PHP', 'Python (en apprentissage)'] },
  { nom: 'Bases de données', liste: ['MySQL'] },
  { nom: 'Mobile', liste: ['Android', 'Kotlin', 'Flutter'] },
  { nom: 'Design', liste: ['Figma', "Design d'interfaces", 'Création de sites web'] },
  { nom: 'Outils', liste: ['Android Studio', 'Git', 'GitHub', 'VS Code', 'Vite', 'Vercel'] },
  { nom: "Outils d'IA", liste: ['Claude', 'Gemini', 'ChatGPT'] },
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