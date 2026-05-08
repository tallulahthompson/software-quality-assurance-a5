import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m',  target: 10 },
    { duration: '20s', target: 80 },
    { duration: '1m',  target: 80 },
    { duration: '20s', target: 10 },
    { duration: '2m',  target: 10 },
    { duration: '30s', target: 0  },
  ],
  thresholds: {
    http_req_duration: ['p(95)<1200'],
    http_req_failed:   ['rate<0.05'],
  },
};

const API_URL = 'https://api.demoblaze.com';
const HEADERS = { 'Content-Type': 'application/json' };
const IDS     = ['1', '2', '3', '4', '5'];

export default function () {
  const homepageRes = http.get('https://www.demoblaze.com/');
  check(homepageRes, { 'homepage status 200': (r) => r.status === 200 });
  sleep(1);

  const id = IDS[Math.floor(Math.random() * IDS.length)];
  const viewRes = http.post(
    `${API_URL}/view`,
    JSON.stringify({ id: id }),
    { headers: HEADERS }
  );
  check(viewRes, { 'view status 200': (r) => r.status === 200 });
  sleep(1);
}