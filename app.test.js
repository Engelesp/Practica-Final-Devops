const request = require('supertest');
const app = require('./app');

describe('API Hola Mundo', () => {

  test('GET / retorna Hola Mundo con status 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Hola Mundo!');
  });

  test('GET / retorna timestamp válido', async () => {
    const res = await request(app).get('/');
    expect(res.body.timestamp).toBeDefined();
  });

  test('GET /health retorna healthy', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  test('Ruta inexistente retorna 404', async () => {
    const res = await request(app).get('/no-existe');
    expect(res.statusCode).toBe(404);
  });

});