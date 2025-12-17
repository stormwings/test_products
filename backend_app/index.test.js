const request = require('supertest');
const app = require('./index');

describe('GET', () => {
  it('should return products list', async () => {
    const res = await request(app).get('/products');
    
    expect(res.statusCode).toBe(200);
    expect(res.body.isSuccess).toBe(true);
    expect(res.body.data.products).toBeDefined();
  });
});

describe('POST', () => {
  it('should add a valid review to product', async () => {
    const review = { reviewer: 'test user', rating: 4, comment: 'good product' };
    const res = await request(app).post('/products/1/reviews').send(review);
    
    expect(res.statusCode).toBe(201);
    expect(res.body.isSuccess).toBe(true);
    expect(res.body.data.product.reviews).toContainEqual(review);
  });
});
