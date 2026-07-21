// tests/unit/get.test.js

const request = require('supertest');
const app = require('../../src/app');

describe('GET /v1/fragments', () => {
  test('unauthenticated requests are denied', () => {
    return request(app).get('/v1/fragments').expect(401);
  });

  test('authenticated users get a fragments array', async () => {
    const res = await request(app).get('/v1/fragments').auth('user1@example.com', 'password1');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(Array.isArray(res.body.fragments)).toBe(true);
  });
});

describe('GET /v1/fragments/:id', () => {
  test('unauthenticated requests are denied', () => {
    return request(app).get('/v1/fragments/1234').expect(401);
  });

  test('authenticated users can get a fragment by id', async () => {
    // 1. Create a fragment first
    const data = 'This is a piece of text';
    const postRes = await request(app)
      .post('/v1/fragments')
      .auth('user1@example.com', 'password1')
      .set('Content-Type', 'text/plain')
      .send(data);

    const fragmentId = postRes.body.fragment.id;

    // 2. Try to get it back
    const res = await request(app)
      .get(`/v1/fragments/${fragmentId}`)
      .auth('user1@example.com', 'password1');

    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/plain/);
    expect(res.text).toBe(data);
  });

  test('requests for non-existent fragments return 404', async () => {
    const res = await request(app)
      .get('/v1/fragments/this-id-does-not-exist')
      .auth('user1@example.com', 'password1');

    expect(res.statusCode).toBe(404);
  });
});
