export const calculateInsights = (transactions) => {
  let total = 0;
  let categoryMap = {};

  transactions.forEach((t) => {
    total += t.amount;
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  let highestCategory = "N/A";

  if (transactions.length) {
    highestCategory = Object.keys(categoryMap).reduce((a, b) =>
      categoryMap[a] > categoryMap[b] ? a : b
    );
  }

  return { total, highestCategory };
};