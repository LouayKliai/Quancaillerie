import { createContext, useContext, useState, useEffect, useMemo, useCallback, type ReactNode } from 'react'
import type { Produit, Fournisseur, ProduitFournisseur, Facture, CartItem } from '../types'
import { api } from '../services/api'
import { useAuth } from './AuthContext'

interface AppState {
  products: Produit[]
  suppliers: Fournisseur[]
  productSuppliers: ProduitFournisseur[]
  invoices: Facture[]
  cart: CartItem[]
  config: { nom: string; adresse: string; telephone: string }
  loading: boolean
  error: string | null
  usingMockData: boolean
  lowStockProducts: Produit[]
}

interface AppContextType extends AppState {
  refreshAll: () => Promise<void>
  addProduct: (p: Partial<Produit>) => Promise<number>
  updateProduct: (id: number, p: Partial<Produit>) => Promise<void>
  deleteProduct: (id: number) => Promise<void>
  uploadProductImage: (id: number, file: File) => Promise<void>
  addSupplier: (s: { nom: string; telephone: string }) => Promise<void>
  updateSupplier: (id: number, s: { nom?: string; telephone?: string }) => Promise<void>
  deleteSupplier: (id: number) => Promise<void>
  addToCart: (prodId: number) => string | null
  updateQty: (prodId: number, delta: number) => void
  checkout: () => Promise<void>
  linkSupplier: (produitId: number, fournisseurId: number, prix: number) => Promise<void>
  updateConfig: (nom: string, adresse: string, telephone?: string) => Promise<void>
}

const mockProducts: Produit[] = [
  { id: 1, nom: 'Perceuse sans fil Bosch', description: 'Perceuse-visseuse 18V Li-Ion', prix: 89.90, quantite_stock: 12, seuil_minimal: 5, image_url: null },
  { id: 2, nom: 'Marteau de charpentier 500g', description: 'Marteau à panne fendue', prix: 14.50, quantite_stock: 3, seuil_minimal: 10, image_url: null },
  { id: 3, nom: 'Scie circulaire 1800W', description: 'Scie circulaire 1800W, lame 190mm', prix: 129.00, quantite_stock: 8, seuil_minimal: 3, image_url: null },
  { id: 4, nom: 'Tournevis cruciforme set 6pc', description: 'Set de 6 tournevis cruciformes', prix: 12.90, quantite_stock: 25, seuil_minimal: 10, image_url: null },
  { id: 5, nom: 'Ruban à mesurer 5m', description: 'Mètre ruban 5m', prix: 8.50, quantite_stock: 2, seuil_minimal: 10, image_url: null },
  { id: 6, nom: 'Clé à molette 250mm', description: 'Clé à molette professionnelle', prix: 22.00, quantite_stock: 15, seuil_minimal: 5, image_url: null },
  { id: 7, nom: 'Pince universelle 200mm', description: 'Pince multiprise 200mm', prix: 18.50, quantite_stock: 1, seuil_minimal: 5, image_url: null },
  { id: 8, nom: 'Niveau à bulle 60cm', description: 'Niveau magnétique 60cm', prix: 19.90, quantite_stock: 10, seuil_minimal: 5, image_url: null },
  { id: 9, nom: 'Perforateur SDS+ 850W', description: 'Perforateur burineur 850W', prix: 89.00, quantite_stock: 6, seuil_minimal: 3, image_url: null },
  { id: 10, nom: 'Caisse à outils 19"', description: 'Caisse à outils professionnelle', prix: 49.90, quantite_stock: 4, seuil_minimal: 3, image_url: null },
  { id: 11, nom: "Meuleuse d'angle 125mm", description: 'Meuleuse 125mm 800W', prix: 59.00, quantite_stock: 9, seuil_minimal: 3, image_url: null },
  { id: 12, nom: 'Ponceuse excentrique', description: 'Ponceuse excentrique 250W', prix: 72.00, quantite_stock: 7, seuil_minimal: 3, image_url: null },
]

const mockSuppliers: Fournisseur[] = [
  { id: 1, nom: 'OutilsPro Distribution', telephone: '01 23 45 67 89' },
  { id: 2, nom: 'BricoMat Fournitures', telephone: '01 98 76 54 32' },
  { id: 3, nom: 'Matériaux Service', telephone: '02 34 56 78 90' },
  { id: 4, nom: 'ProQuincaillerie', telephone: '03 45 67 89 01' },
]

