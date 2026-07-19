import { useState } from 'react'
import { useApp } from '../contexts/AppContext'

export function CaissePage() {
  const { products, cart, addToCart, updateQty, checkout } = useApp()
  const [search, setSearch] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const filtered = products.filter(p =>
    p.nom.toLowerCase().includes(search.toLowerCase())
  )

  const handleAddToCart = (prodId: number) => {
    setError(null)
    const err = addToCart(prodId)
    if (err) setError(err)
  }

  const total = cart.reduce((s, c) => s + c.qte * c.prix, 0)

  const handleCheckout = async () => {
    setSaving(true)
    try {
      await checkout()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la création de la facture')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="caisse-layout">
      <div className="caisse-products">
        <div className="screen-header"><h1>Caisse</h1></div>
        <div className="search-bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Rechercher un produit..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {error && <div style={{ color: 'var(--red)', fontSize: '0.85rem', marginBottom: 12 }}>{error}</div>}
        <div className="product-grid">
          {filtered.map(p => (
            <button key={p.id} className="product-card" onClick={() => handleAddToCart(p.id)} disabled={p.quantite_stock === 0}>
              <div className="thumb">{p.image_url ? <img src={p.image_url} alt={p.nom} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }} /> : (p.emoji || '📦')}</div>
              <div className="pname">{p.nom}</div>
              <div className="pprice tabular">{p.prix.toFixed(2).replace('.', ',')} DT</div>
            </button>
          ))}
        </div>
      </div>

      <div className="caisse-cart">
        <div className="caisse-cart-header">
          <h3>Panier</h3>
          <span id="cart-count">{cart.length} article{cart.length > 1 ? 's' : ''}</span>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--gray-400)', fontSize: '0.9rem' }}>
              Panier vide<br /><small>Cliquez sur un produit pour ajouter</small>
            </div>
          ) : (
            cart.map(c => (
              <div key={c.id} className="cart-item">
                <div className="cinfo">
                  <div className="cname">{c.nom}</div>
                  <div className="cunit">{c.prix.toFixed(2).replace('.', ',')} DT / pièce</div>
                </div>
                <div className="stepper">
                  <button onClick={() => updateQty(c.id, -1)}>−</button>
                  <span>{c.qte}</span>
                  <button onClick={() => updateQty(c.id, 1)}>+</button>
                </div>
                <div className="csubtotal tabular">{(c.qte * c.prix).toFixed(2).replace('.', ',')} <small>DT</small></div>
              </div>
            ))
          )}
        </div>
        <div className="caisse-cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <span className="total-value tabular">{total.toFixed(2).replace('.', ',')} DT</span>
          </div>
          <button className="btn-checkout" disabled={cart.length === 0 || saving} onClick={handleCheckout}>{saving ? 'Création...' : 'Valider la vente'}</button>
        </div>
      </div>
    </div>
  )
}
