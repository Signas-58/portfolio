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

test('IntroSwarmSplash stays silent (no Assembling/Skip UI) and honors reduced-motion & sessionStorage', () => {
  const splash = fs.readFileSync(path.join(root, 'src', 'components', 'IntroSwarmSplash.tsx'), 'utf-8');
  assert.ok(splash.includes('tsakane_intro_seen'), 'Missing sessionStorage key');
  assert.ok(splash.includes('prefers-reduced-motion: reduce'), 'Missing reduced-motion check');
  assert.ok(!/assembling/i.test(splash.replace(/\/\*[\s\S]*?\*\//g, '')), 'Should not render W.I.P. assembling copy');
  assert.ok(!/>\s*Skip\s*</i.test(splash), 'Should not render Skip button');
});

test('Navbar, SwarmCursors, and CVModal uphold accessibility and external link safety', () => {
  const nav = fs.readFileSync(path.join(root, 'src', 'components', 'Navbar.tsx'), 'utf-8');
  const swarm = fs.readFileSync(path.join(root, 'src', 'components', 'SwarmCursors.tsx'), 'utf-8');
  const cv = fs.readFileSync(path.join(root, 'src', 'components', 'CVModal.tsx'), 'utf-8');

  assert.ok(nav.includes('Replay intro animation'), 'Missing Replay aria-label');
  assert.ok(nav.includes('motion-reduce:hidden'), 'Missing motion-reduce status dot fallback');
  assert.ok(swarm.includes('EXCLUDE_BUFFER_PX') && swarm.includes('[data-swarm-exclude]'), 'Missing Inquiry exclusion perimeter buffer');
  for (const match of cv.matchAll(/target="_blank"[^>]*>/g)) {
    assert.ok(match[0].includes('rel="noopener noreferrer"'), `Expected rel="noopener noreferrer" on ${match[0]}`);
  }
});
