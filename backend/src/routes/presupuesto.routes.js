const router = require('express').Router();
const h = require('../middlewares/asyncHandler');
const auth = require('../middlewares/auth');
const c = require('../controllers/presupuesto.controller');

router.get('/presupuesto', auth, h(c.estado));
router.put('/presupuesto', auth, h(c.guardar));
router.get('/presupuestos', auth, h(c.listar));
router.get('/notificaciones', auth, h(c.notificaciones));

module.exports = router;
