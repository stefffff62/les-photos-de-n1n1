export interface Photo {
  id: number;
  url: string;
  title: string;
  category: string;
  description: string;
  dateAdded?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'Prospect' | 'Confirmé' | 'Terminé';
  notes: string;
  projectDate: string;
}

export enum ShootType {
  WEDDING = 'Mariage',
  PORTRAIT = 'Portrait',
  LANDSCAPE = 'Paysage',
  URBAN = 'Urbain',
  EVENT = 'Événement',
  PRODUCT = 'Produit'
}

export interface ConceptResult {
  title: string;
  lighting: string;
  location: string;
  wardrobe: string;
  vibe: string;
}

export interface NavItem {
  label: string;
  href: string;
}

