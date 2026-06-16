import { useState, useEffect, useRef } from 'react'

const currencyFormat = (value) =>
  '₹' + Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

function AnimatedNumber({ value, className }) {
  const [displayValue, setDisplayValue] = useState(value)
  const [isUpdating, setIsUpdating] = useState(false)
  const prevValue = useRef(value)

  useEffect(() => {
    if (prevValue.current !== value) {
      setIsUpdating(true)
      // Animate from previous to new value
      const start = prevValue.current
      const end = value
      const duration = 400
      const startTime = performance.now()

      function animate(currentTime) {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = start + (end - start) * eased
        setDisplayValue(current)

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setDisplayValue(end)
          prevValue.current = end
          setTimeout(() => setIsUpdating(false), 200)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [value])

  return (
    <span className={`number-ticker ${isUpdating ? 'updating' : ''} ${className || ''}`}>
      {currencyFormat(displayValue)}
    </span>
  )
}

export default function InvoiceSummary({
  products,
  customerDetails,
  invoiceDetails,
  onGeneratePDF,
  onClearInvoice,
  onCopySummary,
  showToast,
}) {
  const hasProducts = products && products.length > 0

  const subtotal = products.reduce(
    (sum, p) => sum + p.quantity * p.unitPrice,
    0
  )

  const totalGST = products.reduce(
    (sum, p) => sum + p.quantity * p.unitPrice * (p.gstRate / 100),
    0
  )

  const grandTotal = subtotal + totalGST

  return (
    <div className="card">
      <h2 className="card-title">
        <span className="card-icon">📊</span>
        Invoice Summary
      </h2>

      <div className="summary-row">
        <span>Subtotal</span>
        <AnimatedNumber value={subtotal} />
      </div>

      <div className="summary-row summary-gst">
        <span>Total GST</span>
        <AnimatedNumber value={totalGST} />
      </div>

      <div className="summary-row summary-total">
        <span>Grand Total</span>
        <AnimatedNumber value={grandTotal} />
      </div>

      <div className="btn-group">
        <button
          className="btn btn-primary btn-lg"
          onClick={onGeneratePDF}
          disabled={!hasProducts}
        >
          📄 Generate & Download PDF
        </button>

        <button
          className="btn btn-outline"
          onClick={onCopySummary}
          disabled={!hasProducts}
        >
          📋 Copy Summary
        </button>

        <button
          className="btn btn-danger"
          onClick={onClearInvoice}
          disabled={!hasProducts}
        >
          🗑️ Clear Invoice
        </button>
      </div>

      {/* Quick Stats */}
      {hasProducts && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginTop: '20px',
          animation: 'fadeInUp 0.5s ease',
        }}>
          <div style={{
            background: 'var(--color-primary-ultra-light, #EFF6FF)',
            padding: '14px',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            border: '1px solid var(--color-primary-light, #DBEAFE)',
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>
              {products.length}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Items
            </div>
          </div>
          <div style={{
            background: 'var(--color-success-light, #D1FAE5)',
            padding: '14px',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            border: '1px solid rgba(16, 185, 129, 0.2)',
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-success)' }}>
              {products.reduce((sum, p) => sum + p.quantity, 0)}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Total Qty
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
