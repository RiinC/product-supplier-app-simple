const { exec } = require('child_process');

const port = process.argv[2] || '3000';

console.log(`Killing processes on port ${port}...`);

exec(`netstat -ano | findstr :${port}`, (error, stdout, stderr) => {
    if (error) {
        console.error('Error:', error);
        return;
    }

    if (!stdout.trim()) {
        console.log(`No processes found on port ${port}`);
        return;
    }

    const lines = stdout.trim().split('\n');
    const pids = new Set();

    lines.forEach(line => {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && !isNaN(pid)) {
            pids.add(pid);
        }
    });

    if (pids.size === 0) {
        console.log(`No valid PIDs found on port ${port}`);
        return;
    }

    console.log(`Found processes on port ${port}:`, Array.from(pids));

    pids.forEach(pid => {
        exec(`taskkill /PID ${pid} /F`, (error, stdout, stderr) => {
            if (error) {
                console.error(`Failed to kill PID ${pid}:`, error.message);
            } else {
                console.log(`✅ Successfully killed PID ${pid}`);
            }
        });
    });
});
