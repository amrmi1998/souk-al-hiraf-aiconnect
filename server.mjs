// Serves the Arabic demo page and its read-only MCP tools at /api/mcp.
// The MCP server is stateless over Streamable HTTP, following AI Connect's web-components example.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { PRODUCTS, TOOLS, callTool } from './catalog.mjs';
import { prepareMcp } from './cors.mjs';
import { serveDiscovery } from './discovery.mjs';

const PORT = Number(process.env.PORT ?? 7108);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '';
const PUBLIC_DIR = fileURLToPath(new URL('./public/', import.meta.url));
const ELEMENTS_BUNDLE = fileURLToPath(
  new URL('./node_modules/@tensorpass/aiconnect-elements/dist/aiconnect-elements.js', import.meta.url),
);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

function mcpServer() {
  const server = new Server(
    { name: 'souk-al-hiraf', version: '0.2.0' },
    { capabilities: { tools: {} } },
  );
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    const result = callTool(params.name, params.arguments ?? {});
    return {
      isError: Boolean(result.error),
      structuredContent: result,
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  });
  return server;
}

async function handleMcp(request, response) {
  if (prepareMcp(request, response, ALLOWED_ORIGIN)) return;
  const server = mcpServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handleStatic(request, response, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  if (pathname === '/api/health') {
    const body = `${JSON.stringify({ ok: true, service: 'souk-al-hiraf', version: '0.2.0', tools: TOOLS.map((tool) => tool.name) })}\n`;
    response.writeHead(200, { 'content-type': MIME_TYPES['.json'], 'cache-control': 'no-store' }).end(request.method === 'HEAD' ? undefined : body);
    return;
  }

  if (pathname === '/api/products') {
    const body = `${JSON.stringify({ products: PRODUCTS }, null, 2)}\n`;
    response
      .writeHead(200, { 'content-type': MIME_TYPES['.json'], 'cache-control': 'no-store' })
      .end(request.method === 'HEAD' ? undefined : body);
    return;
  }

  if (pathname === '/vendor/aiconnect-elements.js') {
    try {
      const body = await readFile(ELEMENTS_BUNDLE);
      response
        .writeHead(200, {
          'content-type': MIME_TYPES['.js'],
          'cache-control': 'public, max-age=3600',
          'x-content-type-options': 'nosniff',
        })
        .end(request.method === 'HEAD' ? undefined : body);
    } catch {
      response
        .writeHead(503, { 'content-type': 'text/plain; charset=utf-8' })
        .end('AI Connect elements are not installed. Run npm install.');
    }
    return;
  }

  const requested = pathname === '/' ? 'index.html' : pathname.slice(1);
  const safePath = normalize(requested).replace(/^(\.\.[/\\])+/, '');
  const filePath = join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const body = await readFile(filePath);
    response
      .writeHead(200, {
        'content-type': MIME_TYPES[extname(filePath)] ?? 'application/octet-stream',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      })
      .end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found');
  }
}

export function handleRequest(request, response) {
  const url = new URL(request.url ?? '/', 'http://localhost');
  const rewritten = url.searchParams.get('__path');
  const pathname = rewritten ? `/${rewritten.replace(/^\/+/, '')}` : url.pathname;
  if (serveDiscovery(request, response, pathname, PORT)) return;
  const handled = pathname === '/api/mcp' ? handleMcp(request, response) : handleStatic(request, response, pathname);
  handled.catch((error) => {
    console.error(error);
    if (!response.headersSent) response.writeHead(500).end('Internal server error');
  });
}

export default handleRequest;

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  createServer(handleRequest).listen(PORT, () => {
    console.log(`Souk Al Hiraf demo on http://localhost:${PORT}`);
  });
}
