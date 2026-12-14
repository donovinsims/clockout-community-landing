const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = __dirname;
const STANDALONE_ROOT = path.join(ROOT_DIR, '.next', 'standalone');
const EXPLICIT_BIND_HOSTS = new Set(['0.0.0.0', '127.0.0.1', '::', '::1']);

/**
 * Container runtimes (Docker, Cloud Run) populate HOSTNAME with the container
 * instance ID or hostname, which prevents Next.js standalone from binding to
 * 0.0.0.0 and causes Cloud Run startup health checks to fail unless normalized.
 */
function resolveListenHostname(env = process.env) {
  if (typeof env.BIND_HOST === 'string' && env.BIND_HOST.trim().length > 0) {
    return env.BIND_HOST.trim();
  }
  if (
    typeof env.HOSTNAME === 'string' &&
    EXPLICIT_BIND_HOSTS.has(env.HOSTNAME.trim())
  ) {
    return env.HOSTNAME.trim();
  }
  return '0.0.0.0';
}

/**
 * Locate the generated Next.js standalone server.js file.
 * Normally placed at `.next/standalone/server.js`, or nested up to depth 2
 * if Next.js inferred a parent outputFileTracingRoot during container builds.
 */
function resolveStandaloneServer(dir, depth = 0) {
  const directCandidate = path.join(dir, 'server.js');
  if (fs.existsSync(directCandidate)) {
    return directCandidate;
  }

  if (depth >= 2 || !fs.existsSync(dir)) {
    return null;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (
      !entry.isDirectory() ||
      entry.name === 'node_modules' ||
      entry.name === '.next' ||
      entry.name === 'public'
    ) {
      continue;
    }
    const found = resolveStandaloneServer(
      path.join(dir, entry.name),
      depth + 1
    );
    if (found) {
      return found;
    }
  }

  return null;
}

/**
 * Ensure `public/` and `.next/static/` are staged alongside the standalone
 * `server.js` entrypoint, as required by Next.js `output: 'standalone'`.
 */
function stageStandaloneAssets(
  standaloneServerPath,
  forceCopy = false,
  rootDir = ROOT_DIR
) {
  const appDir = path.dirname(standaloneServerPath);

  const publicSrc = path.join(rootDir, 'public');
  const publicDest = path.join(appDir, 'public');
  if (fs.existsSync(publicSrc) && (forceCopy || !fs.existsSync(publicDest))) {
    fs.cpSync(publicSrc, publicDest, { recursive: true, force: true });
  }

  const staticSrc = path.join(rootDir, '.next', 'static');
  const staticDest = path.join(appDir, '.next', 'static');
  if (fs.existsSync(staticSrc) && (forceCopy || !fs.existsSync(staticDest))) {
    fs.mkdirSync(path.dirname(staticDest), { recursive: true });
    fs.cpSync(staticSrc, staticDest, { recursive: true, force: true });
  }
}

function startFallbackNextServer(port, hostname) {
  const buildIdPath = path.join(ROOT_DIR, '.next', 'BUILD_ID');
  if (!fs.existsSync(buildIdPath)) {
    console.error(
      'Missing Next.js production build (.next/standalone/server.js and .next/BUILD_ID). Run "npm run build" before starting the server.'
    );
    process.exit(1);
  }

  const { startServer } = require('next/dist/server/lib/start-server');
  startServer({
    dir: ROOT_DIR,
    isDev: false,
    hostname,
    port,
    allowRetry: false,
  }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

function main(argv = process.argv) {
  const stageOnly = argv.includes('--stage-only');
  const standaloneServer = resolveStandaloneServer(STANDALONE_ROOT);

  if (!standaloneServer && stageOnly) {
    console.error(
      'Missing Next.js standalone build output (.next/standalone/server.js) after next build.'
    );
    process.exit(1);
  }

  if (standaloneServer) {
    stageStandaloneAssets(standaloneServer, stageOnly);
  }

  if (stageOnly) {
    return;
  }

  process.env.NODE_ENV = process.env.NODE_ENV || 'production';
  const port = parseInt(process.env.PORT || '3000', 10) || 3000;
  const hostname = resolveListenHostname(process.env);
  process.env.PORT = String(port);
  process.env.HOSTNAME = hostname;

  if (standaloneServer) {
    require(standaloneServer);
    return;
  }

  startFallbackNextServer(port, hostname);
}

if (require.main === module) {
  main();
}

module.exports = {
  resolveListenHostname,
  resolveStandaloneServer,
  stageStandaloneAssets,
};
