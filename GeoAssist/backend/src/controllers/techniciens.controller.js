const User = require('../models/User');

const updatePosition = async (req, res, next) => {
  try {
    const { coordinates } = req.body;

    if (!Array.isArray(coordinates) || coordinates.length !== 2) {
      return res.status(400).json({ message: 'coordinates must be [longitude, latitude]' });
    }

    const [lng, lat] = coordinates.map(Number);
    if (Number.isNaN(lng) || Number.isNaN(lat) || lng < -180 || lng > 180 || lat < -90 || lat > 90) {
      return res.status(400).json({ message: 'Invalid longitude or latitude values' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          location: {
            type: 'Point',
            coordinates: [lng, lat],
          },
          locationUpdatedAt: new Date(),
        },
      },
      { new: true }
    ).select('-password');

    return res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};

const updateDisponibilite = async (req, res, next) => {
  try {
    const { disponible } = req.body;

    if (typeof disponible !== 'boolean') {
      return res.status(400).json({ message: 'disponible must be a boolean (true or false)' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { disponible } },
      { new: true }
    ).select('-password');

    return res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  updatePosition,
  updateDisponibilite,
};