function CustomerDetails({ customer }) {
  if (!customer) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Customer Details
        </h2>

        <p className="text-sm text-gray-500">
          Select a customer to view their details.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-semibold text-gray-900">
        Customer Details
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <p className="text-sm font-medium text-gray-500">
            Name
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            {customer.name}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-500">
            GSTIN
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            {customer.gstin}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-500">
            Address
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            {customer.address}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetails;