# Invoice Creation - React Assignment

A responsive Invoice Creation Form built using React and Tailwind CSS.

## Features

- Customer selection using a dropdown
- Displays selected customer details:
  - Customer Name
  - GSTIN
  - Address
- Invoice details:
  - Invoice Number
  - Invoice Date
  - Due Date
- Form validation using HTML form validation
- Due Date cannot be before Invoice Date
- Dynamic invoice items
- Add and remove invoice items
- Item validation:
  - Item Name is required
  - Quantity must be greater than 0
  - Rate must be greater than 0
- Automatic amount calculation
- Grand Total calculation
- Loading state while saving the invoice
- Successful submission message
- Invoice data stored in browser localStorage
- Responsive UI using Tailwind CSS

## Tech Stack

- React
- JavaScript
- Tailwind CSS
- Vite
- Browser LocalStorage

## Project Structure

```text
src/
├── components/
│   ├── CustomerSelect.jsx
│   ├── CustomerDetails.jsx
│   ├── InvoiceDetails.jsx
│   └── InvoiceItems.jsx
│
├── data/
│   └── customer.js
│
├── App.jsx
├── App.css
└── main.jsx

