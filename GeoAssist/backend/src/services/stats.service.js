const mongoose = require('mongoose');
const Intervention = require('../models/Intervention');
const Secteur = require('../models/Secteur');

const getStatsBySecteur = async (clientId, { from, to, secteurId } = {}) => {
  const matchStage = {
    client: new mongoose.Types.ObjectId(clientId),
  };

  if (secteurId) {
    matchStage.secteur = new mongoose.Types.ObjectId(secteurId);
  }

  if (from || to) {
    matchStage.dateCreation = {};
    if (from) matchStage.dateCreation.$gte = new Date(from);
    if (to) matchStage.dateCreation.$lte = new Date(to);
  }

  const grouped = await Intervention.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$secteur',
        total: { $sum: 1 },
        terminees: {
          $sum: { $cond: [{ $eq: ['$statut', 'terminee'] }, 1, 0] },
        },
        resolutionMinutesSum: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $eq: ['$statut', 'terminee'] },
                  { $ne: ['$dateCloture', null] },
                ],
              },
              {
                $divide: [{ $subtract: ['$dateCloture', '$dateCreation'] }, 60000],
              },
              0,
            ],
          },
        },
      },
    },
  ]);

  const secteurIds = grouped.map((g) => g._id);
  const secteurs = await Secteur.find({ _id: { $in: secteurIds } }).lean();
  const secteurMap = new Map(secteurs.map((s) => [s._id.toString(), s]));

  return grouped.map((item) => {
    const sec = secteurMap.get(item._id.toString());
    const avgResolutionMinutes =
      item.terminees > 0
        ? Number((item.resolutionMinutesSum / item.terminees).toFixed(1))
        : null;

    return {
      secteurId: item._id,
      code: sec ? sec.code : null,
      libelle: sec ? sec.libelle : 'Unknown',
      actif: sec ? sec.actif : false,
      total: item.total,
      terminees: item.terminees,
      avgResolutionMinutes,
    };
  });
};

module.exports = {
  getStatsBySecteur,
};