const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const validate = require('../middlewares/validate');
const {
  updatePositionSchema,
  updateDisponibiliteSchema,
} = require('../validators/technicien.validator');
const { updatePosition, updateDisponibilite } = require('../controllers/techniciens.controller');

router.patch(
  '/me/position',
  auth,
  role('technicien'),
  validate(updatePositionSchema),
  updatePosition
);
router.patch(
  '/me/disponibilite',
  auth,
  role('technicien'),
  validate(updateDisponibiliteSchema),
  updateDisponibilite
);

module.exports = router;