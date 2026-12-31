import Magie from './components/Magie.tsx'
import Navigation from './components/Navigation.tsx'
import Accueil from './sections/Accueil.tsx'
import APropos from './sections/APropos.tsx'
import Projets from './sections/Projets.tsx'
import Competences from './sections/Competences.tsx'
import Parcours from './sections/Parcours.tsx'
import Cuisine from './sections/Cuisine.tsx'
import Contact from './sections/Contact.tsx'

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Accueil /><APropos /><Projets /><Competences />
        <Parcours /><Cuisine /><Contact />
      </main>
      <Magie />
    </>
  )
}

export default App
