import http from 'k6/http';
import { check, sleep } from 'k6';

const API_BASE_URL = __ENV.API_BASE_URL || 'http://localhost:3001/api';
const ARTICLE_SLUG = __ENV.ARTICLE_SLUG || 'seed-playwright-load-test';

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1000'],
  },
  vus: 5,
  duration: '20s',
};

export default function () {
  const response = http.get(`${API_BASE_URL}/articles/${ARTICLE_SLUG}/comments`);
  check(response, {
    'comments endpoint is stable': (res) => [200, 404].includes(res.status),
  });
  sleep(1);
}
