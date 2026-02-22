import { useEffect, useMemo, useState } from 'react'
import UploadCard from './components/UploadCard.jsx'
import ResultCard from './components/ResultCard.jsx'
import HistoryCard from './components/HistoryCard.jsx'
import { predict, getHistory, clearHistory } from './api'

export default function App() {
  const apiBase = useMemo(() => import.meta.env.VITE_API_BASE || 'http://localhost:8000', [])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')

  async function refreshHistory() {
    try {
      const data = await getHistory(10)
      setHistory(data.items || [])
    } catch (e) {
      // history is non-critical
      console.warn(e)
    }
  }

  useEffect(() => {
    refreshHistory()
  }, [])

  async function onAnalyze({ file, culture }) {
    setError('')
    setLoading(true)
    setResult(null)
    try {
      const data = await predict({ file, culture })
      setResult(data)
      await refreshHistory()
    } catch (e) {
      setError(e?.message || 'Ошибка')
    } finally {
      setLoading(false)
    }
  }

  async function onClear() {
    setError('')
    try {
      await clearHistory()
      await refreshHistory()
      setResult(null)
    } catch (e) {
      setError(e?.message || 'Ошибка')
    }
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>AgroAI Web</h1>
          <p className="muted">Веб-платформа с AI для диагностики растений по фото и рекомендаций.</p>
        </div>
      </header>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="grid">
        <div>
          <UploadCard onAnalyze={onAnalyze} />
          {loading && <div className="card"><p>Анализируем…</p></div>}
          {!loading && <ResultCard result={result} apiBase={apiBase} />}
        </div>

        <div>
          <HistoryCard items={history} onRefresh={refreshHistory} onClear={onClear} apiBase={apiBase} />
          <div className="card">
            <h2>Для презентации</h2>
            <ol>
              <li><b>Проблема:</b> фермеру сложно быстро понять причину ухудшения листьев.</li>
              <li><b>Решение:</b> веб-сервис: фото → диагностика → рекомендации.</li>
              <li><b>Технологии:</b> React + FastAPI + модуль AI (готов к замене на ML-модель).</li>
              <li><b>Экономический эффект:</b> меньше потерь урожая, быстрее реакция, меньше затрат на консультации.</li>
              <li><b>Потенциал:</b> обучение на локальном датасете, поддержка кыргыз/рус, офлайн-режим.</li>
            </ol>
          </div>
        </div>
      </div>

      <footer className="footer muted">
        © 2026 TYNYM
      </footer>
    </div>
  )
}
