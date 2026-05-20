import React, { useState } from "react";

const TransactionForm = ({ addTransaction }) => {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addTransaction(formData);

    setFormData({
      title: "",
      amount: "",
      type: "expense",
    });
  };

  return (
    <div className="form-container">
      <h2>Add New Transaction</h2>

      <br />

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Enter Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button type="submit">
          Add
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;