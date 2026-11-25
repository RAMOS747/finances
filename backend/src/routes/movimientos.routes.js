const router = require('express').Router();
const h = require('../middlewares/asyncHandler');
const auth = require('../middlewares/auth');
const c = require('../controllers/movimientos.controller');

router.get('/', auth, h(c.listar));
router.post('/', auth, h(c.crear));
router.put('/:id', auth, h(c.actualizar));
router.delete('/:id', auth, h(c.eliminar));

module.exports = router;
