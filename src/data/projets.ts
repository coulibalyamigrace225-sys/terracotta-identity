type Projet = {
  nom: string
  contexte: string
  description: string
  role?: string
  technos?: string
  lien?: string
  capture?: string
}

export const projets: Projet[] = [
  {
    nom: 'MIMI RESTAU',
    contexte: 'Projet web',
    description: 'Un site consacré à la restauration.',
    technos: 'HTML, CSS, JavaScript',
    lien: 'https://restauration-kohl.vercel.app',
     capture: '/images/projets/mimi-restau.png',
  },
  {
    nom: 'E-COUTURE',
    contexte: 'Stage chez Afrique Informatique Bureautique (AiB)',
    description: "Suivi des clients, des commandes et des délais d'un atelier de couture.",
    role: "Principalement la création et l'intégration des interfaces, validées par mon maître de stage.",
    technos:'React, Mantine',
    capture: '/images/projets/e-couture.png',
  },
  {
    nom: 'FK MILITANT',
    contexte: 'Projet en équipe',
    description: 'Application web de gestion des militants et des points focaux.',
    role: 'Principalement les interfaces : connexion, points focaux, militants, déconnexion.',
    technos: 'PHP, MySQL',
    capture: '/images/projets/fk-militant.png',
  },
    {
    nom: 'EDUCONNECT',
    contexte: 'Projet en équipe',
    description: "Une plateforme dans le domaine de l'éducation.",
    role: 'Front-end : réalisation des interfaces et des pages web.',
    technos: 'React, Mantine',
    capture: '/images/projets/educonnect.svg',
  },
   {
    nom: 'TEXORIA',
    contexte: 'Projet académique en équipe',
    description: 'Application Android qui numérise le cahier de texte pour suivre les activités pédagogiques.',
    role: "Réalisation des écrans de l'application.",
    technos: 'Kotlin',
    capture: '/images/projets/texoria.png',
  },
]