const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const locationSchema = Joi.object({
  type: Joi.string().valid('Point').required(),
  coordinates: Joi.array().items(Joi.number()).length(2).required(),
});

const createSiteSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).optional(),
  address: Joi.string().trim().min(3).max(255).optional(),
  secteur: objectId.optional(),
  latitude: Joi.number().min(-90).max(90).optional(),
  longitude: Joi.number().min(-180).max(180).optional(),

  nom: Joi.string().trim().min(2).max(120).optional(),
  adresse: Joi.string().trim().min(3).max(255).optional(),
  secteurId: objectId.optional(),
  location: locationSchema.optional(),
}).or('name', 'nom')
  .or('address', 'adresse');

const updateSiteSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120),
  address: Joi.string().trim().min(3).max(255),
  secteur: objectId,
  latitude: Joi.number().min(-90).max(90),
  longitude: Joi.number().min(-180).max(180),
  nom: Joi.string().trim().min(2).max(120),
  adresse: Joi.string().trim().min(3).max(255),
  secteurId: objectId,
  location: locationSchema,
}).min(1);

module.exports = {
  createSiteSchema,
  updateSiteSchema,
};