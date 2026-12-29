// Runs k6 and sends the results to the local Prometheus (port 9090).
// Extra arguments go to k6: pnpm load:test --vus 50 --duration 30s
import { spawnSync } from 'node:child_process';

const result = spawnSync(
  'k6',
  [
    'run',
    '--out', 'experimental-prometheus-rw',
    '--no-usage-report',
    ...process.argv.slice(2),
    'tests/load/cities.js',
  ],
  {
    stdio: 'inherit',
    env: { ...process.env, K6_PROMETHEUS_RW_TREND_STATS: 'p(95),p(99),avg,max' },
  },
);

if (result.error) console.error(`Could not start k6: ${result.error.message}`);
process.exit(result.status ?? 1);
