const store = require('../data/products');

// GET /api/products
const listProducts = (req, res) => {
  res.json(store.getAll());
};

// GET /api/products/:id
const getProduct = (req, res) => {
  const product = store.getById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Produit non trouvé' });
  }
  res.json(product);
};

// POST /api/products
const createProduct = (req, res) => {
  const { name, price, category } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res
      .status(400)
      .json({ error: 'Le nom est requis (min. 2 caractères)' });
  }
  if (typeof price !== 'number' || price <= 0) {
    return res
      .status(400)
      .json({ error: 'Le prix doit être un nombre positif' });
  }

  const product = store.add({
    name: name.trim(),
    price,
    category: category || 'Autre',
  });
  res.status(201).json(product);
};

// DELETE /api/products/:id
const deleteProduct = (req, res) => {
  const ok = store.remove(req.params.id);
  if (!ok) {
    return res.status(404).json({ error: 'Produit non trouvé' });
  }
  res.status(204).send();
};

module.exports = { listProducts, getProduct, createProduct, deleteProduct };