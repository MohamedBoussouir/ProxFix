const Intervention = require('../models/Intervention');
const Site = require('../models/Site');
const Secteur = require('../models/Secteur');
const User = require('../models/User');

const createError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const createIntervention = async (clientId, payload) => {
  const site = await Site.findById(payload.siteId);
  if (!site) {
    throw createError(404, 'Site not found');
  }
  if (site.client.toString() !== clientId.toString()) {
    throw createError(403, 'You do not own this site');
  }

  const secteur = await Secteur.findById(site.secteur);
  if (!secteur || !secteur.actif) {
    throw createError(400, 'Site sector is inactive or does not exist');
  }

  const location = payload.location || site.location;

  const intervention = await Intervention.create({
    titre: payload.titre,
    description: payload.description,
    client: clientId,
    site: site._id,
    secteur: secteur._id,
    technicien: null,
    location,
    statut: 'a_prendre_en_charge',
    historique: [
      {
        statut: 'a_prendre_en_charge',
        acteur: clientId,
        date: new Date(),
      },
    ],
  });

  if (!site.estFige) {
    site.estFige = true;
    await site.save();
  }

  return intervention;
};

const takeIntervention = async (interventionId, techId) => {
  const tech = await User.findById(techId);
  if (!tech || tech.role !== 'technicien') {
    throw createError(403, 'Only technicians can take interventions');
  }
  if (!tech.disponible) {
    throw createError(400, 'Technician must be available to take an intervention');
  }
  if (!tech.location || !Array.isArray(tech.location.coordinates) || tech.location.coordinates.length !== 2) {
    throw createError(400, 'Technician position is not set');
  }

  const activeMission = await Intervention.findOne({
    technicien: techId,
    statut: { $in: ['affectee', 'en_cours'] },
  });
  if (activeMission) {
    throw createError(409, 'Technician already has an active intervention');
  }

  const updated = await Intervention.findOneAndUpdate(
    {
      _id: interventionId,
      statut: 'a_prendre_en_charge',
      technicien: null,
    },
    {
      $set: {
        technicien: techId,
        statut: 'affectee',
      },
      $push: {
        historique: {
          statut: 'affectee',
          acteur: techId,
          date: new Date(),
        },
      },
    },
    { new: true }
  );

  if (!updated) {
    throw createError(409, 'Intervention is no longer available to take');
  }

  return updated;
};

const updateInterventionStatus = async (interventionId, techId, nextStatut) => {
  const intervention = await Intervention.findById(interventionId);
  if (!intervention) {
    throw createError(404, 'Intervention not found');
  }

  if (!intervention.technicien || intervention.technicien.toString() !== techId.toString()) {
    throw createError(403, 'You are not assigned to this intervention');
  }

  const currentStatut = intervention.statut;
  const isValidTransition =
    (currentStatut === 'affectee' && nextStatut === 'en_cours') ||
    (currentStatut === 'en_cours' && nextStatut === 'terminee');

  if (!isValidTransition) {
    throw createError(400, `Invalid status transition from ${currentStatut} to ${nextStatut}`);
  }

  intervention.statut = nextStatut;
  intervention.historique.push({
    statut: nextStatut,
    acteur: techId,
    date: new Date(),
  });

  if (nextStatut === 'terminee') {
    intervention.dateCloture = new Date();
  }

  await intervention.save();
  return intervention;
};

const addNote = async (interventionId, user, texte) => {
  const intervention = await Intervention.findById(interventionId);
  if (!intervention) {
    throw createError(404, 'Intervention not found');
  }

  const userId = user._id.toString();
  const isClientOwner = user.role === 'client' && intervention.client.toString() === userId;
  const isAssignedTech =
    user.role === 'technicien' && intervention.technicien && intervention.technicien.toString() === userId;

  if (!isClientOwner && !isAssignedTech) {
    throw createError(403, 'You are not authorized to add notes to this intervention');
  }

  if (intervention.statut === 'terminee') {
    throw createError(400, 'Cannot add notes to a closed intervention');
  }

  intervention.notes.push({
    texte,
    auteur: user._id,
    date: new Date(),
  });

  await intervention.save();
  return intervention;
};

module.exports = {
  createIntervention,
  takeIntervention,
  updateInterventionStatus,
  addNote,
};