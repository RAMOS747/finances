const bad = (res, error, code = 400) => res.status(code).json({ error });

module.exports = { bad };
