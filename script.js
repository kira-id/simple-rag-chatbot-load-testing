import http from 'k6/http';
import { sleep, check } from 'k6';

import * as env from './env.js';


export const options = {
  vus: 1,
  duration: '30s',
};

export default function () {
  const url = env.url;

  var vector = [];
  for (var i = 0; i < env.vector_dim; i++) {
    vector.push(Math.random());
  }

  const payload = JSON.stringify({
    "vector": vector,
    "top": parseInt(__ENV.TOP_N)
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
      'api-key': env.api_key
    },
  };

  const res = http.post(url, payload, params);
  const body = JSON.parse(res.body);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'result in the body': (r) => "result" in body
  });
  sleep(1);
}
