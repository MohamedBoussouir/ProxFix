require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Secteur = require('../models/Secteur');
const Site = require('../models/Site');
const Intervention = require('../models/Intervention');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      Intervention.deleteMany({}),
      Site.deleteMany({}),
      Secteur.deleteMany({}),
      User.deleteMany({}),
    ]);

    const client = await User.create({
      name: 'Client Demo',
      email: 'client@geoassist.test',
      password: 'Password123!',
      role: 'client',
    });

    const technicien = await User.create({
      name: 'Tech Demo',
      email: 'tech@geoassist.test',
      password: 'Password123!',
      role: 'technicien',
      disponible: true,
      location: {
        type: 'Point',
        coordinates: [-7.6188, 33.5731], 
      },
      locationUpdatedAt: new Date(),
    });

    const secteurReseau = await Secteur.create({
      code: 'NET',
      libelle: 'Réseau & Télécoms',
      actif: true,
    });

    const secteurEnergie = await Secteur.create({
      code: 'PWR',
      libelle: 'Énergie & Onduleurs',
      actif: true,
    });

    const secteurArchive = await Secteur.create({
      code: 'OLD',
      libelle: 'Ancien Secteur',
      actif: false,
    });

    const site1 = await Site.create({
      nom: 'Agence Centre',
      adresse: 'Bd Mohammed V, Casablanca',
      client: client._id,
      secteur: secteurReseau._id,
      location: {
        type: 'Point',
        coordinates: [-7.6114, 33.5899],
      },
      estFige: true,
    });

    const site2 = await Site.create({
      nom: 'Dépôt Nord',
      adresse: 'Zone Industrielle, Casablanca',
      client: client._id,
      secteur: secteurEnergie._id,
      location: {
        type: 'Point',
        coordinates: [-7.635, 33.595],
      },
      estFige: false,
    });

    await Site.create({
      nom: 'Site Secteur Inactif',
      adresse: 'Quartier Maarif, Casablanca',
      client: client._id,
      secteur: secteurArchive._id,
      location: {
        type: 'Point',
        coordinates: [-7.632, 33.582],
      },
      estFige: false,
    });

    
    await Intervention.create({
      titre: 'Coupure fibre optique',
      description: 'Perte de connexion principale à l’agence',
      client: client._id,
      site: site1._id,
      secteur: secteurReseau._id,
      technicien: null,
      location: site1.location,
      statut: 'a_prendre_en_charge',
      historique: [
        {
          statut: 'a_prendre_en_charge',
          acteur: client._id,
          date: new Date(),
        },
      ],
    });

    await Intervention.create({
      titre: 'Vérification onduleur UPS',
      description: 'Alarme batterie sur le rack principal',
      client: client._id,
      site: site2._id,
      secteur: secteurEnergie._id,
      technicien: null,
      location: site2.location,
      statut: 'a_prendre_en_charge',
      historique: [
        {
          statut: 'a_prendre_en_charge',
          acteur: client._id,
          date: new Date(),
        },
      ],
    });

    console.log('Seed completed successfully!');
    console.log('Client login: client@geoassist.test / Password123!');
    console.log('Tech login:   tech@geoassist.test / Password123!');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seedData();