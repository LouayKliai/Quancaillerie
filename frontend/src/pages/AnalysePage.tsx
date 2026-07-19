import { useRef, useEffect } from 'react'
import Chart from 'chart.js/auto'
import { useApp } from '../contexts/AppContext'

export function AnalysePage() {
  const { products, invoices } = useApp()
  const barRef = useRef<HTMLCanvasElement>(null)
  const barChartRef = useRef<Chart | null>(null)
  const stockBarRef = useRef<HTMLCanvasElement>(null)
  const stockBarChartRef = useRef<Chart | null>(null)
  const lineRef = useRef<HTMLCanvasElement>(null)
  const lineChartRef = useRef<Chart | null>(null)

  const stats = {
    ca: invoices.reduce((s, inv) => s + inv.total, 0),
    factures: invoices.length,
    nbProduits: products.length,
    stockFaible: products.filter(p => p.quantite_stock <= p.seuil_minimal).length,
  }

  useEffect(() => {
    if (!barRef.current) return

    const sales: Record<string, number> = {}
    invoices.forEach(inv => {
      inv.items.forEach(item => {
        sales[item.nom] = (sales[item.nom] || 0) + item.qte
      })
    })
    const sorted = Object.entries(sales).sort((a, b) => b[1] - a[1]).slice(0, 8)

    if (barChartRef.current) barChartRef.current.destroy()
    barChartRef.current = new Chart(barRef.current, {
      type: 'bar',
      data: {
        labels: sorted.map(s => s[0]),
        datasets: [{
          data: sorted.map(s => s[1]),
          backgroundColor: '#2D6A4F',
          borderRadius: 4,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 11 } } },
          x: { grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 45 } }
        }
      }
    })

    return () => { barChartRef.current?.destroy() }
  }, [invoices])

  useEffect(() => {
    if (!stockBarRef.current) return

    const sorted = [...products].sort((a, b) => a.quantite_stock - b.quantite_stock).slice(0, 15)

    if (stockBarChartRef.current) stockBarChartRef.current.destroy()
    stockBarChartRef.current = new Chart(stockBarRef.current, {
      type: 'bar',
      data: {
        labels: sorted.map(p => p.nom),
        datasets: [{
          data: sorted.map(p => p.quantite_stock),
          backgroundColor: sorted.map(p => p.quantite_stock <= p.seuil_minimal ? '#E5484D' : '#52B788'),
          borderRadius: 4,
          borderSkipped: false,
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { font: { size: 10 }, stepSize: 1 } },
          y: { grid: { display: false }, ticks: { font: { size: 9 } } }
        }
      }
    })
    return () => { stockBarChartRef.current?.destroy() }
  }, [products])

  useEffect(() => {
    if (!lineRef.current) return
    const daySales: Record<string, number> = {}
    invoices.forEach(inv => {
      const key = inv.date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
      daySales[key] = (daySales[key] || 0) + inv.total
    })
    const entries = Object.entries(daySales).slice(-14)

    if (lineChartRef.current) lineChartRef.current.destroy()
    lineChartRef.current = new Chart(lineRef.current, {
      type: 'line',
      data: {
        labels: entries.map(e => e[0]),
        datasets: [{
          data: entries.map(e => e[1]),
          borderColor: '#2D6A4F',
          backgroundColor: 'rgba(45,106,79,0.08)',
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#2D6A4F',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 11 }, callback: v => v + ' DT' } },
          x: { grid: { display: false }, ticks: { font: { size: 10 } } }
        }
      }
    })
    return () => { lineChartRef.current?.destroy() }
  }, [invoices])

  const formatCurrency = (n: number) => n.toFixed(2).replace('.', ',') + ' DT'

  return (
    <div>
      <div className="screen-header">
        <h1>Analyse</h1>
        <span style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>Aperçu du mois en cours</span>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="icon-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div className="info">
            <div className="label">Chiffre d'affaires total</div>
            <div className="value tabular">{formatCurrency(stats.ca)}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="icon-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div className="info">
            <div className="label">Nombre de factures</div>
            <div className="value tabular">{stats.factures}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="icon-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="info">
            <div className="label">Nb des produits</div>
            <div className="value tabular">{stats.nbProduits}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="icon-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div className="info">
            <div className="label">Produits en alerte stock</div>
            <div className="value tabular">{stats.stockFaible}</div>
          </div>
        </div>
      </div>

      <div className="chart-row">
        <div className="card">
          <div className="card-title">Produits les plus vendus</div>
          <div style={{ height: 280 }}><canvas ref={barRef} /></div>
        </div>
        <div className="card">
          <div className="card-title">Stock par produit</div>
          <div style={{ height: 320 }}><canvas ref={stockBarRef} /></div>
        </div>
      </div>

      <div className="chart-full card">
        <div className="card-title">Ventes par période</div>
        <div style={{ height: 200 }}><canvas ref={lineRef} /></div>
      </div>
    </div>
  )
}
