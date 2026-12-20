const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.use('/api/products', productRoutes);

// Middleware 404 : toute route inconnue
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

module.exports = app;