export default function HistoryCard({ items, onRefresh, onClear, apiBase }) {
  return (
    <div className="card">
      <div className="between">
        <h2>История (последние)</h2>
        <div className="actions">
          <button className="btnGhost" onClick={onRefresh}>Обновить</button>
          <button className="btnDanger" onClick={onClear}>Очистить</button>
        </div>
      </div>

      {(!items || items.length === 0) ? (
        <p className="muted">Пока пусто. Сделайте первый анализ 🙂</p>
      ) : (
        <div className="history">
          {items.map((it) => (
            <div key={it.id} className="historyItem">
              <div className="thumb">
                {it.image_url ? <img src={`${apiBase}${it.image_url}`} alt="thumb" /> : null}
              </div>
              <div className="historyText">
                <div className="historyTop">
                  <b>{it.label}</b>
                  <span className="muted">{Math.round((it.confidence || 0) * 100)}%</span>
                </div>
                <div className="muted">{it.created_at}{it.culture ? ` · ${it.culture}` : ''}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
