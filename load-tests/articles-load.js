import http from 'k6/http';
import { check, sleep } from 'k6';

const API_BASE_URL = __ENV.API_BASE_URL || 'http://localhost:3001/api';

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.02'],
    http_req_duration: ['p(95)<800'],
  },
  scenarios: {
    feed_read_smoke: {
      executor: 'constant-vus',
      vus: 10,
      duration: '30s',
    },
  },
};

export default function () {
  const response = http.get(`${API_BASE_URL}/articles?limit=20`);
  check(response, {
    'feed status is 200': (res) => res.status === 200,
    'feed has articles array': (res) => Array.isArray(res.json('articles')),
  });
  sleep(1);
}
