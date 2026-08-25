import { spawn, exec } from 'child_process';

// Custom port to avoid conflict with default port 3000
const PORT = 3005;
const URL = `http://localhost:${PORT}`;

console.log(`\n🚀 Starting Next.js Dev Server on custom port ${PORT}...`);

// Start Next.js on port 3005
const nextDev = spawn('npx', ['next', 'dev', '-p', PORT.toString()], {
  stdio: 'inherit',
  shell: true,
});

// Wait 2.5 seconds for dev server startup, then auto-open Google Chrome
setTimeout(() => {
  console.log(`\n🌐 Opening ${URL} in Google Chrome...\n`);
  
  // On macOS, try opening explicitly in Google Chrome
  exec(`open -a "Google Chrome" ${URL}`, (error) => {
    if (error) {
      // Fallback to system default browser if Google Chrome is not found
      exec(`open ${URL}`);
    }
  });
}, 2500);

nextDev.on('error', (err) => {
  console.error('Failed to start Next.js dev server:', err);
});
