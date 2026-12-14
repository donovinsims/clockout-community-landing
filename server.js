const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = __dirname;
const STANDALONE_ROOT = path.join(ROOT_DIR, '.next', 'standalone');

/**
 * Locate the generated Next.js standalone server.js file.
 * Normally placed at `.next/standalone/server.js`, or nested one level deeper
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
    const found = resolveStandaloneServer(path.join(dir, entry.name), depth + 1);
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
function stageStandaloneAssets(standaloneServerPath, forceCopy = false) {
  const appDir = path.dirname(standaloneServerPath);

  const publicSrc = path.join(ROOT_DIR, 'public');
  const publicDest = path.join(appDir, 'public');
  if (fs.existsSync(publicSrc) && (forceCopy || !fs.existsSync(publicDest))) {
    fs.cpSync(publicSrc, publicDest, { recursive: true, force: true });
  }

  const staticSrc = path.join(ROOT_DIR, '.next', 'static');
  const staticDest = path.join(appDir, '.next', 'static');
  if (fs.existsSync(staticSrc) && (forceCopy || !fs.existsSync(staticDest))) {
    fs.mkdirSync(path.dirname(staticDest), { recursive: true });
    fs.cpSync(staticSrc, staticDest, { recursive: true, force: true });
  }
}

const stageOnly = process.argv.includes('--stage-only');
const standaloneServer = resolveStandaloneServer(STANDALONE_ROOT);

if (!standaloneServer) {
  console.error(
    'Missing Next.js standalone build output (.next/standalone/server.js). Run "npm run build" before starting the server.'
  );
  process.exit(1);
}

stageStandaloneAssets(standaloneServer, stageOnly);

if (!stageOnly) {
  process.env.NODE_ENV = process.env.NODE_ENV || 'production';
  process.env.PORT = process.env.PORT || '3000';
  process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';

  require(standaloneServer);
}
