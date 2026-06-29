const fs = require('fs');
const path = require('path');

const pidFile = path.join(__dirname, '.server.pid');

try {
  const pid = parseInt(fs.readFileSync(pidFile, 'utf-8').trim(), 10);
  process.kill(pid, 'SIGTERM');
  console.log(`Server (PID: ${pid}) stopped.`);
} catch (err) {
  if (err.code === 'ENOENT') {
    console.log('Server is not running.');
  } else if (err.code === 'ESRCH') {
    console.log('Server process not found. Cleaning up.');
    try { fs.unlinkSync(pidFile); } catch {}
  } else {
    console.error('Error stopping server:', err.message);
  }
}
