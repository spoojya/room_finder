export default function Filters({ filters, setFilters }) {
  const update = (e) => setFilters({...filters, [e.target.name]: e.target.value});

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 w-full md:w-80">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Refine Search</h2>

      <div className="space-y-3">
        <input name="location" placeholder="📍 Location" onChange={update}
          className="w-full p-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-gray-300"/>

        <input name="minPrice" placeholder="₹ Min Price" onChange={update}
          className="w-full p-3 border rounded-lg text-sm outline-none"/>

        <input name="maxPrice" placeholder="₹ Max Price" onChange={update}
          className="w-full p-3 border rounded-lg text-sm outline-none"/>

        <select name="propertyType" onChange={update}
          className="w-full p-3 border rounded-lg text-sm outline-none">
          <option value="">Property Type</option>
          <option>1 BHK</option>
          <option>2 BHK</option>
          <option>3 BHK</option>
          <option>1 Sharing</option>
          <option>2 Sharing</option>
          <option>3 Sharing</option>
        </select>

        <select name="tenantPreference" onChange={update}
          className="w-full p-3 border rounded-lg text-sm outline-none">
          <option value="">Tenant Preference</option>
          <option>Bachelor</option>
          <option>Family</option>
          <option>Girls</option>
          <option>Working</option>
        </select>
      </div>
    </div>
  );
}
