const Secteur = require('../models/Secteur');

const listSecteurs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.actif === 'true') {
      filter.actif = true;
    } else if (req.query.actif === 'false') {
      filter.actif = false;
    }

    const secteurs = await Secteur.find(filter).sort({ libelle: 1 });
    return res.status(200).json(secteurs);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listSecteurs,
};