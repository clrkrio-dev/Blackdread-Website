export function peso(amount) {
  return '₱' + Number(amount || 0).toLocaleString('en-PH');
}

export function stockTone(stock) {
  if (stock <= 0) return 'danger';
  if (stock < 5) return 'warn';
  return undefined;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' });
}
