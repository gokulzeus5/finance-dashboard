import { useMemo } from "react";
import { calculateInsights } from "../../utils/calculateInsights";

const Insights = ({ transactions = [] }) => {
  const { highestCategory, total } = useMemo(() => {
    return calculateInsights(transactions);
  }, [transactions]);


  if (!transactions.length) return null;

  return (
    <div className="bg-white p-4 rounded shadow grid grid-cols-2 gap-4">
      <div>
        <p className="text-gray-500">Top Category</p>
        <h2 className="font-bold">{highestCategory || "N/A"}</h2>
      </div>

      <div>
        <p className="text-gray-500">Total</p>
        <h2 className="font-bold">₹{total ?? 0}</h2>
      </div>
    </div>
  );
};

export default Insights;