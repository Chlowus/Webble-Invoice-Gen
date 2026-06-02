import { formatCurrency, formatDate } from '../utils/formatters';

/**
 * Renders the invoice as a styled A4 page (794px wide).
 * The element with id="invoice-preview" is captured by the PDF generator.
 */
export default function InvoicePreview({ invoice, totals }) {
  const { business, client, lineItems, payment } = invoice;

  const hasPaymentDetails =
    payment.bankName || payment.accountName || payment.accountNumber;

  return (
    <div id="invoice-preview" className="invoice-page">

      {/* ── Header: Business info + Invoice label ── */}
      <div className="inv-header">
        <div className="inv-business">
          {business.logo && (
            <img src={business.logo} alt="Logo" className="inv-logo" />
          )}
          <div>
            <div className="inv-business-name">
              {business.name || 'Your Business Name'}
            </div>
            {business.address && (
              <div className="inv-address">
                {business.address.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            )}
            {business.email && (
              <div className="inv-contact">{business.email}</div>
            )}
            {business.phone && (
              <div className="inv-contact">{business.phone}</div>
            )}
          </div>
        </div>

        <div className="inv-meta">
          <div className="inv-title">INVOICE</div>
          <table className="inv-meta-table">
            <tbody>
              <tr>
                <td>Invoice #</td>
                <td>{invoice.number || '—'}</td>
              </tr>
              <tr>
                <td>Date</td>
                <td>{formatDate(invoice.date)}</td>
              </tr>
              <tr>
                <td>Due Date</td>
                <td>{formatDate(invoice.dueDate)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Accent divider */}
      <div className="inv-divider" />

      {/* ── Bill To ── */}
      <div className="inv-parties">
        <div className="inv-bill-to">
          <div className="inv-section-label">BILL TO</div>
          <div className="inv-client-name">
            {client.name || 'Client Name'}
          </div>
          {client.address && (
            <div className="inv-address">
              {client.address.split('\n').map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}
          {client.email && (
            <div className="inv-contact">{client.email}</div>
          )}
        </div>
      </div>

      {/* ── Line Items Table ── */}
      <table className="inv-table">
        <thead>
          <tr>
            <th className="col-desc">Description</th>
            <th className="col-qty">Qty</th>
            <th className="col-price">Unit Price</th>
            <th className="col-total">Total</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map((item, i) => {
            const lineTotal =
              (parseFloat(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0);
            return (
              <tr key={item.id} className={i % 2 === 0 ? 'row-even' : 'row-odd'}>
                <td>{item.description || <em className="inv-placeholder">—</em>}</td>
                <td className="text-right">{item.quantity}</td>
                <td className="text-right">{formatCurrency(item.unitPrice)}</td>
                <td className="text-right">{formatCurrency(lineTotal)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* ── Totals ── */}
      <div className="inv-totals-wrapper">
        <table className="inv-totals">
          <tbody>
            <tr>
              <td>Subtotal</td>
              <td>{formatCurrency(totals.subtotal)}</td>
            </tr>
            {totals.discountAmount > 0 && (
              <tr>
                <td>Discount ({invoice.discountPercentage}%)</td>
                <td>−{formatCurrency(totals.discountAmount)}</td>
              </tr>
            )}
            {parseFloat(invoice.vatPercentage) > 0 && (
              <tr>
                <td>VAT ({invoice.vatPercentage}%)</td>
                <td>{formatCurrency(totals.vatAmount)}</td>
              </tr>
            )}
            <tr className="grand-total-row">
              <td>Total Due</td>
              <td>{formatCurrency(totals.grandTotal)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ── Notes ── */}
      {invoice.notes && (
        <div className="inv-notes">
          <div className="inv-section-label">NOTES</div>
          <p>{invoice.notes}</p>
        </div>
      )}

      {/* ── Payment Details ── */}
      {hasPaymentDetails && (
        <div className="inv-payment">
          <div className="inv-section-label">PAYMENT DETAILS</div>
          <table className="inv-payment-table">
            <tbody>
              {payment.bankName && (
                <tr><td>Bank</td><td>{payment.bankName}</td></tr>
              )}
              {payment.accountName && (
                <tr><td>Account Name</td><td>{payment.accountName}</td></tr>
              )}
              {payment.accountNumber && (
                <tr><td>Account Number</td><td>{payment.accountNumber}</td></tr>
              )}
              {payment.branchCode && (
                <tr><td>Branch Code</td><td>{payment.branchCode}</td></tr>
              )}
              {payment.reference && (
                <tr><td>Reference</td><td>{payment.reference}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Footer ── */}
      <div className="inv-footer">
        Thank you for your business!
      </div>

    </div>
  );
}
