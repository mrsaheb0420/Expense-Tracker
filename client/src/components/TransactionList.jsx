import React from "react";
import TransactionCard from "./TransactionCard";

const TransactionList = ({ transactions }) => {
  return (
    <div className="transaction-list">
      <h2>Recent Transactions</h2>

      <br />

      <div className="transaction-grid">
        {transactions.map((item, index) => (
          <TransactionCard key={index} transaction={item} />
        ))}
      </div>
    </div>
  );
};

export default TransactionList;