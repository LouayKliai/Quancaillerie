import { useState, useRef } from 'react'
import { useApp } from '../contexts/AppContext'
import { Modal } from '../components/Modal'
import type { Produit } from '../types'

export function ProduitsPage() {
  const { products, addProduct, updateProduct, deleteProduct, uploadProductImage } = useApp()
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ nom: '', description: '', prix: '', quantite_stock: '', seuil_minimal: '' })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const filtered = products.filter(p =>
    p.nom.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => {
    setEditingId(null)
    setForm({ nom: '', description: '', prix: '', quantite_stock: '', seuil_minimal: '10' })
    setImageFile(null)
    setImagePreview(null)
    setShowModal(true)
  }

  const openEdit = (p: Produit) => {
    setEditingId(p.id)
    setForm({ nom: p.nom, description: p.description, prix: String(p.prix), quantite_stock: String(p.quantite_stock), seuil_minimal: String(p.seuil_minimal) })
    setImageFile(null)
    setImagePreview(null)
    setShowModal(true)
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    const reader = new FileReader()
    reader.onload = () => setImagePreview(reader.result as string)
    reader.readAsDataURL(file)
  }

  const handleSave = async () => {
    if (!form.nom || !form.prix) return
    setSaving(true)
    const data = {
      nom: form.nom,
      description: form.description,
      prix: parseFloat(form.prix),
      quantite_stock: parseInt(form.quantite_stock) || 0,
      seuil_minimal: parseInt(form.seuil_minimal) || 0,
    }
    try {
      if (editingId) {
        await updateProduct(editingId, data)
        if (imageFile) await uploadProductImage(editingId, imageFile)
      } else {
        const id = await addProduct(data as Partial<Produit>)
        if (imageFile) await uploadProductImage(id, imageFile)
      }
      setShowModal(false)
    } catch (err) {
      alert("Erreur lors de l'enregistrement : " + (err instanceof Error ? err.message : 'Erreur inconnue'))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm('Supprimer ce produit ?')) await deleteProduct(id)
  }

  return (
    <div>
      <div className="screen-header">
        <h1>Produits</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Ajouter un produit
        </button>
      </div>

      <div style={{ marginBottom: 18, maxWidth: 320 }}>
        <div className="topbar-search" style={{ maxWidth: '100%' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Rechercher un produit..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="produits-grid">
        {filtered.map(p => {
          const lowStock = p.quantite_stock <= p.seuil_minimal
          return (
            <div key={p.id} className="produit-card">
              <div className="pthumb">
                {p.image_url
                  ? <img src={p.image_url} alt={p.nom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : (p.emoji || '📦')}
              </div>
              <div className="pname">{p.nom}</div>
              <div className="pprice tabular">{p.prix.toFixed(2).replace('.', ',')} DT</div>
              <span className={`badge ${lowStock ? 'badge-red' : 'badge-green'}`}>
                {lowStock ? 'Stock faible' : 'En stock'}
              </span>
              <div className="pactions">
                <button onClick={() => openEdit(p)} title="Modifier">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button onClick={() => handleDelete(p.id)} title="Supprimer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {showModal && (
        <Modal title={editingId ? 'Modifier le produit' : 'Ajouter un produit'} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Nom du produit</label>
            <input type="text" placeholder="Ex: Perceuse sans fil Bosch" value={form.nom} onChange={e => setForm(f => ({ ...f, nom: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Description du produit..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Prix de vente (DT)</label>
            <input type="number" placeholder="89.90" step="0.01" min="0" value={form.prix} onChange={e => setForm(f => ({ ...f, prix: e.target.value }))} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div className="form-group">
              <label>Quantité en stock</label>
              <input type="number" placeholder="12" min="0" value={form.quantite_stock} onChange={e => setForm(f => ({ ...f, quantite_stock: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label>Seuil minimal</label>
              <input type="number" placeholder="5" min="0" value={form.seuil_minimal} onChange={e => setForm(f => ({ ...f, seuil_minimal: e.target.value }))} />
            </div>
          </div>
          <div className="form-group">
            <label>Image du produit</label>
            <div className="image-upload" onClick={() => fileRef.current?.click()}>
              {imagePreview
                ? <img src={imagePreview} alt="Aperçu" />
                : <span>+ Ajouter une image</span>}
            </div>
            {imagePreview && (
              <button className="btn btn-secondary" style={{ marginTop: 8, fontSize: '0.85rem', padding: '6px 12px' }} onClick={() => { setImageFile(null); setImagePreview(null); if (fileRef.current) fileRef.current.value = '' }}>
                Supprimer l'image
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageSelect} />
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Enregistrement...' : editingId ? 'Enregistrer' : 'Ajouter le produit'}</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
