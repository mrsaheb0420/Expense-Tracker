const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
{
title: {
type: String,
required: true,
},

description: {
type: String,
required: true,
},

amount: {
type: Number,
required: true,
},

type: {
type: String,
enum: ["income", "expense"],
required: true,
},

date: {
type: Date,
required: true,
},

status: {
type: String,
default: "completed",
},

priority: {
type: String,
enum: ["low", "medium", "high"],
default: "medium",
},
},
{
timestamps: true,
}
);

module.exports = mongoose.model("Transaction", transactionSchema);