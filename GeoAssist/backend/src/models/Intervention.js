const mongoose = require('mongoose');

const STATUTS = ['a_prendre_en_charge', 'affectee', 'en_cours', 'terminee'];

const noteSchema = new mongoose.Schema({
  texte: {
    type: String,
    required: true,
    minlength: 1,
    maxlength: 1000,
    trim: true,
  },
  auteur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const historiqueStatutSchema = new mongoose.Schema({
  statut: {
    type: String,
    enum: STATUTS,
    required: true,
  },
  acteur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const interventionSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    site: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Site',
      required: true,
    },
    secteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Secteur',
      required: true,
    },
    technicien: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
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
    statut: {
      type: String,
      enum: STATUTS,
      default: 'a_prendre_en_charge',
    },
    notes: {
      type: [noteSchema],
      default: [],
    },
    historique: {
      type: [historiqueStatutSchema],
      default: [],
    },
    dateCloture: {
      type: Date,
      default: null,
    },
  },
  { timestamps: { createdAt: 'dateCreation', updatedAt: 'updatedAt' } }
);

interventionSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Intervention', interventionSchema);