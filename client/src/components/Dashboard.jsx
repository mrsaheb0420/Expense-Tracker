import React from "react";

const Dashboard = ({ transactions }) => {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + Number(item.amount), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + Number(item.amount), 0);

  const balance = income - expense;

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h3>Total Balance</h3>
        <p>₹ {balance}</p>
      </div>

      <div className="dashboard-card">
        <h3>Total Income</h3>
        <p>₹ {income}</p>
      </div>

      <div className="dashboard-card">
        <h3>Total Expense</h3>
        <p>₹ {expense}</p>
      </div>
    </div>
  );
};

export default Dashboard;