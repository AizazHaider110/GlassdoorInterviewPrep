const { spawn } = require('child_process');
const path = require('path');

console.log('Starting PakTech Interview Application...');

const backendProcess = spawn('npx', ['ts-node-dev', '--respawn', 'src/main.ts'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PORT: '3001' }
});

setTimeout(() => {
  const frontendProcess = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '5000'], {
    cwd: path.join(__dirname, 'frontend'),
    stdio: 'inherit',
    shell: true
  });

  frontendProcess.on('error', (err) => {
    console.error('Frontend process error:', err);
  });
}, 3000);

backendProcess.on('error', (err) => {
  console.error('Backend process error:', err);
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  process.exit();
});
