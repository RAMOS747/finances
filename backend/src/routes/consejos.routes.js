const router = require('express').Router();
const h = require('../middlewares/asyncHandler');
const c = require('../controllers/consejos.controller');

router.get('/', h(c.listar));

module.exports = router;
