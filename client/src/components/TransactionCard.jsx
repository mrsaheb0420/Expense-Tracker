import React from "react";

const TransactionCard = ({ transaction }) => {
  return (
    <div className={`card ${transaction.type}`}>
      <h3>{transaction.title}</h3>

      <p className="amount">₹ {transaction.amount}</p>

      <p>
        Type:
        {" "}
        {transaction.type}
      </p>
    </div>
  );
};

export default TransactionCard;