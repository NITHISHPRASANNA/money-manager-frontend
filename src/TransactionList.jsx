export default function TransactionList({ transactions }) {
  return (
    <div className="mt-4">
      {transactions.map((t, index) => (
        <div key={index} className="bg-white p-3 mb-2 rounded shadow">
          <div className="flex justify-between">
            <b>{t.type.toUpperCase()}</b>
            <span className="text-sm text-gray-500">{t.date}</span>
          </div>

          ₹{t.amount} | {t.category} | {t.division}
          <div className="text-sm text-gray-500">{t.description}</div>
        </div>
      ))}
    </div>
  );
}
