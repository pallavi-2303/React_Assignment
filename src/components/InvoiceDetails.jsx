function InvoiceDetails({ invoice, setInvoice }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setInvoice({
      ...invoice,
      [name]: value,
    });
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-gray-900">
        Invoice Details
      </h2>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label
            htmlFor="invoiceNumber"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Invoice Number
          </label>
          <input
            id="invoiceNumber"
            type="text"
             name="invoiceNumber"
            value={invoice.invoiceNumber}
            onChange={handleChange}
            required
            placeholder="Enter invoice number"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label
            htmlFor="invoiceDate"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Invoice Date
          </label>

          <input
            id="invoiceDate"
            type="date"
            name="invoiceDate"
            value={invoice.invoiceDate}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label
            htmlFor="dueDate"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
              name="dueDate"
            value={invoice.dueDate}
            onChange={handleChange}
            min={invoice.invoiceDate}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetails;
