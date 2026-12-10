const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const User = require('../src/models/User');

describe('Technicien - Position & Disponibilite', () => {
  let techToken;
  let clientToken;

  beforeAll(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);
    }

    await User.deleteMany({
      email: { $in: ['test-tech-disp@geoassist.test', 'test-client-disp@geoassist.test'] },
    });

    await User.create({
      name: 'Test Tech Disp',
      email: 'test-tech-disp@geoassist.test',
      password: 'Password123!',
      role: 'technicien',
      disponible: false,
    });

    await User.create({
      name: 'Test Client Disp',
      email: 'test-client-disp@geoassist.test',
      password: 'Password123!',
      role: 'client',
    });

    const techRes = await request(app).post('/api/auth/login').send({
      email: 'test-tech-disp@geoassist.test',
      password: 'Password123!',
    });
    techToken = techRes.body.token;

    const clientRes = await request(app).post('/api/auth/login').send({
      email: 'test-client-disp@geoassist.test',
      password: 'Password123!',
    });
    clientToken = clientRes.body.token;
  });

  afterAll(async () => {
    await User.deleteMany({
      email: { $in: ['test-tech-disp@geoassist.test', 'test-client-disp@geoassist.test'] },
    });
    await mongoose.connection.close();
  });

  test('Should update technician position with valid [lng, lat]', async () => {
    const res = await request(app)
      .patch('/api/techniciens/me/position')
      .set('Authorization', `Bearer ${techToken}`)
      .send({ coordinates: [-7.6188, 33.5731] });

    expect(res.statusCode).toBe(200);
    expect(res.body.user.location.coordinates).toEqual([-7.6188, 33.5731]);
    expect(res.body.user.locationUpdatedAt).toBeTruthy();
  });

  test('Should reject invalid position coordinates', async () => {
    const res = await request(app)
      .patch('/api/techniciens/me/position')
      .set('Authorization', `Bearer ${techToken}`)
      .send({ coordinates: [200, 120] });

    expect(res.statusCode).toBe(400);
  });

  test('Should toggle technician availability', async () => {
    const res = await request(app)
      .patch('/api/techniciens/me/disponibilite')
      .set('Authorization', `Bearer ${techToken}`)
      .send({ disponible: true });

    expect(res.statusCode).toBe(200);
    expect(res.body.user.disponible).toBe(true);
  });

  test('Should forbid client from updating technician availability', async () => {
    const res = await request(app)
      .patch('/api/techniciens/me/disponibilite')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({ disponible: true });

    expect(res.statusCode).toBe(403);
  });
});