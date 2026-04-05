export const filterTransactions = (transactions, filter) => {
  if (filter === "all") return transactions;
  return transactions.filter((t) => t.category === filter);
};