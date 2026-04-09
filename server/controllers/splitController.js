const Split = require('../models/Split');

exports.createSplit = async (req, res) => {
  try {
    const split = await Split.create({ ...req.body, userId: req.user.id });
    res.status(201).json(split);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSplits = async (req, res) => {
  try {
    const splits = await Split.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(splits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSplit = async (req, res) => {
  try {
    const updated = await Split.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSplit = async (req, res) => {
  try {
    await Split.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
