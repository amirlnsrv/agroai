import { useMemo, useState } from 'react'

export default function UploadCard({ onAnalyze }) {
  const [file, setFile] = useState(null)
  const [culture, setCulture] = useState('universal')
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])

  return (
    <div className="card">
      <h2>Загрузка фото</h2>
      <p className="muted">Сфотографируйте лист/растение при хорошем освещении и загрузите сюда.</p>

      <div className="row">
        <label className="label">Культура</label>
        <select value={culture} onChange={(e) => setCulture(e.target.value)}>
          <option value="universal">Универсально</option>
          <option value="tomato">Томат</option>
          <option value="cucumber">Огурец</option>
          <option value="potato">Картофель</option>
        </select>
      </div>

      <div className="row">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
      </div>

      {previewUrl && (
        <div className="preview">
          <img src={previewUrl} alt="preview" />
        </div>
      )}

      <button
        className="btn"
        disabled={!file}
        onClick={() => onAnalyze({ file, culture: culture === 'universal' ? '' : culture })}
      >
        Анализировать
      </button>
    </div>
  )
}
