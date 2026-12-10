const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const User = require('../src/models/User');
const Secteur = require('../src/models/Secteur');
const Site = require('../src/models/Site');
const Intervention = require('../src/models/Intervention');

describe('Intervention - Status Transitions', () => {
  let techToken;
  let techId;
  let clientId;
  let siteId;
  let secteurId;
  let interventionId;

  beforeAll(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);
    }

    await User.deleteMany({
      email: { $in: ['test-tech-st@geoassist.test', 'test-client-st@geoassist.test'] },
    });
    await Secteur.deleteMany({ code: 'TSTST' });

    const client = await User.create({
      name: 'Client ST',
      email: 'test-client-st@geoassist.test',
      password: 'Password123!',
      role: 'client',
    });
    clientId = client._id;

    const tech = await User.create({
      name: 'Tech ST',
      email: 'test-tech-st@geoassist.test',
      password: 'Password123!',
      role: 'technicien',
      disponible: true,
      location: { type: 'Point', coordinates: [-7.6188, 33.5731] },
    });
    techId = tech._id;

    const secteur = await Secteur.create({
      code: 'TSTST',
      libelle: 'Test Secteur ST',
      actif: true,
    });
    secteurId = secteur._id;

    const site = await Site.create({
      nom: 'Site ST',
      adresse: 'Casablanca',
      client: clientId,
      secteur: secteurId,
      location: { type: 'Point', coordinates: [-7.615, 33.575] },
      estFige: true,
    });
    siteId = site._id;

    const intervention = await Intervention.create({
      titre: 'Intervention Statut',
      description: 'Desc',
      client: clientId,
      site: siteId,
      secteur: secteurId,
      technicien: techId,
      location: { type: 'Point', coordinates: [-7.615, 33.575] },
      statut: 'affectee',
    });
    interventionId = intervention._id;

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'test-tech-st@geoassist.test',
      password: 'Password123!',
    });
    techToken = loginRes.body.token;
  });

  afterAll(async () => {
    await Intervention.deleteMany({ _id: interventionId });
    await Site.deleteMany({ _id: siteId });
    await Secteur.deleteMany({ _id: secteurId });
    await User.deleteMany({
      email: { $in: ['test-tech-st@geoassist.test', 'test-client-st@geoassist.test'] },
    });
    await mongoose.connection.close();
  });

  test('Should reject jumping directly from affectee to terminee', async () => {
    const res = await request(app)
      .patch(`/api/interventions/${interventionId}/statut`)
      .set('Authorization', `Bearer ${techToken}`)
      .send({ statut: 'terminee' });

    expect(res.statusCode).toBe(400);
  });

  test('Should transition from affectee to en_cours', async () => {
    const res = await request(app)
      .patch(`/api/interventions/${interventionId}/statut`)
      .set('Authorization', `Bearer ${techToken}`)
      .send({ statut: 'en_cours' });

    expect(res.statusCode).toBe(200);
    expect(res.body.statut).toBe('en_cours');
  });

  test('Should transition from en_cours to terminee and set dateCloture', async () => {
    const res = await request(app)
      .patch(`/api/interventions/${interventionId}/statut`)
      .set('Authorization', `Bearer ${techToken}`)
      .send({ statut: 'terminee' });

    expect(res.statusCode).toBe(200);
    expect(res.body.statut).toBe('terminee');
    expect(res.body.dateCloture).toBeTruthy();
  });
});