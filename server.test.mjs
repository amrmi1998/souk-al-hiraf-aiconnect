import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import test from 'node:test';
import { handleRequest } from './server.mjs';

test('health, products, and MCP structured content work over HTTP', async (t) => {
  const server = createServer(handleRequest);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const health = await fetch(`${base}/api/health`).then((response) => response.json());
  assert.equal(health.ok, true);
  assert.deepEqual(health.tools, ['search_products', 'get_product', 'estimate_delivery']);

  const products = await fetch(`${base}/api/products`).then((response) => response.json());
  assert.equal(products.products.length, 12);

  const mcp = await fetch(`${base}/api/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({
      jsonrpc: '2.0', id: 1, method: 'tools/call',
      params: { name: 'search_products', arguments: { query: 'فخار', sort: 'price-asc' } },
    }),
  }).then((response) => response.text());
  assert.match(mcp, /structuredContent/);
  assert.match(mcp, /clay-tagine/);
});
