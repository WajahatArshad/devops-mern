import client from 'prom-client';

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const requestCounter = new client.Counter({
  name: 'backend_requests_total',
  help: 'Total number of backend requests',
  labelNames: ['method', 'route', 'status']
});

export function requestMetrics(req, res, next) {
  res.on('finish', () => {
    requestCounter.labels(req.method, req.route?.path || req.path, String(res.statusCode)).inc();
  });
  next();
}

export async function handleMetrics(req, res) {
  res.set('Content-Type', register.contentType);
  res.send(await register.metrics());
}

export { register };
