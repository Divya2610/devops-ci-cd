const request = require('supertest');
const app = require('./app');

Test('GET / should return Hello from GitHub Actions CI/CD!', async () => {
  const response = await request(app).get('/');
  expect(response.statusCode).toBe(200);
  expect(response.text).toBe('Hello from GitHub Actions CI/CD!');
});

