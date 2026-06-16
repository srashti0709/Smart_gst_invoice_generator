export default function CustomerForm({ customerDetails, setCustomerDetails }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    setCustomerDetails(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="card">
      <h2 className="card-title">
        <span className="card-icon">👤</span>
        Customer Details
      </h2>
      <div className="form-group">
        <label htmlFor="customerName">Customer Name</label>
        <input
          type="text"
          id="customerName"
          name="name"
          value={customerDetails.name}
          onChange={handleChange}
          placeholder="Enter customer name"
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="customerEmail">Email Address</label>
          <input
            type="email"
            id="customerEmail"
            name="email"
            value={customerDetails.email}
            onChange={handleChange}
            placeholder="customer@email.com"
          />
        </div>
        <div className="form-group">
          <label htmlFor="customerPhone">Phone Number</label>
          <input
            type="tel"
            id="customerPhone"
            name="phone"
            value={customerDetails.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
      </div>
    </div>
  )
}
