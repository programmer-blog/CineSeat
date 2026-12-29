// PM2 config. Build first: pnpm build
// Set INSTANCES to choose the number of processes (default 4).
module.exports = {
  apps: [
    {
      name: 'bookmyshow',
      script: 'dist/server.js',
      exec_mode: 'cluster',
      instances: Number(process.env.INSTANCES || 4),
      env: { LOG_LEVEL: 'warn' },
    },
  ],
};
