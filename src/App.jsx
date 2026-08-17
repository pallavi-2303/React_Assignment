import { useState } from "react";
import "./App.css";
import CustomerSelect from "./components/CustomerSelect";
import CustomerDetails from "./components/CustomerDetails";
import InvoiceDetails from "./components/InvoiceDetails";
import InvoiceItems from "./components/InvoiceItems";
function App() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [invoice, setInvoice] = useState({
    invoiceNumber: "",
    invoiceDate: "",
    dueDate: "",
  });
  const [items, setItems] = useState([
    {
      id: Date.now(),
      itemName: "",
      quantity: 1,
      rate: 0,
    },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
     console.log("Form is valid!");
    setIsSubmitting(true);
    setIsSaved(false);
    const invoiceData = {
      customer: selectedCustomer,
      invoice,
      items,
    };

    console.log(invoiceData);
    localStorage.setItem("invoice", JSON.stringify(invoiceData));
    const savedInvoice = localStorage.getItem("invoice");

    if (savedInvoice) {
      const data = JSON.parse(savedInvoice);
      console.log(data.invoice.invoiceNumber);
    }
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSaved(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Create Invoice
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <CustomerSelect
            selectedCustomer={selectedCustomer}
            setSelectedCustomer={setSelectedCustomer}
          />
          <CustomerDetails customer={selectedCustomer} />

          <InvoiceDetails
            invoice={invoice}
            setInvoice={setInvoice}

          />
          <InvoiceItems items={items} setItems={setItems}  />
          {isSaved && (
            <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
              Invoice saved successfully!
            </div>
          )}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
            >
              {isSubmitting ? "Saving..." : "Save Invoice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
