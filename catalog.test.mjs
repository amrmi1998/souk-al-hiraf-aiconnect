import assert from 'node:assert/strict';
import test from 'node:test';
import { TOOLS, callTool, estimateDelivery, getProduct, searchProducts } from './catalog.mjs';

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

test('free-text Arabic query normalizes dialect spelling and aliases', () => {
  assert.ok(searchProducts({ query: 'فخار' }).products.some((product) => product.id === 'clay-tagine'));
  assert.ok(searchProducts({ query: 'كتان' }).products.some((product) => product.id === 'linen-runner'));
});

test('search can sort cheapest first and guides empty results', () => {
  const sorted = searchProducts({ occasion: 'هدية', inStockOnly: true, sort: 'price-asc' });
  assert.equal(sorted.products[0].id, 'palm-basket');
  const empty = searchProducts({ category: 'فضة', maxPriceEGP: 100 });
  assert.equal(empty.count, 0);
  assert.match(empty.note, /widening the budget/);
});

test('every tool declares its own outputSchema', () => {
  const byName = Object.fromEntries(TOOLS.map((tool) => [tool.name, tool]));
  assert.ok(byName.search_products.outputSchema.properties.products);
  assert.ok(byName.get_product.outputSchema.properties.product);
  assert.ok(byName.estimate_delivery.outputSchema.properties.feeEGP);
});
