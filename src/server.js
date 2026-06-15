// Load environment variables from .env file
require('dotenv').config();

const app = require('./app');

// Retrieve port from environment variables or default to 3000
const PORT = process.env.PORT || 3000;

// Start the Express server
const server = app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  Server is running in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`  Local URL: http://localhost:${PORT}`);
  console.log(`=========================================`);
});

// Handle graceful shutdown on system signals
const handleGracefulShutdown = (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });

  // Force shutdown after 10 seconds if connections are still open
  setTimeout(() => {
    console.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
