import { customers } from "../data/customer"
function CustomerSelect({ selectedCustomer, setSelectedCustomer}) {
  const handleChange = (e) => {
    const customerId = Number(e.target.value);

    const customer = customers.find(
      (customer) => customer.id === customerId
    );

    setSelectedCustomer(customer || null);
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Customer</h2>
      <label className="mb-2 block text-sm font-medium">Select Customer</label>
      <select
      value={selectedCustomer?.id || ""}
        onChange={handleChange}
      required
      className="w-full rounded-lg border border-gray-300 px-3 py-2">
        <option value="">Select Customer</option>
        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.name}
          </option>
        ))}
      </select>
    </div>
  );
}
export default CustomerSelect;
