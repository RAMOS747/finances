const router = require('express').Router();
const h = require('../middlewares/asyncHandler');
const auth = require('../middlewares/auth');
const c = require('../controllers/auth.controller');

router.post('/registro', h(c.registro));
router.post('/login', h(c.login));
router.post('/recuperar', h(c.recuperar));
router.post('/restablecer', h(c.restablecer));
router.get('/perfil', auth, h(c.perfil));

module.exports = router;
