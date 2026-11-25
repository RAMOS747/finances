const router = require('express').Router();
const h = require('../middlewares/asyncHandler');
const auth = require('../middlewares/auth');
const c = require('../controllers/categorias.controller');

router.get('/', auth, h(c.listar));
router.post('/', auth, h(c.crear));

module.exports = router;
