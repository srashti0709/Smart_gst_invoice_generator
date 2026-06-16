import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header.jsx'
import AnimatedBackground from './components/AnimatedBackground.jsx'
import CustomerForm from './components/CustomerForm.jsx'
import InvoiceDetails from './components/InvoiceDetails.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductTable from './components/ProductTable.jsx'
import InvoiceSummary from './components/InvoiceSummary.jsx'
import Toast from './components/Toast.jsx'
import Confetti from './components/Confetti.jsx'
import Footer from './components/Footer.jsx'
import { generateInvoicePDF } from './utils/pdfGenerator.js'

function generateInvoiceNumber() {
  const now = new Date()
  const year = now.getFullYear().toString().slice(-2)
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const random = Math.floor(Math.random() * 9000 + 1000)
  return `INV-${year}${month}-${random}`
}

function getTodayDate() {
  return new Date().toISOString().split('T')[0]
}

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => loadFromStorage('gst-dark-mode', false))

  const [customerDetails, setCustomerDetails] = useState(() =>
    loadFromStorage('gst-customer', { name: '', email: '', phone: '' })
  )

  const [invoiceDetails, setInvoiceDetails] = useState(() =>
    loadFromStorage('gst-invoice-details', {
      invoiceNumber: generateInvoiceNumber(),
      invoiceDate: getTodayDate()
    })
  )

  const [products, setProducts] = useState(() =>
    loadFromStorage('gst-products', [])
  )

  const [toasts, setToasts] = useState([])
  const [showConfetti, setShowConfetti] = useState(false)

  // Apply dark mode to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('gst-dark-mode', JSON.stringify(darkMode))
  }, [darkMode])

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('gst-customer', JSON.stringify(customerDetails))
  }, [customerDetails])

  useEffect(() => {
    localStorage.setItem('gst-invoice-details', JSON.stringify(invoiceDetails))
  }, [invoiceDetails])

  useEffect(() => {
    localStorage.setItem('gst-products', JSON.stringify(products))
  }, [products])

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev)
  }, [])

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const handleAddProduct = useCallback((product) => {
    const newProduct = {
      ...product,
      id: Date.now() + Math.random()
    }
    setProducts(prev => [...prev, newProduct])
    showToast(`"${product.name}" added to invoice!`, 'success')
  }, [showToast])

  const handleRemoveProduct = useCallback((id) => {
    setProducts(prev => {
      const product = prev.find(p => p.id === id)
      if (product) {
        showToast(`"${product.name}" removed from invoice`, 'info')
      }
      return prev.filter(p => p.id !== id)
    })
  }, [showToast])

  const handleGeneratePDF = useCallback(() => {
    if (products.length === 0) {
      showToast('Please add at least one product', 'error')
      return
    }

    try {
      const doc = generateInvoicePDF({
        customerDetails,
        invoiceDetails,
        products
      })
      doc.save(`Invoice_${invoiceDetails.invoiceNumber}.pdf`)
      setShowConfetti(true)
      showToast('🎉 Invoice PDF downloaded successfully!', 'success')
    } catch (error) {
      console.error('PDF generation error:', error)
      showToast('Failed to generate PDF. Please try again.', 'error')
    }
  }, [products, customerDetails, invoiceDetails, showToast])

  const handleClearInvoice = useCallback(() => {
    setProducts([])
    setCustomerDetails({ name: '', email: '', phone: '' })
    setInvoiceDetails({
      invoiceNumber: generateInvoiceNumber(),
      invoiceDate: getTodayDate()
    })
    showToast('Invoice cleared successfully', 'info')
  }, [showToast])

  const handleCopySummary = useCallback(() => {
    if (products.length === 0) {
      showToast('No products to copy', 'error')
      return
    }

    const subtotal = products.reduce((sum, p) => sum + p.quantity * p.unitPrice, 0)
    const totalGST = products.reduce((sum, p) => sum + p.quantity * p.unitPrice * p.gstRate / 100, 0)
    const grandTotal = subtotal + totalGST

    const fmt = (val) => '₹' + val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    const summary = [
      `📋 Invoice Summary`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `Invoice #: ${invoiceDetails.invoiceNumber}`,
      `Date: ${invoiceDetails.invoiceDate}`,
      `Customer: ${customerDetails.name || 'N/A'}`,
      ``,
      `📦 Products:`,
      ...products.map((p, i) =>
        `  ${i + 1}. ${p.name} × ${p.quantity} @ ${fmt(p.unitPrice)} (GST: ${p.gstRate}%)`
      ),
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `Subtotal: ${fmt(subtotal)}`,
      `Total GST: ${fmt(totalGST)}`,
      `💰 Grand Total: ${fmt(grandTotal)}`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `Generated by Smart GST Invoice Generator`,
      `https://digitalheroesco.com`
    ].join('\n')

    navigator.clipboard.writeText(summary).then(() => {
      showToast('📋 Invoice summary copied to clipboard!', 'success')
    }).catch(() => {
      showToast('Failed to copy to clipboard', 'error')
    })
  }, [products, invoiceDetails, customerDetails, showToast])

  return (
    <div className="app-container">
      <AnimatedBackground />
      <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />

      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="main-content">
        <div className="left-panel">
          <CustomerForm
            customerDetails={customerDetails}
            setCustomerDetails={setCustomerDetails}
          />

          <InvoiceDetails
            invoiceDetails={invoiceDetails}
            setInvoiceDetails={setInvoiceDetails}
          />

          <ProductForm
            onAddProduct={handleAddProduct}
            showToast={showToast}
          />

          <div className="card">
            <h2 className="card-title">
              <span className="card-icon">📦</span>
              Products Added
              {products.length > 0 && (
                <span className="product-count">{products.length}</span>
              )}
            </h2>
            <ProductTable
              products={products}
              onRemoveProduct={handleRemoveProduct}
            />
          </div>
        </div>

        <div className="right-panel">
          <InvoiceSummary
            products={products}
            customerDetails={customerDetails}
            invoiceDetails={invoiceDetails}
            onGeneratePDF={handleGeneratePDF}
            onClearInvoice={handleClearInvoice}
            onCopySummary={handleCopySummary}
            showToast={showToast}
          />
        </div>
      </main>

      <Footer />

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
