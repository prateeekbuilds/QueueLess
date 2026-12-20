import 'dotenv/config';

/**
 * Central, validated environment configuration.
 * Fails fast on startup instead of silently falling back to insecure defaults.
 */
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const isProduction = NODE_ENV === 'production';

export const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error(
    'JWT_SECRET is missing or too short (min 32 chars). Generate one with: ' +
      "node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\""
  );
}
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Timezone used for "today" boundaries and peak-hour buckets in analytics.
export const APP_TIMEZONE = process.env.APP_TIMEZONE || 'Asia/Kolkata';

/**
 * CLIENT_URL may be a comma-separated list. A leading "*." wildcard on the host
 * is supported, e.g. https://*.vercel.app for preview deployments.
 */
const rawOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim().replace(/\/$/, ''))
  .filter(Boolean);

if (!isProduction) {
  rawOrigins.push('http://localhost:5173', 'http://127.0.0.1:5173');
}

const escapeRegex = (s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
const originMatchers = rawOrigins.map((o) =>
  o.includes('*')
    ? new RegExp(`^${o.split('*').map(escapeRegex).join('[^./]+')}$`)
    : o
);

export const isOriginAllowed = (origin) => {
  // No Origin header = same-origin / curl / server-to-server; not a browser CORS request.
  if (!origin) return true;
  return originMatchers.some((m) => (m instanceof RegExp ? m.test(origin) : m === origin));
};

export const corsOriginCallback = (origin, callback) => {
  if (isOriginAllowed(origin)) return callback(null, true);
  return callback(null, false);
};
