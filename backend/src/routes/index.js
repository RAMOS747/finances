const router = require('express').Router();
const h = require('../middlewares/asyncHandler');
const auth = require('../middlewares/auth');
const mov = require('../controllers/movimientos.controller');

router.use('/', require('./auth.routes'));
router.use('/categorias', require('./categorias.routes'));
router.use('/movimientos', require('./movimientos.routes'));
router.get('/resumen', auth, h(mov.resumen));
router.use('/', require('./presupuesto.routes'));
router.use('/consejos', require('./consejos.routes'));

module.exports = router;
