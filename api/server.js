const http = require('node:http');
const { Pool } = require('pg');

const port = Number(process.env.PORT || 3000);
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'threetier',
  user: process.env.DB_USER || 'appuser',
  password: process.env.DB_PASSWORD || 'localdevpassword',
});

const server = http.createServer(async (request, response) => {
  if (request.method !== 'GET' || request.url !== '/api/status') {
    response.writeHead(404, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  try {
    const result = await pool.query('SELECT NOW() AS database_time');
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({
      status: 'ok',
      api: 'Node.js',
      database: 'PostgreSQL',
      databaseTime: result.rows[0].database_time,
    }));
  } catch (error) {
    console.error('Database health check failed:', error.message);
    response.writeHead(503, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ status: 'error', database: 'unavailable' }));
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`API listening on port ${port}`);
});

server.on('close', () => pool.end());