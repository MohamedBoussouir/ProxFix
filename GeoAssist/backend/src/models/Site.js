const mongoose = require('mongoose');

const siteSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true,
    },
    adresse: {
      type: String,
      required: true,
      trim: true,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    secteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Secteur',
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
      },
      coordinates: {
        type: [Number], 
        required: true,
        validate: {
          validator: function (coords) {
            if (!Array.isArray(coords) || coords.length !== 2) return false;
            const [lng, lat] = coords;
            return lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90;
          },
          message: 'Coordinates must be [longitude, latitude] within valid bounds.',
        },
      },
    },
    estFige: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

siteSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Site', siteSchema);