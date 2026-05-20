import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const filteredTransactions = transactions.filter((item) => {
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all" || item.type === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="container">
      <Navbar />

      <Dashboard transactions={transactions} />

      <div className="top-controls">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      <TransactionForm addTransaction={addTransaction} />

      <TransactionList transactions={filteredTransactions} />
    </div>
  );
};

export default App;