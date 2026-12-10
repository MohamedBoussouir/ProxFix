const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const createInterventionSchema = Joi.object({
  site: objectId.optional(),
  siteId: objectId.optional(),
  title: Joi.string().trim().min(3).max(150).optional(),
  titre: Joi.string().trim().min(3).max(150).optional(),
  description: Joi.string().trim().min(5).max(1000).required(),
  priority: Joi.string().valid('low', 'medium', 'high', 'urgent', 'faible', 'moyenne', 'haute', 'urgente').default('medium'),
  priorite: Joi.string().optional(),
  status: Joi.string().optional(),
  statut: Joi.string().optional(),
  notes: Joi.string().trim().max(1000).allow('').optional(),
  contenu: Joi.string().trim().max(1000).allow('').optional(),
})
  .or('site', 'siteId')
  .or('title', 'titre');

const updateInterventionSchema = Joi.object({
  status: Joi.string().valid('pending', 'in_progress', 'resolved', 'cancelled', 'a_prendre_en_charge', 'en_cours', 'terminee', 'annulee'),
  statut: Joi.string().valid('pending', 'in_progress', 'resolved', 'cancelled', 'a_prendre_en_charge', 'en_cours', 'terminee', 'annulee'),
  technicien: objectId.allow(null),
  notes: Joi.string().trim().max(1000).allow(''),
  contenu: Joi.string().trim().max(1000).allow(''),
}).min(1);

const changeStatutSchema = Joi.object({
  status: Joi.string().valid('pending', 'in_progress', 'resolved', 'cancelled', 'a_prendre_en_charge', 'en_cours', 'terminee', 'annulee'),
  statut: Joi.string().valid('pending', 'in_progress', 'resolved', 'cancelled', 'a_prendre_en_charge', 'en_cours', 'terminee', 'annulee'),
}).min(1);

const addNoteSchema = Joi.object({
  notes: Joi.string().trim().min(1).max(1000),
  contenu: Joi.string().trim().min(1).max(1000),
}).min(1);

module.exports = {
  createInterventionSchema,
  updateInterventionSchema,
  changeStatutSchema,
  addNoteSchema,
  noteSchema: addNoteSchema,
  createNoteSchema: addNoteSchema,
};