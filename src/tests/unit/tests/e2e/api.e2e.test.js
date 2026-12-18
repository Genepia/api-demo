const test = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../../src/app');

test('E2E: GET / y GET /api/suma responden correctamente', async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const resRoot = await fetch(`${baseUrl}/`);
    assert.equal(resRoot.status, 200);
    const bodyRoot = await resRoot.json();
    assert.equal(bodyRoot.service, 'api demo');

    const resSuma = await fetch(`${baseUrl}/api/suma?a=7&b=8`);
    assert.equal(resSuma.status, 200);
    const bodySuma = await resSuma.json();
    assert.equal(bodySuma.resultado, 15);

    const resError = await fetch(`${baseUrl}/api/suma?a=abc&b=2`);
    assert.equal(resError.status, 400);
  } finally {
    server.close();
  }
});
