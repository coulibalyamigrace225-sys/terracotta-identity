import { useState, type FormEvent } from 'react'
import './Formulaire.css'

function Formulaire() {
  const [etat, setEtat] = useState('')

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formulaire = e.currentTarget
    const donnees = new FormData(formulaire)
    donnees.append('access_key', '411ebd7a-5ea6-4315-aa6b-7eca7e2c20c1')
    donnees.append('subject', 'Message depuis mon portfolio')
    setEtat('Envoi en cours…')
    try {
      const reponse = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: donnees })
      const resultat = await reponse.json()
      if (!resultat.success) throw new Error()
      formulaire.reset()
      setEtat('Merci, votre message est bien envoyé !')
    } catch {
      setEtat("L'envoi a échoué. Écrivez-moi par e-mail.")
    }
  }

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input name="nom" placeholder="Nom" aria-label="Nom" required />
      <input name="prenom" placeholder="Prénom" aria-label="Prénom" required />
      <input type="email" name="email" placeholder="E-mail" aria-label="E-mail" required />
      <textarea name="message" placeholder="Votre message" aria-label="Message" rows={5} required />
      <button type="submit" disabled={etat === 'Envoi en cours…'}>Envoyer</button>
      <p role="status">{etat}</p>
    </form>
  )
}

export default Formulaire