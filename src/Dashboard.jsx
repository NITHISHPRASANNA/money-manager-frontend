import { useState } from "react";
import AddTransactionModal from "./AddTransactionModal";
import TransactionList from "./TransactionList";
import SummaryCards from "./SummaryCards";
import FilterBar from "./FilterBar";

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const [transactions, setTransactions] = useState([]);

  // TEMP FILTERS (before search)
  const [tempPeriod, setTempPeriod] = useState("month");
  const [tempCategory, setTempCategory] = useState("All");
  const [tempDivision, setTempDivision] = useState("All");

  // APPLIED FILTERS (after search)
  const [period, setPeriod] = useState("month");
  const [category, setCategory] = useState("All");
  const [division, setDivision] = useState("All");

  const addTransaction = (data) => {
    setTransactions([data, ...transactions]);
  };

  const applyFilters = () => {
    setPeriod(tempPeriod);
    setCategory(tempCategory);
    setDivision(tempDivision);
  };

  const filteredTransactions = transactions.filter((t) => {
    const tDate = new Date(t.date);
    const now = new Date();

    let periodMatch = true;

    if (period === "week") {
      periodMatch =
        (now - tDate) / (1000 * 60 * 60 * 24) <= 7;
    }
    if (period === "month") {
      periodMatch =
        tDate.getMonth() === now.getMonth() &&
        tDate.getFullYear() === now.getFullYear();
    }
    if (period === "year") {
      periodMatch = tDate.getFullYear() === now.getFullYear();
    }

    const categoryMatch =
      category === "All" || t.category === category;

    const divisionMatch =
      division === "All" || t.division === division;

    return periodMatch && categoryMatch && divisionMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Money Manager</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add
        </button>
      </div>

      <FilterBar
        tempPeriod={tempPeriod}
        setTempPeriod={setTempPeriod}
        tempCategory={tempCategory}
        setTempCategory={setTempCategory}
        tempDivision={tempDivision}
        setTempDivision={setTempDivision}
        applyFilters={applyFilters}
      />

      <SummaryCards transactions={filteredTransactions} />
      <TransactionList transactions={filteredTransactions} />

      {showModal && (
        <AddTransactionModal
          onClose={() => setShowModal(false)}
          onSave={addTransaction}
        />
      )}
    </div>
  );
}



