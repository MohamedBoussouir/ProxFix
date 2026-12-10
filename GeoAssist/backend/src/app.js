const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const secteursRoutes = require('./routes/secteurs.routes');
const sitesRoutes = require('./routes/sites.routes');
const interventionsRoutes = require('./routes/interventions.routes');
const techniciensRoutes = require('./routes/techniciens.routes');
const statistiquesRoutes = require('./routes/statistiques.routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/secteurs', secteursRoutes);
app.use('/api/sites', sitesRoutes);
app.use('/api/interventions', interventionsRoutes);
app.use('/api/techniciens', techniciensRoutes);
app.use('/api/statistiques', statistiquesRoutes);

app.use(errorHandler);

module.exports = app;