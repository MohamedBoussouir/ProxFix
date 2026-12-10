const { getStatsBySecteur } = require('../services/stats.service');

const secteursStats = async (req, res, next) => {
  try {
    const { from, to, secteurId } = req.query;
    const stats = await getStatsBySecteur(req.user._id, { from, to, secteurId });
    return res.status(200).json(stats);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  secteursStats,
};