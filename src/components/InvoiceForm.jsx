import { useRef } from 'react';
import LineItems from './LineItems';
import { formatCurrency } from '../utils/formatters';

/* ── Reusable layout helpers ── */

function Section({ title, children }) {
  return (
    <div className="form-section">
      <h2 className="section-title">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div className="field">
      <label className="field-label">
        {label}
        {required && <span className="required"> *</span>}
      </label>
      {children}
    </div>
  );
}

function Input(props) {
  return <input className="field-input" {...props} />;
}

function Textarea(props) {
  return <textarea className="field-textarea" rows={3} {...props} />;
}

/* ── Main form component ── */

export default function InvoiceForm({
  invoice, totals,
  updateBusiness, updateClient, updateField,
  addLineItem, updateLineItem, removeLineItem,
  updatePayment,
}) {
  const logoInputRef = useRef(null);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => updateBusiness('logo', ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <form className="invoice-form" onSubmit={e => e.preventDefault()}>

      {/* ── 1. Your Business ── */}
      <Section title="Your Business">
        <Field label="Business Name" required>
          <Input
            type="text"
            value={invoice.business.name}
            onChange={e => updateBusiness('name', e.target.value)}
            placeholder="Acme Pty Ltd"
          />
        </Field>

        <Field label="Logo">
          <div className="logo-upload">
            {invoice.business.logo ? (
              <div className="logo-preview">
                <img src={invoice.business.logo} alt="Business logo" />
                <button
                  type="button"
                  className="logo-remove"
                  onClick={() => { updateBusiness('logo', null); logoInputRef.current.value = ''; }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <button type="button" className="logo-btn" onClick={() => logoInputRef.current.click()}>
                + Upload Logo
              </button>
            )}
            <input
              ref={logoInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleLogoUpload}
            />
          </div>
        </Field>

        <Field label="Address">
          <Textarea
            value={invoice.business.address}
            onChange={e => updateBusiness('address', e.target.value)}
            placeholder={"123 Main Street\nCape Town, 8001\nSouth Africa"}
          />
        </Field>

        <div className="field-row">
          <Field label="Email">
            <Input
              type="email"
              value={invoice.business.email}
              onChange={e => updateBusiness('email', e.target.value)}
              placeholder="hello@acme.co.za"
            />
          </Field>
          <Field label="Phone">
            <Input
              type="tel"
              value={invoice.business.phone}
              onChange={e => updateBusiness('phone', e.target.value)}
              placeholder="+27 21 000 0000"
            />
          </Field>
        </div>
      </Section>

      {/* ── 2. Bill To ── */}
      <Section title="Bill To">
        <Field label="Client Name" required>
          <Input
            type="text"
            value={invoice.client.name}
            onChange={e => updateClient('name', e.target.value)}
            placeholder="Client Name or Company"
          />
        </Field>
        <Field label="Client Address">
          <Textarea
            value={invoice.client.address}
            onChange={e => updateClient('address', e.target.value)}
            placeholder={"456 Client Avenue\nJohannesburg, 2000"}
          />
        </Field>
        <Field label="Client Email">
          <Input
            type="email"
            value={invoice.client.email}
            onChange={e => updateClient('email', e.target.value)}
            placeholder="client@example.com"
          />
        </Field>
      </Section>

      {/* ── 3. Invoice Details ── */}
      <Section title="Invoice Details">
        <Field label="Invoice Number" required>
          <Input
            type="text"
            value={invoice.number}
            onChange={e => updateField('number', e.target.value)}
            placeholder="INV-001"
          />
        </Field>
        <div className="field-row">
          <Field label="Invoice Date" required>
            <Input
              type="date"
              value={invoice.date}
              onChange={e => updateField('date', e.target.value)}
            />
          </Field>
          <Field label="Due Date" required>
            <Input
              type="date"
              value={invoice.dueDate}
              onChange={e => updateField('dueDate', e.target.value)}
            />
          </Field>
        </div>
      </Section>

      {/* ── 4. Line Items ── */}
      <Section title="Line Items">
        <LineItems
          items={invoice.lineItems}
          onUpdate={updateLineItem}
          onAdd={addLineItem}
          onRemove={removeLineItem}
        />
      </Section>

      {/* ── 5. Pricing ── */}
      <Section title="Pricing">
        <div className="field-row">
          <Field label="Discount (%)">
            <Input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={invoice.discountPercentage}
              onChange={e => updateField('discountPercentage', e.target.value)}
              placeholder="0"
            />
          </Field>
          <Field label="VAT / Tax (%)">
            <Input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={invoice.vatPercentage}
              onChange={e => updateField('vatPercentage', e.target.value)}
              placeholder="15"
            />
          </Field>
        </div>

        <div className="totals-summary">
          <div className="totals-row">
            <span>Subtotal</span>
            <span>{formatCurrency(totals.subtotal)}</span>
          </div>
          {totals.discountAmount > 0 && (
            <div className="totals-row">
              <span>Discount ({invoice.discountPercentage}%)</span>
              <span>−{formatCurrency(totals.discountAmount)}</span>
            </div>
          )}
          {parseFloat(invoice.vatPercentage) > 0 && (
            <div className="totals-row">
              <span>VAT ({invoice.vatPercentage}%)</span>
              <span>{formatCurrency(totals.vatAmount)}</span>
            </div>
          )}
          <div className="totals-row totals-grand">
            <span>Total Due</span>
            <span>{formatCurrency(totals.grandTotal)}</span>
          </div>
        </div>
      </Section>

      {/* ── 6. Payment Details ── */}
      <Section title="Payment Details">
        <Field label="Bank Name">
          <Input
            type="text"
            value={invoice.payment.bankName}
            onChange={e => updatePayment('bankName', e.target.value)}
            placeholder="FNB / Standard Bank / Absa…"
          />
        </Field>
        <div className="field-row">
          <Field label="Account Name">
            <Input
              type="text"
              value={invoice.payment.accountName}
              onChange={e => updatePayment('accountName', e.target.value)}
              placeholder="Acme Pty Ltd"
            />
          </Field>
          <Field label="Account Number">
            <Input
              type="text"
              value={invoice.payment.accountNumber}
              onChange={e => updatePayment('accountNumber', e.target.value)}
              placeholder="0000000000"
            />
          </Field>
        </div>
        <div className="field-row">
          <Field label="Branch Code">
            <Input
              type="text"
              value={invoice.payment.branchCode}
              onChange={e => updatePayment('branchCode', e.target.value)}
              placeholder="250655"
            />
          </Field>
          <Field label="Payment Reference">
            <Input
              type="text"
              value={invoice.payment.reference}
              onChange={e => updatePayment('reference', e.target.value)}
              placeholder="INV-001"
            />
          </Field>
        </div>
      </Section>

      {/* ── 7. Notes ── */}
      <Section title="Notes">
        <Field label="Notes / Terms">
          <Textarea
            rows={4}
            value={invoice.notes}
            onChange={e => updateField('notes', e.target.value)}
            placeholder="Payment terms, thank you message, late fees, etc."
          />
        </Field>
      </Section>

    </form>
  );
}
