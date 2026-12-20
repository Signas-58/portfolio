import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('next.config.ts defines required security headers', () => {
  const cfg = fs.readFileSync(path.join(root, 'next.config.ts'), 'utf-8');
  for (const header of [
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Permissions-Policy',
    'Content-Security-Policy',
  ]) {
    assert.ok(cfg.includes(header), `Missing security header: ${header}`);
  }
});

test('src/app/api/health/route.ts exports GET with Cache-Control: no-store', () => {
  const route = fs.readFileSync(path.join(root, 'src', 'app', 'api', 'health', 'route.ts'), 'utf-8');
  assert.match(route, /export\s+async\s+function\s+GET\s*\(/);
  assert.ok(route.includes("'Cache-Control': 'no-store'") || route.includes('"Cache-Control": "no-store"'));
});

test('src/app/api/contact/route.ts enforces validation, rate limiting, timeout, and escaping', () => {
  const route = fs.readFileSync(path.join(root, 'src', 'app', 'api', 'contact', 'route.ts'), 'utf-8');
  assert.ok(route.includes('AbortController'), 'Missing AbortController timeout');
  assert.ok(route.includes('429'), 'Missing 429 rate-limit response');
  assert.ok(route.includes('Retry-After'), 'Missing Retry-After header');
  assert.ok(route.includes('escapeHtml'), 'Missing HTML escaping');
  assert.ok(route.includes('process.env.BREVO_API_KEY'), 'Missing env-backed BREVO_API_KEY');
});

test('GithubDashboard.tsx enforces an explicit fetch timeout with timer cleanup', () => {
  const dash = fs.readFileSync(path.join(root, 'src', 'components', 'GithubDashboard.tsx'), 'utf-8');
  assert.ok(dash.includes('AbortController'), 'Missing AbortController');
  assert.ok(dash.includes('setTimeout') && dash.includes('clearTimeout'), 'Missing timeout cleanup');
});
