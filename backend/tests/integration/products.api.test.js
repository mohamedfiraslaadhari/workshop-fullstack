const request = require('supertest');
const app = require('../../src/app');
const store = require('../../src/data/products');

describe('API /api/products (intégration)', () => {
  beforeEach(() => store.reset());

  test('GET /api/products renvoie 200 et la liste', async () => {
    const response = await request(app).get('/api/products');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(3);
    expect(response.body[0]).toHaveProperty('name', 'Chaise');
  });

  test('GET /api/products/1 renvoie un produit', async () => {
    const response = await request(app).get('/api/products/1');

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Chaise');
  });

  test('GET /api/products/999 renvoie 404', async () => {
    const response = await request(app).get('/api/products/999');

    expect(response.status).toBe(404);
  });

  test('POST /api/products crée un produit et renvoie 201', async () => {
    const newProduct = { name: 'Bureau', price: 19999, category: 'Mobilier' };

    const response = await request(app).post('/api/products').send(newProduct);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject(newProduct);
    expect(response.body.id).toBe(4);
  });

  test('POST /api/products avec nom vide renvoie 400', async () => {
    const response = await request(app)
      .post('/api/products')
      .send({ name: '', price: 100 });

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/nom/i);
  });

  test('DELETE /api/products/1 renvoie 204 puis la liste se réduit', async () => {
    const del = await request(app).delete('/api/products/1');
    expect(del.status).toBe(204);

    const list = await request(app).get('/api/products');
    expect(list.body).toHaveLength(2);
  });
});