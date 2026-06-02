import { useState, useCallback } from 'react';
import { calculateTotals } from '../utils/calculations';

const today = new Date().toISOString().split('T')[0];
const thirtyDaysOut = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];

const INITIAL = {
  business: { name: '', logo: null, address: '', email: '', phone: '' },
  client: { name: '', address: '', email: '' },
  number: 'INV-001',
  date: today,
  dueDate: thirtyDaysOut,
  lineItems: [{ id: 1, description: '', quantity: 1, unitPrice: '' }],
  vatPercentage: 15,
  discountPercentage: 0,
  notes: '',
  payment: {
    bankName: '',
    accountName: '',
    accountNumber: '',
    branchCode: '',
    reference: '',
  },
};

export function useInvoice() {
  const [invoice, setInvoice] = useState(INITIAL);

  const updateBusiness = useCallback((field, value) =>
    setInvoice(p => ({ ...p, business: { ...p.business, [field]: value } })), []);

  const updateClient = useCallback((field, value) =>
    setInvoice(p => ({ ...p, client: { ...p.client, [field]: value } })), []);

  // Update a top-level field (number, date, dueDate, vatPercentage, etc.)
  const updateField = useCallback((field, value) =>
    setInvoice(p => ({ ...p, [field]: value })), []);

  const addLineItem = useCallback(() =>
    setInvoice(p => ({
      ...p,
      lineItems: [...p.lineItems, { id: Date.now(), description: '', quantity: 1, unitPrice: '' }],
    })), []);

  const updateLineItem = useCallback((id, field, value) =>
    setInvoice(p => ({
      ...p,
      lineItems: p.lineItems.map(item => item.id === id ? { ...item, [field]: value } : item),
    })), []);

  const removeLineItem = useCallback((id) =>
    setInvoice(p => ({ ...p, lineItems: p.lineItems.filter(item => item.id !== id) })), []);

  const updatePayment = useCallback((field, value) =>
    setInvoice(p => ({ ...p, payment: { ...p.payment, [field]: value } })), []);

  return {
    invoice,
    totals: calculateTotals(invoice),
    updateBusiness,
    updateClient,
    updateField,
    addLineItem,
    updateLineItem,
    removeLineItem,
    updatePayment,
  };
}
