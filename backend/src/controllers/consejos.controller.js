const Consejo = require('../models/consejo.model');

exports.listar = async (req, res) => res.json(await Consejo.listar());
