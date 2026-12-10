const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { loginSchema } = require('../validators/auth.validator');
const { login, getMe } = require('../controllers/auth.controller');

router.post('/login', validate(loginSchema), login);
router.get('/me', auth, getMe);

module.exports = router;