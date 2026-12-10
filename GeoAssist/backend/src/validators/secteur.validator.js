const Joi = require('joi');

const createSecteurSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).optional(),
  libelle: Joi.string().trim().min(2).max(100).optional(),
  code: Joi.string().trim().min(2).max(30).optional(),
  description: Joi.string().trim().max(500).allow('').optional(),
  actif: Joi.boolean().optional(),
}).or('name', 'libelle');

const updateSecteurSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  libelle: Joi.string().trim().min(2).max(100),
  code: Joi.string().trim().min(2).max(30),
  description: Joi.string().trim().max(500).allow(''),
  actif: Joi.boolean(),
}).min(1);

module.exports = {
  createSecteurSchema,
  updateSecteurSchema,
};