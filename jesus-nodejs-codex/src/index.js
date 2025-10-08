import http from 'node:http';

const PORT = Number.parseInt(process.env.PORT ?? '', 10) || 3000;

const requestListener = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Hello from Node.js scaffold!' }));
};

const server = http.createServer(requestListener);

server.listen(PORT, () => {
  // Log on startup so operators know the server is ready.
  console.log(`Server listening on http://localhost:${PORT}`);
});
