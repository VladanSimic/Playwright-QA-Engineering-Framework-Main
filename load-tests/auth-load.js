import http from 'k6/http';
import { check, sleep } from 'k6';

const API_BASE_URL = __ENV.API_BASE_URL || 'http://localhost:3001/api';

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1200'],
  },
  vus: 5,
  duration: '20s',
};

export default function () {
  const id = `${Date.now()}-${__VU}-${__ITER}`;
  const payload = JSON.stringify({ user: { username: `k6_${id}`, email: `k6_${id}@example.com`, password: `P@ssw0rd-${id}` } });
  const response = http.post(`${API_BASE_URL}/users`, payload, { headers: { 'Content-Type': 'application/json' } });
  check(response, {
    'register status is 201 or duplicate-safe validation': (res) => [201, 422].includes(res.status),
  });
  sleep(1);
}
