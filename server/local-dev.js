// Local development runner: starts an in-memory MongoDB (no system
// MongoDB install needed), then starts the API against it.
// Usage: npm run dev:local
// Note: data is held in memory only and is lost when this process stops.
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  // Pin MongoDB 7.0: the 8.x Windows binary fails to load on Windows 10
  // with STATUS_DLL_NOT_FOUND (0xC0000135).
  const mongod = await MongoMemoryServer.create({
    binary: { version: '7.0.14' },
  });
  process.env.MONGODB_URI = mongod.getUri('importfromchina');
  process.env.PORT = process.env.PORT || '5000';
  process.env.FRONTEND_URL =
    process.env.FRONTEND_URL || 'http://localhost:5500';
  console.log(`In-memory MongoDB ready at ${process.env.MONGODB_URI}`);

  require('./server.js');

  const shutdown = async () => {
    await mongod.stop();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
})().catch((err) => {
  console.error('Failed to start local dev server:', err);
  process.exit(1);
});
