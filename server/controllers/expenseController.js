const Expense = require('../models/Expense');
const { categorizeExpense, generateInsights } = require('../utils/aiAdvisor');

exports.createExpense = async (req, res) => {
  try {
    const { title, amount, category, date, notes } = req.body;
    const autoCategory = categorizeExpense(title, notes);
    const expense = await Expense.create({
      userId: req.user.id,
      title,
      amount,
      category: category || autoCategory,
      autoCategory,
      date,
      notes,
    });
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const updated = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getInsights = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });
    const insights = generateInsights(expenses);
    res.json({ insights });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
