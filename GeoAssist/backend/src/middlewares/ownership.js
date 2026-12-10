const Site = require('../models/Site');
const Intervention = require('../models/Intervention');

const checkSiteOwner = async (req, res, next) => {
  try {
    const site = await Site.findById(req.params.id);
    if (!site) {
      return res.status(404).json({ message: 'Site not found' });
    }

    if (site.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You do not own this site' });
    }

    req.site = site;
    next();
  } catch (err) {
    next(err);
  }
};

const checkInterventionAccess = async (req, res, next) => {
  try {
    const intervention = await Intervention.findById(req.params.id);
    if (!intervention) {
      return res.status(404).json({ message: 'Intervention not found' });
    }

    const userId = req.user._id.toString();
    const isOwnerClient = req.user.role === 'client' && intervention.client?.toString() === userId;
    const isAssignedTech = req.user.role === 'technicien' && intervention.technicien?.toString() === userId;

    if (!isOwnerClient && !isAssignedTech) {
      return res.status(403).json({ message: 'Access denied to this intervention' });
    }

    req.intervention = intervention;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  checkSiteOwner,
  checkInterventionAccess,
};