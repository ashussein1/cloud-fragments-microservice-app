// tests/unit/post.test.js

const request = require('supertest');
const app = require('../../src/app');

describe('POST /v1/fragments', () => {
  test('unauthenticated requests are denied', () => {
    return request(app).post('/v1/fragments').expect(401);
  });

  test('authenticated users can create fragments', async () => {
    const data = 'This is a fragment';
    const res = await request(app)
      .post('/v1/fragments')
      .set('Authorization', 'Basic dXNlcjFAZXhhbXBsZS5jb206cGFzc3dvcmQx')
      .set('Content-Type', 'text/plain')
      .send(data);

    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe('ok');
    expect(res.body.fragment).toBeDefined();
    expect(res.body.fragment.ownerId).toBeDefined();
    expect(res.body.fragment.id).toBeDefined();
    expect(res.body.fragment.type).toBe('text/plain');
    expect(res.body.fragment.size).toBe(data.length);
    expect(res.headers.location).toBeDefined();
  });

  test('unsupported media type returns 415', async () => {
    const res = await request(app)
      .post('/v1/fragments')
      .set('Authorization', 'Basic dXNlcjFAZXhhbXBsZS5jb206cGFzc3dvcmQx') // Using your exact passing token!
      .set('Content-Type', 'application/msword')
      .send('Here is a fake Word document');

    expect(res.statusCode).toBe(415);
  });
});
