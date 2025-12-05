const { spawn } = require('child_process');
const path = require('path');

console.log('Starting PakTech Interview Application (NestJS + React)...');

const backendProcess = spawn('npx', ['ts-node', 'src/main.ts'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env }
});

console.log('Backend starting on port 3001...');

setTimeout(() => {
  console.log('Frontend starting on port 5000...');
  const frontendProcess = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '5000', '--strictPort'], {
    cwd: path.join(__dirname, 'frontend'),
    stdio: 'inherit',
    shell: true
  });

  frontendProcess.on('error', (err) => {
    console.error('Frontend error:', err);
  });

  frontendProcess.on('exit', (code) => {
    console.log('Frontend exited with code:', code);
    process.exit(code || 0);
  });
}, 5000);

backendProcess.on('error', (err) => {
  console.error('Backend error:', err);
});

backendProcess.on('exit', (code) => {
  console.log('Backend exited with code:', code);
  process.exit(code || 0);
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  backendProcess.kill();
  process.exit();
});

process.on('SIGTERM', () => {
  console.log('Shutting down...');
  backendProcess.kill();
  process.exit();
});
