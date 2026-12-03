import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number.parseInt(process.env.PORT || '3000', 10);
const HOST = '0.0.0.0';

const publicDir = path.join(__dirname, 'public');

// Health check endpoint for Cloud Run readiness/liveness probes
app.get('/healthz', (req, res) => {
  res.status(200).send('ok');
});

// Redirect legacy .html URLs to clean URLs
app.get('/index.html', (req, res) => res.redirect(301, '/'));
app.get('/about.html', (req, res) => res.redirect(301, '/about'));
app.get('/contact.html', (req, res) => res.redirect(301, '/contact'));

// Serve static assets from public/ with clean URL extension resolution
app.use(express.static(publicDir, {
  extensions: ['html']
}));

// Fallback for remaining unmatched GET requests
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});

server.on('error', (err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

const shutdown = (signal) => {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => process.exit(0));
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
