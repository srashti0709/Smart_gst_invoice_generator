# Smart GST Invoice Generator

A modern, responsive GST invoice generator built with React + Vite. Create professional invoices, calculate GST automatically, and download clean PDF invoices.


## Features

- 📋 **Invoice Creation** — Add customer details, products, and GST rates
- 🧮 **Auto GST Calculation** — Instant calculation for 0%, 5%, 12%, 18%, 28% GST slabs
- 📄 **PDF Download** — Generate and download professional invoice PDFs
- 🌙 **Dark Mode** — Toggle between light and dark themes
- 💾 **LocalStorage Persistence** — Data survives page refreshes
- 📋 **Copy to Clipboard** — Copy invoice summary with one click
- 🔔 **Toast Notifications** — Friendly feedback on all actions
- 📱 **Fully Responsive** — Desktop, tablet, and mobile layouts

## Tech Stack

- **React 19** — UI framework
- **Vite 6** — Build tool
- **jsPDF** — PDF generation
- **Vanilla CSS** — Modern responsive styling

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```


## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Main app with state management
├── index.css             # Complete design system
├── components/
│   ├── Header.jsx        # App header with dark mode toggle
│   ├── CustomerForm.jsx  # Customer details form
│   ├── InvoiceDetails.jsx# Invoice number and date
│   ├── ProductForm.jsx   # Add product form with validation
│   ├── ProductTable.jsx  # Product listing table
│   ├── InvoiceSummary.jsx# Totals and action buttons
│   ├── Toast.jsx         # Toast notification system
│   └── Footer.jsx        # Footer with credits
└── utils/
    └── pdfGenerator.js   # PDF generation utility
```

## GST Calculation

For each product:
- **Amount** = Quantity × Unit Price
- **GST Amount** = Amount × GST Rate / 100
- **Total** = Amount + GST Amount

Summary:
- **Subtotal** = Sum of all item amounts
- **Total GST** = Sum of all GST amounts
- **Grand Total** = Subtotal + Total GST


