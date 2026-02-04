export default function FilterBar({
  tempPeriod,
  setTempPeriod,
  tempCategory,
  setTempCategory,
  tempDivision,
  setTempDivision,
  applyFilters,
}) {
  return (
    <div className="flex gap-3 mb-4 flex-wrap items-end">
      {/* PERIOD */}
      <select
        value={tempPeriod}
        onChange={(e) => setTempPeriod(e.target.value)}
        className="border p-2"
      >
        <option value="week">Weekly</option>
        <option value="month">Monthly</option>
        <option value="year">Yearly</option>
      </select>

      {/* CATEGORY */}
      <select
        value={tempCategory}
        onChange={(e) => setTempCategory(e.target.value)}
        className="border p-2"
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Fuel">Fuel</option>
        <option value="Medicine">Medicine</option>
        <option value="Movie">Movie</option>
        <option value="Loan">Loan</option>
      </select>

      {/* DIVISION */}
      <select
        value={tempDivision}
        onChange={(e) => setTempDivision(e.target.value)}
        className="border p-2"
      >
        <option value="All">All</option>
        <option value="Personal">Personal</option>
        <option value="Office">Office</option>
      </select>

      {/* SEARCH BUTTON */}
      <button
        onClick={applyFilters}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Search
      </button>
    </div>
  );
}
