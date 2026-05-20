const Transaction = require("../models/Transaction");


// CREATE
exports.createTransaction = async (req, res) => {
try {

const {
title,
description,
amount,
type,
date,
status,
priority,
} = req.body;

if (!title || !amount || !type || !date) {
return res.status(400).json({
message: "Please fill all required fields",
});
}

const transaction = await Transaction.create({
title,
description,
amount,
type,
date,
status,
priority,
});

res.status(201).json(transaction);

} catch (error) {
res.status(500).json({
message: error.message,
});
}
};


// GET ALL
exports.getTransactions = async (req, res) => {
try {

const transactions = await Transaction.find().sort({
createdAt: -1,
});

res.status(200).json(transactions);

} catch (error) {
res.status(500).json({
message: error.message,
});
}
};


// UPDATE
exports.updateTransaction = async (req, res) => {
try {

const transaction = await Transaction.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);

res.status(200).json(transaction);

} catch (error) {
res.status(500).json({
message: error.message,
});
}
};


// DELETE
exports.deleteTransaction = async (req, res) => {
try {

await Transaction.findByIdAndDelete(req.params.id);

res.status(200).json({
message: "Transaction deleted",
});

} catch (error) {
res.status(500).json({
message: error.message,
});
}
};