const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const validate = require('../middlewares/validate');
const { checkInterventionAccess } = require('../middlewares/ownership');
const {
  createInterventionSchema,
  changeStatutSchema,
  createNoteSchema,
} = require('../validators/intervention.validator');
const {
  listInterventions,
  create,
  getNearby,
  getById,
  take,
  changeStatut,
  createNote,
} = require('../controllers/interventions.controller');

router.get('/', auth, role('client', 'technicien'), listInterventions);
router.post('/', auth, role('client'), validate(createInterventionSchema), create);
router.get('/proches', auth, role('technicien'), getNearby);
router.get('/:id', auth, role('client', 'technicien'), checkInterventionAccess, getById);
router.patch('/:id/prise-en-charge', auth, role('technicien'), take);
router.patch('/:id/statut', auth, role('technicien'), validate(changeStatutSchema), changeStatut);
router.post('/:id/notes', auth, role('client', 'technicien'), validate(createNoteSchema), createNote);

module.exports = router;