const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const { listSecteurs } = require('../controllers/secteurs.controller');

router.get('/', auth, role('client'), listSecteurs);

module.exports = router;