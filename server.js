const express = require('express');
const path = require('path');
const fs = require('fs');
const apiRoutes = require('./routes/api');
const pageRoutes = require('./routes/pages');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', apiRoutes);
app.use('/', pageRoutes);

const pidFile = path.join(__dirname, '.server.pid');

const server = app.listen(PORT, () => {
  fs.writeFileSync(pidFile, process.pid.toString());
  console.log(`Bank Dashboard running at http://localhost:${PORT} (PID: ${process.pid})`);
});

function shutdown() {
  console.log('\nShutting down...');
  try { fs.unlinkSync(pidFile); } catch {}
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
