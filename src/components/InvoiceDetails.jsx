export default function InvoiceDetails({ invoiceDetails, setInvoiceDetails }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    setInvoiceDetails(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="card">
      <h2 className="card-title">
        <span className="card-icon">📋</span>
        Invoice Details
      </h2>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="invoiceNumber">Invoice Number</label>
          <input
            type="text"
            id="invoiceNumber"
            name="invoiceNumber"
            value={invoiceDetails.invoiceNumber}
            onChange={handleChange}
            placeholder="INV-001"
            readOnly
            className="readonly-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="invoiceDate">Invoice Date</label>
          <input
            type="date"
            id="invoiceDate"
            name="invoiceDate"
            value={invoiceDetails.invoiceDate}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  )
}
