// Load test for the cities API.
// Run: k6 run --vus 50 --duration 15s tests/load/cities.js
// The --vus and --duration flags override the defaults below.
import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3000';
const API_PATH = __ENV.API_PATH || '/api/v1/cities';

export const options = {
  vus: 10,
  duration: '10s',
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}${API_PATH}`);
  check(res, { 'status 200': (r) => r.status === 200 });
}
