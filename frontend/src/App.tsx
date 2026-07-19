import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/Layout'
import { LoginPage } from './pages/LoginPage'
import { AnalysePage } from './pages/AnalysePage'
import { CaissePage } from './pages/CaissePage'
import { ProduitsPage } from './pages/ProduitsPage'
import { StockPage } from './pages/StockPage'
import { FournisseursPage } from './pages/FournisseursPage'
import { FacturesPage } from './pages/FacturesPage'
import { ReglagesPage } from './pages/ReglagesPage'
import { loadPalette, applyPalette } from './services/palettes'

export default function App() {
  useEffect(() => { applyPalette(loadPalette()) }, [])
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/analyse" replace />} />
        <Route path="analyse" element={<AnalysePage />} />
        <Route path="caisse" element={<CaissePage />} />
        <Route path="produits" element={<ProduitsPage />} />
        <Route path="stock" element={<StockPage />} />
        <Route path="fournisseurs" element={<FournisseursPage />} />
        <Route path="factures" element={<FacturesPage />} />
        <Route path="reglages" element={<ReglagesPage />} />
      </Route>
    </Routes>
  )
}
