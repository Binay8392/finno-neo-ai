const Investment = require('../models/Investment');

exports.createInvestment = async (req, res) => {
  try {
    const investment = await Investment.create({ ...req.body, userId: req.user.id });
    res.status(201).json(investment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getInvestments = async (req, res) => {
  try {
    const investments = await Investment.find({ userId: req.user.id }).sort({ createdAt: -1 });
    const totalInvested = investments.reduce((s, i) => s + i.amount, 0);
    const totalReturns = investments.reduce((s, i) => s + i.returns, 0);
    res.json({ investments, summary: { totalInvested, totalReturns } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateInvestment = async (req, res) => {
  try {
    const updated = await Investment.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteInvestment = async (req, res) => {
  try {
    await Investment.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
