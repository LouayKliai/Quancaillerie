import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { Facture } from '../types'

export function downloadInvoicePDF(invoice: Facture, storeName: string, storeAddress: string, storePhone?: string) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pw = doc.internal.pageSize.getWidth()
  const ph = doc.internal.pageSize.getHeight()
  const m = 5

  doc.setDrawColor(200)
  doc.setLineWidth(0.5)
  doc.roundedRect(m, m, pw - 2 * m, ph - 2 * m, 3, 3)
  doc.roundedRect(m + 3, m + 3, pw - 2 * m - 6, ph - 2 * m - 6, 2, 2)

  try {
    doc.addImage('/product1.png', 'PNG', m + 6, 18, 22, 22)
  } catch {}
  try {
    doc.addImage('/products.png', 'PNG', pw - m - 6 - 22, 18, 22, 22)
  } catch {}

  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text(`QUINCAILLERIE ${storeName}`, pw / 2, 32, { align: 'center' })

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text('MATÉRIAUX & ÉQUIPEMENTS', pw / 2, 39, { align: 'center' })

  if (storeAddress) {
    doc.setFontSize(8)
    doc.setTextColor(100)
    doc.text(storeAddress, pw / 2, 46, { align: 'center' })
  }
  if (storePhone) {
    doc.setFontSize(8)
    doc.setTextColor(100)
    doc.text(`Tél: ${storePhone}`, pw / 2, 51, { align: 'center' })
  }
  doc.setTextColor(0)

  const dateStr = invoice.date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })

  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(`FACTURE N°: ${invoice.id}`, m + 6, 65)

  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text(`Date: ${dateStr}`, m + 6, 71)

  const rows = invoice.items.map((item, i) => [
    `0${i + 1}`.slice(-2),
    `REF-${String(invoice.id).padStart(3, '0')}${String(i + 1).padStart(2, '0')}`,
    item.nom,
    item.qte,
    `${item.pu.toFixed(3).replace('.', ',')}`,
    `${(item.qte * item.pu).toFixed(3).replace('.', ',')}`,
  ])

  autoTable(doc, {
    startY: 78,
    head: [['N°', 'Référence', 'Désignation', 'Qté', 'P.U', 'Total']],
    body: rows,
    theme: 'grid',
    headStyles: { fillColor: [27, 67, 50], textColor: 255, fontSize: 9, fontStyle: 'bold', halign: 'center' },
    bodyStyles: { fontSize: 8 },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      1: { cellWidth: 24, halign: 'center' },
      2: { cellWidth: 'auto' },
      3: { cellWidth: 14, halign: 'center' },
      4: { cellWidth: 24, halign: 'right' },
      5: { cellWidth: 24, halign: 'right' },
    },
  })

  const finalY = (doc as any).lastAutoTable.finalY + 10

  const boxX = pw - m - 6 - 60
  const boxW = 60
  const boxH = 22
  doc.setDrawColor(27, 67, 50)
  doc.setLineWidth(0.8)
  doc.roundedRect(boxX, finalY, boxW, boxH, 2, 2)
  doc.setFillColor(27, 67, 50)
  doc.roundedRect(boxX, finalY, boxW, 8, 2, 2, 'F')
  doc.setTextColor(255)
  doc.setFontSize(7)
  doc.setFont('helvetica', 'bold')
  doc.text('TOTAL À PAYER', boxX + boxW / 2, finalY + 5.5, { align: 'center' })
  doc.setTextColor(0)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(`${invoice.total.toFixed(3).replace('.', ',')} DT`, boxX + boxW / 2, finalY + 17, { align: 'center' })

  doc.save(`facture-${invoice.id}.pdf`)
}
