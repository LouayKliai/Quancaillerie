import { useApp } from '../contexts/AppContext'
import { palettes, loadPalette, savePalette, applyPalette } from '../services/palettes'

export function ReglagesPage() {
  const { config, updateConfig } = useApp()
  const currentPalette = loadPalette()

  const handleSave = async () => {
    const nom = (document.getElementById('settings-name') as HTMLInputElement).value.trim()
    const adresse = (document.getElementById('settings-address') as HTMLInputElement).value.trim()
    const telephone = (document.getElementById('settings-phone') as HTMLInputElement).value.trim()
    if (!nom || !adresse) return
    await updateConfig(nom, adresse, telephone || undefined)
    alert('Paramètres enregistrés !')
  }

  const handlePalette = (name: string) => {
    savePalette(name)
    applyPalette(name)
  }

  return (
    <div>
      <div className="screen-header"><h1>Réglages</h1></div>
      <div className="card settings-card" style={{ marginBottom: 24 }}>
        <div className="card-title">Informations de la quincaillerie</div>
        <div className="form-group">
          <label>Nom de la quincaillerie</label>
          <input type="text" id="settings-name" defaultValue={config.nom} />
        </div>
        <div className="form-group">
          <label>Adresse</label>
          <input type="text" id="settings-address" defaultValue={config.adresse} />
        </div>
        <div className="form-group">
          <label>Numéro de téléphone</label>
          <input type="tel" id="settings-phone" defaultValue={config.telephone} placeholder="Ex: +216 99 999 999" />
        </div>
        <button className="btn btn-primary" onClick={handleSave}>Enregistrer</button>
      </div>

      <div className="card settings-card">
        <div className="card-title">Palette de couleurs</div>
        <div className="palette-grid">
          {palettes.map(p => {
            const active = p.name === currentPalette
            return (
              <button
                key={p.name}
                className={`palette-card${active ? ' active' : ''}`}
                onClick={() => handlePalette(p.name)}
              >
                <div className="palette-swatches">
                  {Object.entries(p.colors).slice(0, 4).map(([key, val]) => (
                    <span key={key} className="palette-swatch" style={{ background: val }} />
                  ))}
                </div>
                <div className="palette-label">{p.label}</div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
