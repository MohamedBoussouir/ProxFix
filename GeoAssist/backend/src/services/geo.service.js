const Intervention = require('../models/Intervention');

const findNearbyInterventions = async (coordinates, radiusKm = 10) => {
  const [lng, lat] = coordinates;
  const maxDistanceMeters = Number(radiusKm) * 1000;

  const results = await Intervention.aggregate([
    {
      $geoNear: {
        near: {
          type: 'Point',
          coordinates: [Number(lng), Number(lat)],
        },
        distanceField: 'distanceMeters',
        maxDistance: maxDistanceMeters,
        spherical: true,
        query: {
          statut: 'a_prendre_en_charge',
          technicien: null,
        },
      },
    },
    { $limit: 5 },
    {
      $project: {
        titre: 1,
        description: 1,
        statut: 1,
        secteur: 1,
        site: 1,
        location: 1,
        dateCreation: 1,
        distanceKm: { $round: [{ $divide: ['$distanceMeters', 1000] }, 2] },
      },
    },
  ]);

  return results;
};

module.exports = {
  findNearbyInterventions,
};