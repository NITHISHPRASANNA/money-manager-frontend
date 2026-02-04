import { useState } from "react";

export default function AddTransactionModal({ onClose, onSave }) {
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    const transaction = {
      type,
      amount: Number(e.target.amount.value),
      category:
        type === "income" ? "Income" : e.target.category.value,
      division: e.target.division.value,
      date: e.target.date.value,
      description: e.target.description.value,
      createdAt: new Date(),
    };

    onSave(transaction);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-96"
      >
        <h2 className="text-lg font-bold mb-4">Add Transaction</h2>

        {/* TYPE */}
        <div className="flex gap-2 mb-3">
          <button
            type="button"
            onClick={() => setType("income")}
            className={`flex-1 p-2 ${
              type === "income"
                ? "bg-green-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Income
          </button>
          <button
            type="button"
            onClick={() => setType("expense")}
            className={`flex-1 p-2 ${
              type === "expense"
                ? "bg-red-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Expense
          </button>
        </div>

        {/* AMOUNT */}
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          className="w-full border p-2 mb-2"
          required
        />

        {/* CATEGORY (ONLY FOR EXPENSE) */}
        {type === "expense" && (
          <select
            name="category"
            className="w-full border p-2 mb-2"
            required
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Fuel">Fuel</option>
            <option value="Medicine">Medicine</option>
            <option value="Movie">Movie</option>
            <option value="Loan">Loan</option>
          </select>
        )}

        {/* DIVISION */}
        <select
          name="division"
          className="w-full border p-2 mb-2"
          required
        >
          <option value="Personal">Personal</option>
          <option value="Office">Office</option>
        </select>

        {/* DATE */}
        <input
          name="date"
          type="date"
          className="w-full border p-2 mb-2"
          required
        />

        {/* DESCRIPTION */}
        <input
          name="description"
          placeholder="Description"
          className="w-full border p-2 mb-4"
        />

        {/* BUTTONS */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="border px-4 py-1 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
