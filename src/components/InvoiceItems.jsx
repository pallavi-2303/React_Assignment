function InvoiceItems({items,setItems}) {
 const addItem=()=>{
    setItems([...items,{
     id: Date.now(),
      itemName: "",
      quantity: 1,
      rate: 0,    
    }])
 }   
 const removeItem = (id) => {
   
    if (items.length === 1) {
      return;
    }
    setItems(
      items.filter((item) => item.id !== id)
    );
  };
const updateItem = (id, field, value) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };
const grandTotal = items.reduce((total, item) => {
    const quantity = Number(item.quantity);
    const rate = Number(item.rate);

    return total + quantity * rate;
  }, 0);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Invoice Items</h2>

          <p className="mt-1 text-sm text-gray-500">
            Add products or services to this invoice.
          </p>
        </div>

        <button
          type="button"
          onClick={addItem}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          + Add Item
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px]">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="px-4 py-3 text-sm font-medium text-gray-500">
                Item Name
              </th>

              <th className="px-4 py-3 text-sm font-medium text-gray-500">
                Quantity
              </th>

              <th className="px-4 py-3 text-sm font-medium text-gray-500">
                Rate
              </th>

              <th className="px-4 py-3 text-sm font-medium text-gray-500">
                Amount
              </th>

              <th className="px-4 py-3 text-sm font-medium text-gray-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody>

            {
                items.map((item)=>{
                    const amount=Number(item.quantity) * Number(item.rate);
                    return (
 <tr className="border-b border-gray-100">
              <td className="px-4 py-4">
                <input
                  type="text"
                  value={item.itemName}
                  onChange={(e) =>
                    updateItem(item.id, "itemName", e.target.value)
                  }
                  required
                />
              </td>
              <td className="px-4 py-4">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(item.id, "quantity", e.target.value)
                  }
                  required
                  placeholder="0"
                  className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </td>
              <td className="px-4 py-4">
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={item.rate}
                  onChange={(e) => updateItem(item.id, "rate", e.target.value)}
                  required
                />
              </td>
              <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                 ₹{amount.toFixed(2)}
              </td>
              <td className="px-4 py-4">
                <button
                  type="button"
                  disabled={items.length === 1}
                  onClick={() => removeItem(item.id)}
                  className="text-sm font-medium text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Remove
                </button>
              </td>
            </tr>
                    )
                })
            }
           
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex justify-end border-t border-gray-200 pt-5">
        <div className="text-right">
          <p className="text-sm text-gray-500">Grand Total</p>

          <p className="mt-1 text-2xl font-bold text-gray-900"> ₹{grandTotal.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default InvoiceItems;
