// South African Rand: R 1,250.00
export function formatCurrency(amount) {
  const num = parseFloat(amount) || 0;
  return 'R ' + num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// YYYY-MM-DD → DD/MM/YYYY
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}
