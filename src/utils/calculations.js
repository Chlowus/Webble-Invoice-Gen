/**
 * Computes subtotal, discount, VAT, and grand total from invoice data.
 */
export function calculateTotals(invoice) {
  const subtotal = invoice.lineItems.reduce((sum, item) => {
    const qty = parseFloat(item.quantity) || 0;
    const price = parseFloat(item.unitPrice) || 0;
    return sum + qty * price;
  }, 0);

  const discountPct = parseFloat(invoice.discountPercentage) || 0;
  const vatPct = parseFloat(invoice.vatPercentage) || 0;

  const discountAmount = (subtotal * discountPct) / 100;
  const afterDiscount = subtotal - discountAmount;
  const vatAmount = (afterDiscount * vatPct) / 100;
  const grandTotal = afterDiscount + vatAmount;

  return { subtotal, discountAmount, afterDiscount, vatAmount, grandTotal };
}
