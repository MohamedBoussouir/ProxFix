const Site = require('../models/Site');
const Secteur = require('../models/Secteur');

const listSites = async (req, res, next) => {
  try {
    const sites = await Site.find({ client: req.user._id })
      .populate('secteur', 'code libelle actif')
      .sort({ createdAt: -1 });

    return res.status(200).json(sites);
  } catch (err) {
    next(err);
  }
};

const createSite = async (req, res, next) => {
  try {
    const { nom, adresse, secteurId, location } = req.body;

    if (!nom || !adresse || !secteurId || !location?.coordinates) {
      return res.status(400).json({ message: 'nom, adresse, secteurId, and location are required' });
    }

    const secteur = await Secteur.findById(secteurId);
    if (!secteur) {
      return res.status(404).json({ message: 'Secteur not found' });
    }
    if (!secteur.actif) {
      return res.status(400).json({ message: 'Cannot create a site in an inactive secteur' });
    }

    const site = await Site.create({
      nom,
      adresse,
      client: req.user._id,
      secteur: secteur._id,
      location: {
        type: 'Point',
        coordinates: location.coordinates,
      },
      estFige: false,
    });

    return res.status(201).json(site);
  } catch (err) {
    next(err);
  }
};

const updateSite = async (req, res, next) => {
  try {
    const site = req.site;
    const { nom, adresse, secteurId, location } = req.body;

    if (site.estFige && (secteurId || location)) {
      return res.status(400).json({
        message: 'Secteur and location are frozen after the first intervention',
      });
    }

    if (nom !== undefined) site.nom = nom;
    if (adresse !== undefined) site.adresse = adresse;

    if (!site.estFige) {
      if (secteurId) {
        const secteur = await Secteur.findById(secteurId);
        if (!secteur || !secteur.actif) {
          return res.status(400).json({ message: 'Selected secteur is invalid or inactive' });
        }
        site.secteur = secteur._id;
      }
      if (location?.coordinates) {
        site.location = {
          type: 'Point',
          coordinates: location.coordinates,
        };
      }
    }

    await site.save();
    return res.status(200).json(site);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listSites,
  createSite,
  updateSite,
};