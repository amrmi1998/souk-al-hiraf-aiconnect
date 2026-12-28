import assert from 'node:assert/strict';
import test from 'node:test';
import { callTool, estimateDelivery, getProduct, searchProducts } from './catalog.mjs';

test('search combines occasion, budget, and stock', () => {
  const result = searchProducts({ occasion: 'هدية', maxPriceEGP: 700, inStockOnly: true });
  assert.ok(result.count > 0);
  assert.ok(result.products.every((product) => product.priceEGP <= 700));
  assert.ok(result.products.every((product) => product.inStock));
  assert.ok(result.products.every((product) => product.occasions.includes('هدية')));
});

test('search accepts a numeric string budget from a model', () => {
  const result = searchProducts({ maxPriceEGP: '300' });
  assert.deepEqual(result.products.map((product) => product.id), ['palm-basket']);
});

test('search rejects an invalid budget with a correction', () => {
  const result = searchProducts({ maxPriceEGP: 'cheap' });
  assert.match(result.error, /non-negative number/);
});

test('get_product returns details and explains an unknown id', () => {
  assert.equal(getProduct({ id: 'fayoum-bowl' }).product.city, 'الفيوم');
  assert.match(getProduct({ id: 'missing' }).error, /search_products first/);
});

test('delivery estimate is explicit that it is a demo', () => {
  const result = estimateDelivery({ governorate: 'الإسكندرية' });
  assert.equal(result.feeEGP, 90);
  assert.match(result.note, /Demo estimate/);
});

test('unknown tools list the available tools', () => {
  assert.match(callTool('checkout').error, /search_products/);
});
