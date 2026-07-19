import { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Modal } from '../components/Modal'
import { downloadInvoicePDF } from '../services/pdf'

export function FacturesPage() {
  const { invoices, config } = useApp()
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const sorted = [...invoices].sort((a, b) => b.date.getTime() - a.date.getTime())
  const selected = selectedId ? invoices.find(i => i.id === selectedId) : null

  const formatDate = (d: Date) =>
    d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  const formatCurrency = (n: number) => n.toFixed(2).replace('.', ',') + ' DT'

  return (
    <div>
      <div className="screen-header"><h1>Historique des factures</h1></div>
      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Nombre d'articles</th><th>Total</th><th style={{ width: 100 }}></th></tr></thead>
            <tbody>
              {sorted.map(inv => {
                const totalItems = inv.items.reduce((s, i) => s + i.qte, 0)
                return (
                  <tr key={inv.id}>
                    <td style={{ color: 'var(--gray-500)', fontSize: '0.85rem' }}>{formatDate(inv.date)}</td>
                    <td className="tabular">{totalItems}</td>
                    <td className="tabular" style={{ fontWeight: 700 }}>{formatCurrency(inv.total)}</td>
                    <td style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => setSelectedId(inv.id)}>Voir détail</button>
                      <button className="btn btn-secondary btn-sm" onClick={() => downloadInvoicePDF(inv, config.nom, config.adresse, config.telephone)} title="Télécharger PDF">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal title="Détail de la facture" onClose={() => setSelectedId(null)}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn btn-primary btn-sm" onClick={() => downloadInvoicePDF(selected, config.nom, config.adresse, config.telephone)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, marginRight: 6 }}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Télécharger PDF
            </button>
          </div>
          <div style={{ textAlign: 'center', marginBottom: 16, borderBottom: '2px dashed var(--gray-200)', paddingBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8 }}>
              <img src="/product1.png" alt="" style={{ width: 36, height: 36, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--dark-green)' }}>QUINCAILLERIE {config.nom}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>MATÉRIAUX & ÉQUIPEMENTS</div>
                {config.adresse && <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{config.adresse}</div>}
              </div>
              <img src="/products.png" alt="" style={{ width: 36, height: 36, objectFit: 'contain' }} />
            </div>
            <div style={{ marginTop: 10, fontSize: '0.85rem', fontWeight: 600 }}>FACTURE N°: {selected.id}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Date: {formatDate(selected.date)}</div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>N°</th><th>Référence</th><th>Désignation</th><th style={{ textAlign: 'center' }}>Qté</th><th style={{ textAlign: 'right' }}>P.U</th><th style={{ textAlign: 'right' }}>Total</th></tr></thead>
              <tbody>
                {selected.items.map((item, i) => (
                  <tr key={i}>
                    <td className="tabular" style={{ textAlign: 'center' }}>0{i + 1}</td>
                    <td className="tabular" style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--gray-500)' }}>REF-{String(selected.id).padStart(3, '0')}{String(i + 1).padStart(2, '0')}</td>
                    <td>{item.nom}</td>
                    <td className="tabular" style={{ textAlign: 'center' }}>{item.qte}</td>
                    <td className="tabular" style={{ textAlign: 'right' }}>{item.pu.toFixed(3).replace('.', ',')}</td>
                    <td className="tabular" style={{ textAlign: 'right' }}>{(item.qte * item.pu).toFixed(3).replace('.', ',')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <div style={{ border: '2px solid var(--dark-green)', borderRadius: 8, minWidth: 160, overflow: 'hidden' }}>
              <div style={{ background: 'var(--dark-green)', color: 'white', padding: '6px 16px', fontSize: '0.75rem', fontWeight: 600, textAlign: 'center' }}>TOTAL À PAYER</div>
                    <div style={{ padding: '10px 16px', fontSize: '1.2rem', fontWeight: 700, textAlign: 'center', color: 'var(--gray-800)' }}>{formatCurrency(selected.total)}</div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
