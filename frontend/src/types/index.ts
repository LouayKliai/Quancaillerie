export interface Produit {
  id: number
  nom: string
  description: string
  prix: number
  quantite_stock: number
  seuil_minimal: number
  image_url: string | null
  emoji?: string
}

export interface Fournisseur {
  id: number
  nom: string
  telephone: string
}

export interface ProduitFournisseur {
  produitId: number
  fournisseurId: number
  prix: number
}

export interface LigneFacture {
  nom: string
  qte: number
  pu: number
}

export interface Facture {
  id: number
  date: Date
  total: number
  items: LigneFacture[]
}

export interface CartItem {
  id: number
  nom: string
  prix: number
  qte: number
  maxQte: number
}
