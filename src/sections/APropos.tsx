import './APropos.css'

const photoDisponible = true

function APropos() {
  return (
    <section id="a-propos" className="a-propos">
      <h2>À propos de moi</h2>

      {photoDisponible && (
        <img className="a-propos-photo" src="/images/a-propos/photo.jpg" alt="Ami Coulibaly" />
      )}

      <div className="a-propos-texte">
        <p className="intro-texte">
          Entre le code et la cuisine, il n'y a qu'un pas : l'envie de créer
          quelque chose qu'on apprécie.
        </p>
        <p>
          Dans le développement, j'aime voir une idée prendre forme : un bouton
          bien placé, une page claire, un parcours qui se comprend tout seul.
          Je crée en pensant d'abord à la personne qui va s'en servir.
        </p>
        <p>
          Bac série D, BTS, Licence 3 à l'ESATIC : mon chemin s'est construit
          étape par étape, et mes stages m'ont fait passer à la pratique.
        </p>
        <p>
          Aux fourneaux, je cuisine les saveurs africaines avec patience. J'ai
          déjà vendu mes plats en ligne et je rêve d'ouvrir mon restaurant.
        </p>
        <p>
          Devant l'écran comme en cuisine, ma recette reste la même :
          <strong> de la curiosité, du soin et une touche de cœur.</strong>
        </p>
      </div>
    </section>
  )
}

export default APropos