import { test } from 'node:test';
import assert from 'node:assert/strict';

// Config validates env at import time, so set it before importing anything that uses it.
process.env.JWT_SECRET = 'x'.repeat(48);
process.env.NODE_ENV = 'production';
process.env.CLIENT_URL = 'https://queueless.vercel.app,https://*.vercel.app';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:1/x';

const { isOriginAllowed } = await import('../src/config/env.js');
const { calculateEstimatedWaitTime } = await import('../src/services/waitTime.service.js');
const { getTodayRange, hourInTz } = await import('../src/services/analytics.service.js');

test('CORS: exact origin and wildcard subdomain are allowed, others are not', () => {
  assert.equal(isOriginAllowed('https://queueless.vercel.app'), true);
  assert.equal(isOriginAllowed('https://pr-7-queueless.vercel.app'), true);
  assert.equal(isOriginAllowed('https://evil.com'), false);
  assert.equal(isOriginAllowed('https://queueless.vercel.app.evil.com'), false);
  assert.equal(isOriginAllowed(undefined), true); // non-browser / same-origin
});

test('wait time: people ahead x average service time, never negative', () => {
  assert.equal(calculateEstimatedWaitTime(3, 5), 15);
  assert.equal(calculateEstimatedWaitTime(0, 5), 0);
  assert.equal(calculateEstimatedWaitTime(-4, 5), 0);
  assert.equal(calculateEstimatedWaitTime(2, 0), 10); // bad average falls back to 5 min
});

test('analytics: "today" is a full IST day regardless of server timezone', () => {
  const { start, end } = getTodayRange();
  assert.equal(end - start, 24 * 60 * 60 * 1000 - 1);
  // IST is UTC+5:30, so an IST midnight is always 18:30 UTC
  assert.equal(start.getUTCHours(), 18);
  assert.equal(start.getUTCMinutes(), 30);
  assert.equal(hourInTz('2026-12-20T20:00:00Z'), 1);
});
