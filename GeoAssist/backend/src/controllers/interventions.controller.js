const Intervention = require('../models/Intervention');
const {
  createIntervention,
  takeIntervention,
  updateInterventionStatus,
  addNote,
} = require('../services/intervention.service');
const { findNearbyInterventions } = require('../services/geo.service');

const listInterventions = async (req, res, next) => {
  try {
    const filter = {};

    if (req.user.role === 'client') {
      filter.client = req.user._id;
    } else if (req.user.role === 'technicien') {
      filter.technicien = req.user._id;
    }

    if (req.query.statut) {
      filter.statut = req.query.statut;
    }
    if (req.query.secteurId) {
      filter.secteur = req.query.secteurId;
    }

    const items = await Intervention.find(filter)
      .populate('site', 'nom adresse')
      .populate('secteur', 'code libelle actif')
      .populate('client', 'name email')
      .populate('technicien', 'name email disponible')
      .sort({ dateCreation: -1 });

    return res.status(200).json(items);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      siteId: req.body.siteId || req.body.site,
      site: req.body.site || req.body.siteId,
      titre: req.body.titre || req.body.title,
      title: req.body.title || req.body.titre,
      priorite: req.body.priorite || req.body.priority || 'moyenne',
      priority: req.body.priority || req.body.priorite || 'medium',
    };

    const intervention = await createIntervention(req.user._id, payload);
    return res.status(201).json(intervention);
  } catch (err) {
    next(err);
  }
};

const getNearby = async (req, res, next) => {
  try {
    const radius = req.query.radius !== undefined ? Number(req.query.radius) : 10;
    if (Number.isNaN(radius) || radius < 0.1 || radius > 50) {
      return res.status(400).json({ message: 'Radius must be between 0.1 and 50 km' });
    }

    let coordinates = req.user.location?.coordinates;
    if (req.query.lng !== undefined && req.query.lat !== undefined) {
      coordinates = [Number(req.query.lng), Number(req.query.lat)];
    }

    if (!Array.isArray(coordinates) || coordinates.length !== 2) {
      return res.status(400).json({ message: 'Technician position is required for nearby search' });
    }

    const nearby = await findNearbyInterventions(coordinates, radius);
    return res.status(200).json(nearby);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const intervention = await Intervention.findById(req.intervention._id)
      .populate('site', 'nom adresse location')
      .populate('secteur', 'code libelle actif')
      .populate('client', 'name email')
      .populate('technicien', 'name email disponible')
      .populate('notes.auteur', 'name role')
      .populate('historique.acteur', 'name role');

    return res.status(200).json(intervention);
  } catch (err) {
    next(err);
  }
};

const take = async (req, res, next) => {
  try {
    const updated = await takeIntervention(req.params.id, req.user._id);
    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

const changeStatut = async (req, res, next) => {
  try {
    const statut = req.body.statut || req.body.status;
    const updated = await updateInterventionStatus(req.params.id, req.user._id, statut);
    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

const createNote = async (req, res, next) => {
  try {
    const rawNote = req.body.texte ?? req.body.contenu ?? req.body.notes;
    const texte = typeof rawNote === 'string' ? rawNote.trim() : '';

    if (!texte || texte.length > 1000) {
      return res.status(400).json({ message: 'Note text must be between 1 and 1000 characters' });
    }

    const updated = await addNote(req.params.id, req.user, texte);
    return res.status(201).json(updated);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listInterventions,
  create,
  getNearby,
  getById,
  take,
  changeStatut,
  createNote,
};