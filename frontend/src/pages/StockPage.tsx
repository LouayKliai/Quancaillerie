import { useEffect, useRef, useState } from 'react'
import Chart from 'chart.js/auto'
import { useApp } from '../contexts/AppContext'

export function StockPage() {
  const { products } = useApp()
  const [filterLow, setFilterLow] = useState(false)
  const donutRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  const lowCount = products.filter(p => p.quantite_stock <= p.seuil_minimal).length

  const items = filterLow
    ? products.filter(p => p.quantite_stock <= p.seuil_minimal)
    : [...products].sort((a, b) => {
        const aLow = a.quantite_stock <= a.seuil_minimal ? 0 : 1
        const bLow = b.quantite_stock <= b.seuil_minimal ? 0 : 1
        return aLow - bLow
      })

  useEffect(() => {
    if (!donutRef.current) return
    if (chartRef.current) chartRef.current.destroy()
    chartRef.current = new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Stock faible', 'OK'],
        datasets: [{
          data: [lowCount, products.length - lowCount],
          backgroundColor: ['#E5484D', '#95D5B2'],
          borderWidth: 0
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { display: false } } }
    })
    return () => { chartRef.current?.destroy() }
  }, [products, lowCount])

  return (
    <div>
      <div className="screen-header"><h1>Stock</h1></div>
      <div className="card" style={{ marginBottom: 18 }}>
        <div className="stock-summary">
          <div className="donut-wrap"><canvas ref={donutRef} /></div>
          <div className="ds-text">
            <strong>{lowCount}</strong> produits en stock faible sur <strong>{products.length}</strong> au total<br />
            <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>Les produits sous le seuil minimal sont signalés en rouge</span>
          </div>
        </div>
      </div>
      <div className="stock-toggle">
        <button className={!filterLow ? 'active' : ''} onClick={() => setFilterLow(false)}>Tous les produits</button>
        <button className={filterLow ? 'active' : ''} onClick={() => setFilterLow(true)}>Stock faible uniquement</button>
      </div>
      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th style={{ width: 50 }}></th><th>Nom</th><th>Quantité en stock</th><th>Seuil minimal</th><th>Statut</th></tr>
            </thead>
            <tbody>
              {items.map(p => {
                const low = p.quantite_stock <= p.seuil_minimal
                return (
                  <tr key={p.id}>
                    <td><div className="stock-img">{p.emoji || '📦'}</div></td>
                    <td><strong>{p.nom}</strong></td>
                    <td className="tabular">{p.quantite_stock}</td>
                    <td className="tabular">{p.seuil_minimal}</td>
                    <td><span className={`badge ${low ? 'badge-red' : 'badge-green'}`}>{low ? 'Stock faible' : 'OK'}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
