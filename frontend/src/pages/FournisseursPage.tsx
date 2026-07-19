import { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Modal } from '../components/Modal'
import type { Fournisseur } from '../types'

export function FournisseursPage() {
  const { suppliers, products, productSuppliers, addSupplier, updateSupplier, deleteSupplier, linkSupplier } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Fournisseur | null>(null)
  const [showAssocModal, setShowAssocModal] = useState(false)
  const [form, setForm] = useState({ nom: '', telephone: '' })
  const [assoc, setAssoc] = useState({ produitId: '', fournisseurId: '', prix: '' })
  const [comparisonProdId, setComparisonProdId] = useState('')
  const [saving, setSaving] = useState(false)

  const openAdd = () => {
    setEditing(null)
    setForm({ nom: '', telephone: '' })
    setShowModal(true)
  }

  const openEdit = (s: Fournisseur) => {
    setEditing(s)
    setForm({ nom: s.nom, telephone: s.telephone })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.nom || !form.telephone) return
    setSaving(true)
    if (editing) {
      await updateSupplier(editing.id, { nom: form.nom, telephone: form.telephone })
    } else {
      await addSupplier({ nom: form.nom, telephone: form.telephone })
    }
    setForm({ nom: '', telephone: '' })
    setShowModal(false)
    setSaving(false)
  }

  const handleAssoc = async () => {
    if (!assoc.produitId || !assoc.fournisseurId || !assoc.prix) return
    setSaving(true)
    await linkSupplier(parseInt(assoc.produitId), parseInt(assoc.fournisseurId), parseFloat(assoc.prix))
    setAssoc({ produitId: '', fournisseurId: '', prix: '' })
    setShowAssocModal(false)
    setSaving(false)
  }

  const comparisonLinks = comparisonProdId
    ? productSuppliers
        .filter(ps => ps.produitId === parseInt(comparisonProdId))
        .sort((a, b) => a.prix - b.prix)
    : []

  return (
    <div>
      <div className="screen-header">
        <h1>Fournisseurs</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Ajouter un fournisseur
        </button>
      </div>

      <div className="card" style={{ padding: 0, marginBottom: 18 }}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Nom</th><th>Téléphone</th><th style={{ width: 120 }}></th></tr></thead>
            <tbody>
              {suppliers.map(s => (
                <tr key={s.id}>
                  <td>
                    <div className="fournisseur-row">
                      <div className="favatar">{s.nom.charAt(0)}</div>
                      <strong>{s.nom}</strong>
                    </div>
                  </td>
                  <td style={{ color: 'var(--gray-500)' }}>{s.telephone}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon" onClick={() => openEdit(s)} title="Modifier">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button className="btn-icon" onClick={async () => { if (confirm('Supprimer ce fournisseur ?')) await deleteSupplier(s.id) }} title="Supprimer">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                          <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Comparateur de prix fournisseurs</div>
        <div className="form-group comparison-select">
          <select value={comparisonProdId} onChange={e => setComparisonProdId(e.target.value)}>
            <option value="">Sélectionner un produit...</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Fournisseur</th><th>Prix d'achat</th><th></th></tr></thead>
            <tbody>
              {!comparisonProdId ? (
                <tr><td colSpan={3} style={{ textAlign: 'center', color: 'var(--gray-400)', padding: 20 }}>Sélectionnez un produit pour voir les prix</td></tr>
              ) : comparisonLinks.length === 0 ? (
                <tr><td colSpan={3} style={{ textAlign: 'center', color: 'var(--gray-400)', padding: 20 }}>Aucun fournisseur associé à ce produit</td></tr>
              ) : comparisonLinks.map((ps, i) => {
                const fourn = suppliers.find(s => s.id === ps.fournisseurId)
                return (
                  <tr key={`${ps.produitId}-${ps.fournisseurId}`}>
                    <td>{fourn ? fourn.nom : 'Inconnu'}</td>
                    <td className="tabular" style={{ fontWeight: 600 }}>{ps.prix.toFixed(2).replace('.', ',')} DT</td>
                    <td>{i === 0 ? <span className="meilleur-prix">Meilleur prix</span> : ''}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 16 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAssocModal(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Associer un produit à un fournisseur
          </button>
        </div>
      </div>

      {showModal && (
        <Modal title={editing ? 'Modifier le fournisseur' : 'Ajouter un fournisseur'} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Nom du fournisseur</label>
            <input type="text" placeholder="Ex: OutilsPro Distribution" required value={form.nom} onChange={e => setForm(f => ({ ...f, nom: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Téléphone</label>
            <input type="tel" placeholder="06 12 34 56 78" required value={form.telephone} onChange={e => setForm(f => ({ ...f, telephone: e.target.value }))} />
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{editing ? 'Enregistrer' : 'Ajouter'}</button>
          </div>
        </Modal>
      )}

      {showAssocModal && (
        <Modal title="Associer un produit à un fournisseur" onClose={() => setShowAssocModal(false)}>
          <div className="form-group">
            <label>Produit</label>
            <select value={assoc.produitId} onChange={e => setAssoc(a => ({ ...a, produitId: e.target.value }))}>
              <option value="">Sélectionner...</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Fournisseur</label>
            <select value={assoc.fournisseurId} onChange={e => setAssoc(a => ({ ...a, fournisseurId: e.target.value }))}>
              <option value="">Sélectionner...</option>
              {suppliers.map(s => <option key={s.id} value={s.id}>{s.nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Prix d'achat (DT)</label>
            <input type="number" placeholder="52.00" step="0.01" min="0" value={assoc.prix} onChange={e => setAssoc(a => ({ ...a, prix: e.target.value }))} />
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setShowAssocModal(false)}>Annuler</button>
            <button className="btn btn-primary" onClick={handleAssoc} disabled={saving}>Ajouter</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
