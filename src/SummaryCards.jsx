export default function SummaryCards({ transactions }) {
  const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+Number(b.amount),0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+Number(b.amount),0);

  return (
    <div className="grid grid-cols-2 gap-4 my-4">
      <div className="bg-green-100 p-4 rounded">Income: ₹{income}</div>
      <div className="bg-red-100 p-4 rounded">Expense: ₹{expense}</div>
    </div>
  );
}
