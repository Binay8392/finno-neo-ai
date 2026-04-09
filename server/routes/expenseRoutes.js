const router = require('express').Router();
const auth = require('../middleware/auth');
const { createExpense, getExpenses, updateExpense, deleteExpense, getInsights } = require('../controllers/expenseController');

router.use(auth);

router.post('/', createExpense);
router.get('/', getExpenses);
router.get('/insights', getInsights);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
