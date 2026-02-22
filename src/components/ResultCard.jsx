export default function ResultCard({ result, apiBase }) {
  if (!result) return null;

  const pct = Math.round((result.confidence || 0) * 100);
  const imgUrl = result.image_url ? `${apiBase}${result.image_url}` : null;

  return (
    <div className="card">
      <h2>Результат</h2>
      <div className="kpi">
        <div>
          <div className="kpiLabel">Класс</div>
          <div className="kpiValue">{result.label}</div>
        </div>
        <div>
          <div className="kpiLabel">Точность</div>
          <div className="kpiValue">{pct}%</div>
        </div>
      </div>

      {imgUrl && (
        <div className="preview">
          <img src={imgUrl} alt="uploaded" />
        </div>
      )}

      <h3>Рекомендации</h3>
      <ul>
        {result.recommendations?.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
