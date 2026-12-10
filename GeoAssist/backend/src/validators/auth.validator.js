const Joi = require('joi');

const objectId = Joi.string().hex().length(24);
const emailSchema = Joi.string().trim().lowercase().email({ tlds: { allow: false } }).required();

const loginSchema = Joi.object({
  email: emailSchema,
  password: Joi.string().min(6).required(),
});

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: emailSchema,
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('client', 'technicien').default('client'),
  secteur: objectId.optional(),
  disponible: Joi.boolean().optional(),
});

module.exports = {
  loginSchema,
  registerSchema,
};