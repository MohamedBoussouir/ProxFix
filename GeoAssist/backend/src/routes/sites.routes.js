const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const validate = require('../middlewares/validate');
const { checkSiteOwner } = require('../middlewares/ownership');
const { createSiteSchema, updateSiteSchema } = require('../validators/site.validator');
const { listSites, createSite, updateSite } = require('../controllers/sites.controller');

router.get('/', auth, role('client'), listSites);
router.post('/', auth, role('client'), validate(createSiteSchema), createSite);
router.patch('/:id', auth, role('client'), checkSiteOwner, validate(updateSiteSchema), updateSite);

module.exports = router;