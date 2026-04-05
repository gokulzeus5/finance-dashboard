import { useState } from "react";
import Header from "./components/layout/Header";
import Container from "./components/layout/Container";
import RoleSwitcher from "./components/role/RoleSwitcher";
import TransactionList from "./components/transactions/TransactionList";
import TransactionForm from "./components/transactions/TransactionForm";
import Insights from "./components/insights/Insights";
import Filters from "./components/filters/Filters";
import mockData from "./data/mockData";

const App = () => {
  const [transactions, setTransactions] = useState(mockData);
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("all");

  return (
    <Container>
      <Header />

      <RoleSwitcher role={role} setRole={setRole} />

      <Insights transactions={transactions} />

      <Filters filter={filter} setFilter={setFilter} />

      {role === "admin" && (
        <TransactionForm setTransactions={setTransactions} />
      )}

      <TransactionList
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
        filter={filter}
      />
    </Container>
  );
};

export default App;