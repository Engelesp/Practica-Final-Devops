const request = require('supertest');
const app = require('./app');

describe('API Hola Mundo', () => {

  test('GET / retorna status 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
  });

  test('GET / retorna HTML (content-type text/html)', async () => {
    const res = await request(app).get('/');
    expect(res.headers['content-type']).toMatch(/html/);
  });

  test('GET / el HTML contiene "Hola Mundo"', async () => {
    const res = await request(app).get('/');
    expect(res.text).toContain('Hola Mundo');
  });

  test('GET /health retorna status healthy', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  test('Ruta inexistente retorna 404', async () => {
    const res = await request(app).get('/no-existe');
    expect(res.statusCode).toBe(404);
  });

});