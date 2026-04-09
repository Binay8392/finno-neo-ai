const router = require('express').Router();
const auth = require('../middleware/auth');
const { categorize, insights } = require('../controllers/aiController');

router.post('/categorize', auth, categorize);
router.get('/insights', auth, insights);

module.exports = router;
