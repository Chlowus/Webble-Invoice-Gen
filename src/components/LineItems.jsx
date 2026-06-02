import { formatCurrency } from '../utils/formatters';

export default function LineItems({ items, onUpdate, onAdd, onRemove }) {
  return (
    <div className="line-items">
      {items.map((item, index) => {
        const lineTotal = (parseFloat(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0);
        return (
          <div key={item.id} className="line-item">
            <div className="line-item-header">
              <span className="line-item-num">Item {index + 1}</span>
              {items.length > 1 && (
                <button
                  type="button"
                  className="btn-icon-remove"
                  onClick={() => onRemove(item.id)}
                  title="Remove item"
                >
                  ×
                </button>
              )}
            </div>

            <div className="field">
              <label className="field-label">Description</label>
              <input
                className="field-input"
                type="text"
                value={item.description}
                onChange={e => onUpdate(item.id, 'description', e.target.value)}
                placeholder="Service or product description"
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label className="field-label">Qty</label>
                <input
                  className="field-input"
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.quantity}
                  onChange={e => onUpdate(item.id, 'quantity', e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Unit Price (R)</label>
                <input
                  className="field-input"
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.unitPrice}
                  onChange={e => onUpdate(item.id, 'unitPrice', e.target.value)}
                  placeholder="0.00"
                />
              </div>
              <div className="field">
                <label className="field-label">Total</label>
                <div className="field-static">{formatCurrency(lineTotal)}</div>
              </div>
            </div>
          </div>
        );
      })}

      <button type="button" className="btn-add-item" onClick={onAdd}>
        + Add Line Item
      </button>
    </div>
  );
}
