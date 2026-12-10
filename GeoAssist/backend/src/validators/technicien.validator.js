const Joi = require('joi');

const updatePositionSchema = Joi.object({
  latitude: Joi.number().min(-90).max(90).optional(),
  longitude: Joi.number().min(-180).max(180).optional(),
  coordinates: Joi.array().items(Joi.number()).length(2).optional(),
})
  .or('coordinates', 'latitude')
  .and('latitude', 'longitude');

const updateDisponibiliteSchema = Joi.object({
  disponible: Joi.boolean().required(),
});

module.exports = {
  updatePositionSchema,
  updateDisponibiliteSchema,
};