import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { WebSocketServer, WebSocket } from 'ws';
import { sportsProviderManager, subscribeLiveUpdates } from './src/lib/providers/manager';

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || '0.0.0.0';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url || '/', true);
    handle(req, res, parsedUrl);
  });

  // WebSocket server mounted on /api/ws on the SAME port (seamless behind reverse proxy)
  const wss = new WebSocketServer({ noServer: true });
  const clients = new Set<WebSocket>();
  const nextUpgrade = app.getUpgradeHandler();

  // Prevent Next.js 14 from auto-attaching a second upgrade handler to this HTTP server
  // which would otherwise intercept /api/ws sockets after wss.handleUpgrade()
  (app as unknown as { didWebSocketSetup?: boolean }).didWebSocketSetup = true;

  server.on('upgrade', (request, socket, head) => {
    const { pathname } = parse(request.url || '/', true);
    if (pathname === '/api/ws') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    } else if (dev) {
      nextUpgrade(request, socket, head);
    } else {
      socket.destroy();
    }
  });

  wss.on('connection', (ws) => {
    clients.add(ws);
    ws.send(
      JSON.stringify({
        type: 'SYSTEM_STATUS',
        timestamp: new Date().toISOString(),
        isSimulated: true,
        message: 'Connected to LEONORBET Royal Live WebSocket Feed',
      })
    );
    ws.on('close', () => clients.delete(ws));
    ws.on('error', () => clients.delete(ws));
  });

  // Broadcast live feed updates to all WebSocket clients
  subscribeLiveUpdates((msg) => {
    const payload = JSON.stringify(msg);
    for (const client of clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    }
  });

  // Periodic live simulated sports tick every 7 seconds
  const tickInterval = setInterval(() => {
    sportsProviderManager.runTick().catch((err) => {
      console.error('[LEONORBET Live Tick Error]', err?.message || err);
    });
  }, 7000);

  const shutdown = () => {
    clearInterval(tickInterval);
    wss.close();
    server.close(() => process.exit(0));
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  server.listen(port, hostname, () => {
    console.log(`👑 LEONORBET (لئونوربت) ready on http://${hostname}:${port} [${dev ? 'dev' : 'prod'}] + WS /api/ws`);
  });
});
