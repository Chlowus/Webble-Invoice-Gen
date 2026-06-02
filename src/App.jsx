import { useState } from 'react';
import { useInvoice } from './hooks/useInvoice';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import { downloadInvoicePDF } from './utils/pdfGenerator';
import './App.css';

function validate(invoice) {
  const errors = [];
  if (!invoice.business.name.trim()) errors.push('Business name is required');
  if (!invoice.client.name.trim()) errors.push('Client name is required');
  if (!invoice.number.trim()) errors.push('Invoice number is required');
  if (!invoice.date) errors.push('Invoice date is required');
  if (!invoice.dueDate) errors.push('Due date is required');
  return errors;
}

export default function App() {
  const { invoice, totals, ...handlers } = useInvoice();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleDownload = async () => {
    const errs = validate(invoice);
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    setLoading(true);
    try {
      await downloadInvoicePDF('invoice-preview', invoice.number);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Could not generate PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <span className="app-header-icon">&#128196;</span>
        <h1>Webble SA &mdash; Invoice Generator</h1>
      </header>

      <div className="app-body">
        {/* Left: form panel */}
        <aside className="form-panel">
          <InvoiceForm invoice={invoice} totals={totals} {...handlers} />
        </aside>

        {/* Right: live preview + download */}
        <main className="preview-panel">
          <div className="preview-toolbar">
            <span className="toolbar-label">Live Preview</span>
            <div className="toolbar-right">
              {errors.length > 0 && (
                <div className="error-list">
                  {errors.map((e, i) => (
                    <span key={i} className="error-item">{e}</span>
                  ))}
                </div>
              )}
              <button
                className="btn btn-primary"
                onClick={handleDownload}
                disabled={loading}
              >
                {loading ? 'Generating…' : '↓ Download PDF'}
              </button>
            </div>
          </div>

          <div className="preview-container">
            <InvoicePreview invoice={invoice} totals={totals} />
          </div>
        </main>
      </div>
    </div>
  );
}
