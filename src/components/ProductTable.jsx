const currencyFormat = (value) =>
  '₹' +
  Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

export default function ProductTable({ products, onRemoveProduct }) {
  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        No products added yet. Add your first product above.
      </div>
    )
  }

  return (
    <div className="table-responsive">
      <table className="product-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Unit Price (₹)</th>
            <th>GST %</th>
            <th>GST Amount (₹)</th>
            <th>Total (₹)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => {
            const amount = product.quantity * product.unitPrice
            const gstAmount = amount * (product.gstRate / 100)
            const total = amount + gstAmount

            return (
              <tr key={product.id}>
                <td>
                  <span style={{
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent, #3B82F6))',
                    color: 'white',
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}>
                    {index + 1}
                  </span>
                </td>
                <td style={{ fontWeight: 600, textAlign: 'left' }}>{product.name}</td>
                <td>{product.quantity}</td>
                <td>{currencyFormat(product.unitPrice)}</td>
                <td>
                  <span style={{
                    background: 'var(--color-primary-ultra-light, #EFF6FF)',
                    color: 'var(--color-primary)',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    border: '1px solid var(--color-primary-light, #DBEAFE)',
                  }}>
                    {product.gstRate}%
                  </span>
                </td>
                <td style={{ color: 'var(--color-success)' }}>{currencyFormat(gstAmount)}</td>
                <td style={{ fontWeight: 700 }}>{currencyFormat(total)}</td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => onRemoveProduct(product.id)}
                    aria-label={`Remove ${product.name}`}
                    title="Remove product"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
