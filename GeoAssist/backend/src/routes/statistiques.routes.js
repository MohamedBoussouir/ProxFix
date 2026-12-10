const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const { secteursStats } = require('../controllers/statistiques.controller');

router.get('/secteurs', auth, role('client'), secteursStats);

module.exports = router;