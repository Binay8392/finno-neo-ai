const router = require('express').Router();
const auth = require('../middleware/auth');
const { createSplit, getSplits, updateSplit, deleteSplit } = require('../controllers/splitController');

router.use(auth);
router.post('/', createSplit);
router.get('/', getSplits);
router.put('/:id', updateSplit);
router.delete('/:id', deleteSplit);

module.exports = router;