const mockProductSuppliers: ProduitFournisseur[] = [
  { produitId: 1, fournisseurId: 1, prix: 52.00 }, { produitId: 1, fournisseurId: 2, prix: 55.00 },
  { produitId: 2, fournisseurId: 2, prix: 8.00 }, { produitId: 2, fournisseurId: 4, prix: 7.50 },
  { produitId: 3, fournisseurId: 1, prix: 78.00 }, { produitId: 3, fournisseurId: 3, prix: 75.00 },
  { produitId: 4, fournisseurId: 2, prix: 7.00 }, { produitId: 4, fournisseurId: 4, prix: 6.50 },
  { produitId: 5, fournisseurId: 3, prix: 4.50 }, { produitId: 6, fournisseurId: 1, prix: 13.00 },
  { produitId: 6, fournisseurId: 2, prix: 14.50 }, { produitId: 7, fournisseurId: 3, prix: 10.00 },
  { produitId: 7, fournisseurId: 4, prix: 9.50 }, { produitId: 8, fournisseurId: 1, prix: 11.00 },
  { produitId: 8, fournisseurId: 2, prix: 12.00 }, { produitId: 9, fournisseurId: 3, prix: 52.00 },
  { produitId: 9, fournisseurId: 4, prix: 55.00 }, { produitId: 10, fournisseurId: 1, prix: 30.00 },
  { produitId: 11, fournisseurId: 2, prix: 35.00 }, { produitId: 11, fournisseurId: 4, prix: 33.00 },
  { produitId: 12, fournisseurId: 3, prix: 42.00 },
]

function generateMockInvoices(): Facture[] {
  const now = Date.now()
  const day = 86400000
  return [
    { date: new Date(now - 1 * day), total: 115.70, items: [{ nom: 'Perceuse sans fil Bosch', qte: 1, pu: 89.90 }, { nom: 'Tournevis cruciforme set 6pc', qte: 2, pu: 12.90 }] },
    { date: new Date(now - 3 * day), total: 164.00, items: [{ nom: 'Scie circulaire 1800W', qte: 1, pu: 129.00 }, { nom: 'Ruban à mesurer 5m', qte: 3, pu: 8.50 }, { nom: 'Marteau de charpentier 500g', qte: 1, pu: 14.50 }] },
    { date: new Date(now - 5 * day), total: 62.50, items: [{ nom: 'Clé à molette 250mm', qte: 2, pu: 22.00 }, { nom: 'Pince universelle 200mm', qte: 1, pu: 18.50 }] },
    { date: new Date(now - 8 * day), total: 108.90, items: [{ nom: 'Perforateur SDS+ 850W', qte: 1, pu: 89.00 }, { nom: 'Niveau à bulle 60cm', qte: 1, pu: 19.90 }] },
    { date: new Date(now - 12 * day), total: 280.60, items: [{ nom: "Meuleuse d'angle 125mm", qte: 1, pu: 59.00 }, { nom: 'Ponceuse excentrique', qte: 1, pu: 72.00 }, { nom: 'Caisse à outils 19"', qte: 1, pu: 49.90 }, { nom: 'Tournevis cruciforme set 6pc', qte: 3, pu: 12.90 }] },
    { date: new Date(now - 15 * day), total: 208.80, items: [{ nom: 'Perceuse sans fil Bosch', qte: 2, pu: 89.90 }, { nom: 'Marteau de charpentier 500g', qte: 2, pu: 14.50 }] },
    { date: new Date(now - 18 * day), total: 192.00, items: [{ nom: 'Scie circulaire 1800W', qte: 1, pu: 129.00 }, { nom: 'Clé à molette 250mm', qte: 1, pu: 22.00 }, { nom: 'Pince universelle 200mm', qte: 2, pu: 18.50 }] },
    { date: new Date(now - 22 * day), total: 145.70, items: [{ nom: 'Perceuse sans fil Bosch', qte: 1, pu: 89.90 }, { nom: 'Niveau à bulle 60cm', qte: 2, pu: 19.90 }, { nom: 'Ruban à mesurer 5m', qte: 2, pu: 8.50 }] },
    { date: new Date(now - 28 * day), total: 339.80, items: [{ nom: 'Perforateur SDS+ 850W', qte: 1, pu: 89.00 }, { nom: "Meuleuse d'angle 125mm", qte: 2, pu: 59.00 }, { nom: 'Caisse à outils 19"', qte: 1, pu: 49.90 }, { nom: 'Ponceuse excentrique', qte: 1, pu: 72.00 }] },
  ].map((s, i) => ({ ...s, id: i + 1 }))
}

const mockConfig = { nom: 'QuincPro', adresse: '12 Rue du Commerce, 75001 Paris', telephone: '' }

