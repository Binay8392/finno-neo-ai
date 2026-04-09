const Expense = require('../models/Expense');

exports.getAnalytics = async (req, res) => {
  try {
    const matchStage = { userId: req.user.id };
    const data = await Expense.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            month: { $month: '$date' },
            year: { $year: '$date' },
            category: '$category',
          },
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: { month: '$_id.month', year: '$_id.year' },
          categories: {
            $push: { category: '$_id.category', total: '$total', count: '$count' },
          },
          monthlyTotal: { $sum: '$total' },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
    ]);

    const monthlySpending = data.map((d) => ({
      month: `${d._id.year}-${String(d._id.month).padStart(2, '0')}`,
      total: d.monthlyTotal,
    }));
    const latest = data[0];
    const categoryBreakdown = latest
      ? latest.categories.map((c) => ({ category: c.category, total: c.total }))
      : [];

    res.json({ monthlySpending, categoryBreakdown });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
