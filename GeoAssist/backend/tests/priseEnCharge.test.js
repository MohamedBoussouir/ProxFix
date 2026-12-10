const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const User = require('../src/models/User');
const Secteur = require('../src/models/Secteur');
const Site = require('../src/models/Site');
const Intervention = require('../src/models/Intervention');

describe('Intervention - Prise en charge', () => {
  let techToken;
  let clientId;
  let siteId;
  let secteurId;
  let intervention1Id;
  let intervention2Id;

  beforeAll(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);
    }

    await User.deleteMany({
      email: { $in: ['test-tech-pec@geoassist.test', 'test-client-pec@geoassist.test'] },
    });
    await Secteur.deleteMany({ code: 'TSTPEC' });

    const client = await User.create({
      name: 'Client PEC',
      email: 'test-client-pec@geoassist.test',
      password: 'Password123!',
      role: 'client',
    });
    clientId = client._id;

    await User.create({
      name: 'Tech PEC',
      email: 'test-tech-pec@geoassist.test',
      password: 'Password123!',
      role: 'technicien',
      disponible: false,
      location: { type: 'Point', coordinates: [-7.6188, 33.5731] },
    });

    const secteur = await Secteur.create({
      code: 'TSTPEC',
      libelle: 'Test Secteur PEC',
      actif: true,
    });
    secteurId = secteur._id;

    const site = await Site.create({
      nom: 'Site PEC',
      adresse: 'Casablanca',
      client: clientId,
      secteur: secteurId,
      location: { type: 'Point', coordinates: [-7.615, 33.575] },
      estFige: true,
    });
    siteId = site._id;

    const i1 = await Intervention.create({
      titre: 'Intervention 1',
      description: 'Desc 1',
      client: clientId,
      site: siteId,
      secteur: secteurId,
      location: { type: 'Point', coordinates: [-7.615, 33.575] },
      statut: 'a_prendre_en_charge',
    });
    intervention1Id = i1._id;

    const i2 = await Intervention.create({
      titre: 'Intervention 2',
      description: 'Desc 2',
      client: clientId,
      site: siteId,
      secteur: secteurId,
      location: { type: 'Point', coordinates: [-7.616, 33.576] },
      statut: 'a_prendre_en_charge',
    });
    intervention2Id = i2._id;

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'test-tech-pec@geoassist.test',
      password: 'Password123!',
    });
    techToken = loginRes.body.token;
  });

  afterAll(async () => {
    await Intervention.deleteMany({ site: siteId });
    await Site.deleteMany({ _id: siteId });
    await Secteur.deleteMany({ _id: secteurId });
    await User.deleteMany({
      email: { $in: ['test-tech-pec@geoassist.test', 'test-client-pec@geoassist.test'] },
    });
    await mongoose.connection.close();
  });

  test('Should fail if technician is not disponible', async () => {
    const res = await request(app)
      .patch(`/api/interventions/${intervention1Id}/prise-en-charge`)
      .set('Authorization', `Bearer ${techToken}`);

    expect(res.statusCode).toBe(400);
  });

  test('Should succeed when technician is disponible and has no active mission', async () => {
    await request(app)
      .patch('/api/techniciens/me/disponibilite')
      .set('Authorization', `Bearer ${techToken}`)
      .send({ disponible: true });

    const res = await request(app)
      .patch(`/api/interventions/${intervention1Id}/prise-en-charge`)
      .set('Authorization', `Bearer ${techToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.statut).toBe('affectee');
    expect(res.body.technicien).toBeTruthy();
  });

  test('Should return 409 if technician already has an active intervention', async () => {
    const res = await request(app)
      .patch(`/api/interventions/${intervention2Id}/prise-en-charge`)
      .set('Authorization', `Bearer ${techToken}`);

    expect(res.statusCode).toBe(409);
  });
});