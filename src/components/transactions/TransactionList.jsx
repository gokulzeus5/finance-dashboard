import TransactionItem from "./TransactionItem";
import EmptyState from "./EmptyState";
import { filterTransactions } from "../../utils/filterTransactions";

const TransactionList = ({
  transactions,
  setTransactions,
  role,
  filter,
}) => {
  const filtered = filterTransactions(transactions, filter);

  if (!filtered.length) return <EmptyState />;

  return (
    <div className="bg-white p-4 rounded shadow">
      {filtered.map((tx) => (
        <TransactionItem
          key={tx.id}
          tx={tx}
          role={role}
          setTransactions={setTransactions}
        />
      ))}
    </div>
  );
};

export default TransactionList;