let localNextId = { product: 13, supplier: 5, invoice: 10 }
let localData = {
  products: [...mockProducts],
  suppliers: [...mockSuppliers],
  productSuppliers: [...mockProductSuppliers],
  invoices: generateMockInvoices(),
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth()
  const [products, setProducts] = useState<Produit[]>([...mockProducts])
  const [suppliers, setSuppliers] = useState<Fournisseur[]>([...mockSuppliers])
  const [productSuppliers, setProductSuppliers] = useState<ProduitFournisseur[]>([...mockProductSuppliers])
  const [invoices, setInvoices] = useState<Facture[]>(generateMockInvoices())
  const [cart, setCart] = useState<CartItem[]>([])
  const [config, setConfig] = useState(mockConfig)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [usingMockData, setUsingMockData] = useState(true)

  const lowStockProducts = useMemo(
    () => products.filter(p => p.quantite_stock <= p.seuil_minimal),
    [products],
  )

  const refreshAll = useCallback(async () => {
    if (!token) return
    setError(null)
    try {
      const [prods, fours, configData] = await Promise.all([
        api.getProduits(token),
        api.getFournisseurs(token),
        api.getConfig(token).catch(() => null),
      ])
      setProducts(prods.map((p: any) => ({
        ...p,
        prix: Number(p.prix),
        quantite_stock: Number(p.quantite_stock),
        seuil_minimal: Number(p.seuil_minimal),
      })))
      setSuppliers(fours)
      setUsingMockData(false)

      const ps: ProduitFournisseur[] = []
      for (const p of prods) {
        const links = await api.getProduitFournisseurs(token, p.id).catch(() => [])
        links.forEach((l: any) => ps.push({ produitId: p.id, fournisseurId: l.fournisseur_id || l.id, prix: Number(l.prix_achat) }))
      }
      setProductSuppliers(ps)

      if (configData) setConfig({ nom: configData.nom, adresse: configData.adresse, telephone: configData.telephone || '' })

      const factures = await api.getFactures(token)
      setInvoices(factures.map((f: any) => ({
        id: f.id,
        date: new Date(f.date || f.created_at),
        total: Number(f.total),
        items: (f.lignes || f.items || []).map((l: any) => ({
          nom: l.nom_produit || l.produit_nom || l.nom,
          qte: Number(l.quantite),
          pu: Number(l.prix_unitaire),
        })),
      })))
    } catch {
      setUsingMockData(true)
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { refreshAll() }, [refreshAll])

  const addProduct = useCallback(async (p: Partial<Produit>) => {
    let id: number
    if (token && !usingMockData) {
      const created = await api.createProduit(token, p)
      created.prix = Number(created.prix)
      created.quantite_stock = Number(created.quantite_stock)
      created.seuil_minimal = Number(created.seuil_minimal)
      id = created.id
      setProducts(prev => [...prev, created])
    } else {
      id = localNextId.product++
      const newProd = { ...p, id } as Produit
      localData.products.push(newProd)
      setProducts([...localData.products])
    }
    return id
  }, [token, usingMockData])

  const updateProduct = useCallback(async (id: number, p: Partial<Produit>) => {
    if (token && !usingMockData) {
      const updated = await api.updateProduit(token, id, p)
      if (updated.prix) updated.prix = Number(updated.prix)
      if (updated.quantite_stock) updated.quantite_stock = Number(updated.quantite_stock)
      if (updated.seuil_minimal) updated.seuil_minimal = Number(updated.seuil_minimal)
      setProducts(prev => prev.map(x => x.id === id ? { ...x, ...updated } : x))
      return
    }
    localData.products = localData.products.map(x => x.id === id ? { ...x, ...p } : x)
    setProducts([...localData.products])
  }, [token, usingMockData])

  const deleteProduct = useCallback(async (id: number) => {
    if (token && !usingMockData) {
      await api.deleteProduit(token, id)
      setProducts(prev => prev.filter(p => p.id !== id))
      setProductSuppliers(prev => prev.filter(ps => ps.produitId !== id))
      return
    }
    localData.products = localData.products.filter(p => p.id !== id)
    localData.productSuppliers = localData.productSuppliers.filter(ps => ps.produitId !== id)
    setProducts([...localData.products])
    setProductSuppliers([...localData.productSuppliers])
  }, [token, usingMockData])

  const uploadProductImage = useCallback(async (id: number, file: File) => {
    if (token && !usingMockData) {
      const updated = await api.uploadImage(token, id, file)
      setProducts(prev => prev.map(p => p.id === id ? { ...p, image_url: updated.image_url } : p))
      return
    }
    const reader = new FileReader()
    const promise = new Promise<void>((resolve) => {
      reader.onload = () => {
        const url = reader.result as string
        localData.products = localData.products.map(p => p.id === id ? { ...p, image_url: url } : p)
        setProducts([...localData.products])
        resolve()
      }
      reader.onerror = () => resolve()
    })
    reader.readAsDataURL(file)
    return promise
  }, [token, usingMockData])

  const addSupplier = useCallback(async (s: { nom: string; telephone: string }) => {
    if (token && !usingMockData) {
      const created = await api.createFournisseur(token, s)
      setSuppliers(prev => [...prev, created])
      return
    }
    const newS = { ...s, id: localNextId.supplier++ } as Fournisseur
    localData.suppliers.push(newS)
    setSuppliers([...localData.suppliers])
  }, [token, usingMockData])

  const updateSupplier = useCallback(async (id: number, s: { nom?: string; telephone?: string }) => {
    if (token && !usingMockData) {
      const updated = await api.updateFournisseur(token, id, s)
      setSuppliers(prev => prev.map(f => f.id === id ? updated : f))
      return
    }
    localData.suppliers = localData.suppliers.map(f => f.id === id ? { ...f, ...s } : f)
    setSuppliers([...localData.suppliers])
  }, [token, usingMockData])

  const deleteSupplier = useCallback(async (id: number) => {
    if (token && !usingMockData) {
      await api.deleteFournisseur(token, id)
      setSuppliers(prev => prev.filter(s => s.id !== id))
      setProductSuppliers(prev => prev.filter(ps => ps.fournisseurId !== id))
      return
    }
    localData.suppliers = localData.suppliers.filter(s => s.id !== id)
    localData.productSuppliers = localData.productSuppliers.filter(ps => ps.fournisseurId !== id)
    setSuppliers([...localData.suppliers])
    setProductSuppliers([...localData.productSuppliers])
  }, [token, usingMockData])

  const addToCart = useCallback((prodId: number): string | null => {
    const prod = products.find(p => p.id === prodId)
    if (!prod) return 'Produit introuvable'
    const existing = cart.find(c => c.id === prodId)
    if (existing) {
      if (existing.qte >= prod.quantite_stock) return 'Stock insuffisant'
      setCart(prev => prev.map(c => c.id === prodId ? { ...c, qte: c.qte + 1 } : c))
    } else {
      if (prod.quantite_stock < 1) return 'Stock insuffisant'
      setCart(prev => [...prev, { id: prodId, nom: prod.nom, prix: prod.prix, qte: 1, maxQte: prod.quantite_stock }])
    }
    return null
  }, [products, cart])

  const updateQty = useCallback((prodId: number, delta: number) => {
    const prod = products.find(p => p.id === prodId)
    if (!prod) return
    setCart(prev => {
      const entry = prev.find(c => c.id === prodId)
      if (!entry) return prev
      const newQte = entry.qte + delta
      if (newQte < 1) return prev.filter(c => c.id !== prodId)
      if (newQte > prod.quantite_stock) return prev
      return prev.map(c => c.id === prodId ? { ...c, qte: newQte } : c)
    })
  }, [products])

  const checkout = useCallback(async () => {
    if (cart.length === 0) return
    if (token && !usingMockData) {
      const lignes = cart.map(c => ({ produit_id: c.id, quantite: c.qte }))
      await api.createFacture(token, lignes)
      setCart([])
      await refreshAll()
      return
    }
    const items = cart.map(c => {
      const prod = localData.products.find(p => p.id === c.id)
      if (prod) prod.quantite_stock -= c.qte
      return { nom: c.nom, qte: c.qte, pu: c.prix }
    })
    const total = items.reduce((s, i) => s + i.qte * i.pu, 0)
    localData.products = [...localData.products]
    localData.invoices.push({ id: localNextId.invoice++, date: new Date(), total, items })
    setProducts([...localData.products])
    setInvoices([...localData.invoices])
    setCart([])
  }, [cart, token, usingMockData, refreshAll])

  const linkSupplier = useCallback(async (produitId: number, fournisseurId: number, prix: number) => {
    if (token && !usingMockData) {
      await api.linkProduitFournisseur(token, produitId, { fournisseur_id: fournisseurId, prix_achat: prix })
    }
    setProductSuppliers(prev => {
      const exists = prev.find(ps => ps.produitId === produitId && ps.fournisseurId === fournisseurId)
      if (exists) return prev.map(ps => ps === exists ? { ...ps, prix } : ps)
      return [...prev, { produitId, fournisseurId, prix }]
    })
  }, [token, usingMockData])

  const updateConfig = useCallback(async (nom: string, adresse: string, telephone?: string) => {
    const data = { nom, adresse }
    if (telephone !== undefined) (data as any).telephone = telephone
    if (token && !usingMockData) {
      await api.updateConfig(token, data)
    }
    setConfig(c => ({ ...c, nom, adresse, telephone: telephone ?? c.telephone }))
  }, [token, usingMockData])

  return (
    <AppContext.Provider value={{
      products, suppliers, productSuppliers, invoices, cart, config, loading, error, usingMockData, lowStockProducts,
      refreshAll,
      addProduct, updateProduct, deleteProduct, uploadProductImage,
      addSupplier, updateSupplier, deleteSupplier,
      addToCart, updateQty, checkout,
      linkSupplier,
      updateConfig,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
