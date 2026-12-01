const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const protect = require("../middleware/authMiddleware");

// ADD TRANSACTION
router.post("/add-transaction", protect, async (req, res) => {
  try {
    const newTransaction = new Transaction(req.body);
    await newTransaction.save();
    res.status(201).send("Transaction Created");
  } catch (error) {
    res.status(500).json(error);
  }
});

// GET TRANSACTIONS
router.post("/get-transaction", protect, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userid: req.body.userid }).sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json(error);
  }
});

// EDIT TRANSACTION
router.post("/edit-transaction", protect, async (req, res) => {
  try {
    await Transaction.findOneAndUpdate({ _id: req.body.transactionId }, req.body.payload);
    res.status(200).send("Edit Successfully");
  } catch (error) {
    res.status(500).json(error);
  }
});

// DELETE TRANSACTION
router.post("/delete-transaction", protect, async (req, res) => {
  try {
    await Transaction.findOneAndDelete({ _id: req.body.transactionId });
    res.status(200).send("Transaction Deleted");
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;