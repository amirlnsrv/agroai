const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

export async function predict({ file, culture }) {
  const fd = new FormData();
  fd.append('file', file);
  if (culture) fd.append('culture', culture);

  const res = await fetch(`${API_BASE}/predict?culture=${encodeURIComponent(culture || '')}`, {
    method: 'POST',
    body: fd
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Ошибка запроса');
  }
  return res.json();
}

export async function getHistory(limit = 10) {
  const res = await fetch(`${API_BASE}/history?limit=${limit}`);
  if (!res.ok) throw new Error('Не удалось загрузить историю');
  return res.json();
}

export async function clearHistory() {
  const res = await fetch(`${API_BASE}/history`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Не удалось очистить историю');
  return res.json();
}
