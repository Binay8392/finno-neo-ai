const { categorizeExpense, generateInsights } = require('../utils/aiAdvisor');
const Expense = require('../models/Expense');

exports.categorize = async (req, res) => {
  const { title, notes } = req.body;
  const category = categorizeExpense(title, notes);
  res.json({ category });
};

exports.insights = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });
    const insights = generateInsights(expenses);
    res.json({ insights });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
