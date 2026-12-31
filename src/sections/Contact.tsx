import Formulaire from '../components/Formulaire.tsx'
import './Contact.css'

// Mets true quand ton CV sera dans public/cv/
const cvDisponible = true

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Travaillons ensemble</h2>
      <p>Un projet, un stage ou simplement une question ? Écrivez-moi.</p>
       <Formulaire />
      <a
         className="email"
         href="https://mail.google.com/mail/?view=cm&fs=1&to=coulibalyamigrace225@gmail.com"
         target="_blank"
         rel="noreferrer"
    >
        coulibalyamigrace225@gmail.com
      </a>
      <div className="contact-liens">
        <a href="https://github.com/coulibalyamigrace225-sys" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/ami-gr%C3%A2ce-pauline-coulibaly-376061442" target="_blank" rel="noreferrer">LinkedIn</a>
        {cvDisponible && (
          <>
            <a href="/cv/cv.pdf" target="_blank" rel="noreferrer">Voir mon CV</a>
            <a href="/cv/cv.pdf" download="CV-Coulibaly-Ami.pdf">Télécharger mon CV</a>
          </>
        )}
      </div>
    </section>
  )
}

export default Contact