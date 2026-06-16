import { useState } from 'react'

const GST_RATE_OPTIONS = [
  { value: 0, label: '0% — Exempt' },
  { value: 5, label: '5% — Essential' },
  { value: 12, label: '12% — Standard' },
  { value: 18, label: '18% — Standard' },
  { value: 28, label: '28% — Luxury' },
]

export default function ProductForm({ onAddProduct, showToast }) {
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [unitPrice, setUnitPrice] = useState('')
  const [gstRate, setGstRate] = useState(18)
  const [errors, setErrors] = useState({})
  const [isAdding, setIsAdding] = useState(false)

  function validate() {
    const newErrors = {}
    if (!productName.trim()) {
      newErrors.productName = 'Product name is required'
    }
    if (!quantity || Number(quantity) <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0'
    }
    if (!unitPrice || Number(unitPrice) <= 0) {
      newErrors.unitPrice = 'Unit price must be greater than 0'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setIsAdding(true)

    // Small delay for visual feedback
    setTimeout(() => {
      onAddProduct({
        name: productName.trim(),
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
        gstRate: Number(gstRate),
      })

      setProductName('')
      setQuantity('')
      setUnitPrice('')
      setGstRate(18)
      setErrors({})
      setIsAdding(false)
    }, 150)
  }

  // Live preview calculation
  const previewAmount = (Number(quantity) || 0) * (Number(unitPrice) || 0)
  const previewGST = previewAmount * (Number(gstRate) / 100)
  const previewTotal = previewAmount + previewGST
  const showPreview = previewAmount > 0

  const fmt = (val) => '₹' + val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return (
    <div className="card">
      <h2 className="card-title">
        <span className="card-icon">🛒</span>
        Add Product
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className={`form-group ${errors.productName ? 'input-error' : ''}`}>
          <label htmlFor="productName">Product Name</label>
          <input
            type="text"
            id="productName"
            placeholder="e.g. Laptop, Web Development Service..."
            value={productName}
            onChange={(e) => { setProductName(e.target.value); setErrors(prev => ({...prev, productName: ''})) }}
          />
          {errors.productName && (
            <span className="error-message">{errors.productName}</span>
          )}
        </div>

        <div className="form-row">
          <div className={`form-group ${errors.quantity ? 'input-error' : ''}`}>
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              id="quantity"
              placeholder="0"
              min="1"
              value={quantity}
              onChange={(e) => { setQuantity(e.target.value); setErrors(prev => ({...prev, quantity: ''})) }}
            />
            {errors.quantity && (
              <span className="error-message">{errors.quantity}</span>
            )}
          </div>

          <div className={`form-group ${errors.unitPrice ? 'input-error' : ''}`}>
            <label htmlFor="unitPrice">Unit Price (₹)</label>
            <input
              type="number"
              id="unitPrice"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={unitPrice}
              onChange={(e) => { setUnitPrice(e.target.value); setErrors(prev => ({...prev, unitPrice: ''})) }}
            />
            {errors.unitPrice && (
              <span className="error-message">{errors.unitPrice}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="gstRate">GST Rate</label>
          <select
            id="gstRate"
            value={gstRate}
            onChange={(e) => setGstRate(Number(e.target.value))}
          >
            {GST_RATE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Live Preview */}
        {showPreview && (
          <div className="live-preview" style={{
            background: 'linear-gradient(135deg, var(--color-primary-ultra-light, #EFF6FF), var(--color-primary-light, #DBEAFE))',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            marginBottom: '16px',
            fontSize: '0.8125rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            animation: 'fadeIn 0.3s ease',
            border: '1px solid var(--color-primary-light, #DBEAFE)',
          }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
              Preview: {fmt(previewAmount)} + {fmt(previewGST)} GST
            </span>
            <span style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.9375rem' }}>
              = {fmt(previewTotal)}
            </span>
          </div>
        )}

        <button
          type="submit"
          className={`btn btn-primary btn-block btn-lg ${isAdding ? 'adding' : ''}`}
          disabled={isAdding}
        >
          {isAdding ? (
            <>
              <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
              Adding...
            </>
          ) : (
            <>➕ Add Product</>
          )}
        </button>
      </form>
    </div>
  )
}
