export type Plat = {
  nom: string
  image: string
  description?: string
}

export const plats: Plat[] = [
  { nom: 'Vermicelles', image: '/images/cuisine/IMG_1931.webp', description: 'Une assiette de vermicelles préparée maison' },
  { nom: 'Bananes plantains', image: '/images/cuisine/IMG_1932.webp', description: 'Des bananes plantains frites et dorées.' },
  { nom: 'Riz au poulet', image: '/images/cuisine/IMG_1933.webp', description: 'Un riz bien parfumé, servi avec du poulet' },
  { nom: 'Riz au poisson', image: '/images/cuisine/IMG_1934.webp', description: 'Un riz bien parfumé, servi avec du poisson.' },
]