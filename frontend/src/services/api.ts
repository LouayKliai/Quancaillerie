const API_BASE = '/api'

function authHeaders(token: string | null): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`
  return headers
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token: string | null = null
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...authHeaders(token), ...options.headers },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Erreur réseau' }))
    throw new Error(err.message?.[0] || err.message || `Erreur ${res.status}`)
  }
  return res.json()
}

export const api = {
  login: (username: string, password: string) =>
    request<{ access_token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  getProduits: (token: string, search?: string) =>
    request<any[]>('/produits' + (search ? `?search=${encodeURIComponent(search)}` : ''), {}, token),

  getProduit: (token: string, id: number) =>
    request<any>(`/produits/${id}`, {}, token),

  createProduit: (token: string, data: any) =>
    request<any>('/produits', { method: 'POST', body: JSON.stringify(data) }, token),

  updateProduit: (token: string, id: number, data: any) =>
    request<any>(`/produits/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),

  deleteProduit: (token: string, id: number) =>
    request<void>(`/produits/${id}`, { method: 'DELETE' }, token),

  uploadImage: async (token: string, id: number, file: File) => {
    const fd = new FormData()
    fd.append('image', file)
    const res = await fetch(`${API_BASE}/produits/${id}/image`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: fd,
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Erreur upload' }))
      throw new Error(err.message?.[0] || err.message || `Erreur ${res.status}`)
    }
    return res.json()
  },

  getStockFaible: (token: string) =>
    request<any[]>('/produits/stock-faible', {}, token),

  getFournisseurs: (token: string) =>
    request<any[]>('/fournisseurs', {}, token),

  createFournisseur: (token: string, data: any) =>
    request<any>('/fournisseurs', { method: 'POST', body: JSON.stringify(data) }, token),

  updateFournisseur: (token: string, id: number, data: any) =>
    request<any>(`/fournisseurs/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),

  deleteFournisseur: (token: string, id: number) =>
    request<void>(`/fournisseurs/${id}`, { method: 'DELETE' }, token),

  getProduitFournisseurs: (token: string, produitId: number) =>
    request<any[]>(`/produits/${produitId}/fournisseurs`, {}, token),

  linkProduitFournisseur: (token: string, produitId: number, data: any) =>
    request<any>(`/produits/${produitId}/fournisseurs`, { method: 'POST', body: JSON.stringify(data) }, token),

  unlinkProduitFournisseur: (token: string, produitId: number, fournisseurId: number) =>
    request<void>(`/produits/${produitId}/fournisseurs/${fournisseurId}`, { method: 'DELETE' }, token),

  createFacture: (token: string, lignes: { produit_id: number; quantite: number }[]) =>
    request<any>('/factures', { method: 'POST', body: JSON.stringify({ lignes }) }, token),

  getFactures: (token: string) =>
    request<any[]>('/factures', {}, token),

  getFacture: (token: string, id: number) =>
    request<any>(`/factures/${id}`, {}, token),

  getRapportsProduitsPlusVendus: (token: string, date_debut?: string, date_fin?: string) =>
    request<any[]>('/rapports/produits-plus-vendus' +
      (date_debut && date_fin ? `?date_debut=${date_debut}&date_fin=${date_fin}` : ''), {}, token),

  getRapportsVentesParPeriode: (token: string, granularite: string = 'mois') =>
    request<any[]>(`/rapports/ventes-par-periode?granularite=${granularite}`, {}, token),

  getConfig: (token: string) =>
    request<any>('/config', {}, token),

  updateConfig: (token: string, data: any) =>
    request<any>('/config', { method: 'PUT', body: JSON.stringify(data) }, token),
}
