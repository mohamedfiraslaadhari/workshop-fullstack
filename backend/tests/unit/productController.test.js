const { mockRequest, mockResponse } = require('./helpers');
const store = require('../../src/data/products');
const {
  listProducts,
  getProduct,
  createProduct,
  deleteProduct,
} = require('../../src/controllers/productController');

describe('productController (unitaires)', () => {
  beforeEach(() => {
    store.reset(); // isolation entre les tests
  });

  test('listProducts retourne tous les produits', () => {
    const req = mockRequest();
    const res = mockResponse();

    listProducts(req, res);

    expect(res.json).toHaveBeenCalled();
    expect(res.json.mock.calls[0][0]).toHaveLength(3);
  });

  test("getProduct retourne 404 si le produit n'existe pas", () => {
    const req = mockRequest({ params: { id: '999' } });
    const res = mockResponse();

    getProduct(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Produit non trouvé' });
  });

  test('createProduct valide les entrées (nom trop court)', () => {
    const req = mockRequest({ body: { name: 'X', price: 100 } });
    const res = mockResponse();

    createProduct(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Le nom est requis (min. 2 caractères)',
    });
  });

  test('createProduct crée un produit valide', () => {
    const req = mockRequest({
      body: { name: 'Canapé', price: 49999, category: 'Mobilier' },
    });
    const res = mockResponse();

    createProduct(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    const created = res.json.mock.calls[0][0];
    expect(created.name).toBe('Canapé');
    expect(created.id).toBe(4);
  });

  test('deleteProduct supprime un produit existant', () => {
    const req = mockRequest({ params: { id: '1' } });
    const res = mockResponse();

    deleteProduct(req, res);

    expect(res.status).toHaveBeenCalledWith(204);
    expect(store.getAll()).toHaveLength(2);
  });
});