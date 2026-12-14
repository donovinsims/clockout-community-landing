import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  resolveListenHostname,
  resolveStandaloneServer,
  stageStandaloneAssets,
} = require('../server.js') as {
  resolveListenHostname: (
    env?: Record<string, string | undefined>
  ) => string;
  resolveStandaloneServer: (dir: string, depth?: number) => string | null;
  stageStandaloneAssets: (
    standaloneServerPath: string,
    forceCopy?: boolean,
    rootDir?: string
  ) => void;
};

test('resolveListenHostname normalizes container hostnames to 0.0.0.0 while preserving explicit IP binds', () => {
  assert.equal(resolveListenHostname({}), '0.0.0.0');
  assert.equal(
    resolveListenHostname({
      HOSTNAME: 'clockout-community-00002-zs2',
    }),
    '0.0.0.0'
  );
  assert.equal(
    resolveListenHostname({ HOSTNAME: 'localhost' }),
    '0.0.0.0'
  );
  assert.equal(
    resolveListenHostname({ HOSTNAME: '127.0.0.1' }),
    '127.0.0.1'
  );
  assert.equal(
    resolveListenHostname({ HOSTNAME: '0.0.0.0' }),
    '0.0.0.0'
  );
  assert.equal(
    resolveListenHostname({
      HOSTNAME: 'container-instance-hash',
      BIND_HOST: '127.0.0.1',
    }),
    '127.0.0.1'
  );
});

test('resolveStandaloneServer finds direct and nested Next.js standalone entrypoints and ignores node_modules', () => {
  const tempRoot = fs.mkdtempSync(
    path.join(os.tmpdir(), 'clockout-standalone-test-')
  );
  try {
    assert.equal(resolveStandaloneServer(path.join(tempRoot, 'missing')), null);

    const directDir = path.join(tempRoot, 'direct');
    fs.mkdirSync(directDir, { recursive: true });
    const directServer = path.join(directDir, 'server.js');
    fs.writeFileSync(directServer, '// standalone');
    assert.equal(resolveStandaloneServer(directDir), directServer);

    const nestedRoot = path.join(tempRoot, 'nested');
    const nestedAppDir = path.join(nestedRoot, 'workspace', 'app');
    fs.mkdirSync(path.join(nestedRoot, 'node_modules', 'pkg'), {
      recursive: true,
    });
    fs.writeFileSync(
      path.join(nestedRoot, 'node_modules', 'pkg', 'server.js'),
      '// ignored'
    );
    fs.mkdirSync(nestedAppDir, { recursive: true });
    const nestedServer = path.join(nestedAppDir, 'server.js');
    fs.writeFileSync(nestedServer, '// nested standalone');
    assert.equal(resolveStandaloneServer(nestedRoot), nestedServer);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('stageStandaloneAssets copies public and .next/static alongside standalone server.js', () => {
  const tempRoot = fs.mkdtempSync(
    path.join(os.tmpdir(), 'clockout-stage-test-')
  );
  try {
    const publicImgDir = path.join(tempRoot, 'public', 'images');
    const staticCssDir = path.join(tempRoot, '.next', 'static', 'css');
    const standaloneDir = path.join(tempRoot, '.next', 'standalone');
    fs.mkdirSync(publicImgDir, { recursive: true });
    fs.mkdirSync(staticCssDir, { recursive: true });
    fs.mkdirSync(standaloneDir, { recursive: true });

    fs.writeFileSync(path.join(publicImgDir, 'logo.svg'), '<svg/>');
    fs.writeFileSync(path.join(staticCssDir, 'app.css'), 'body{}');
    const standaloneServer = path.join(standaloneDir, 'server.js');
    fs.writeFileSync(standaloneServer, '// server');

    stageStandaloneAssets(standaloneServer, true, tempRoot);

    assert.equal(
      fs.existsSync(path.join(standaloneDir, 'public', 'images', 'logo.svg')),
      true
    );
    assert.equal(
      fs.existsSync(
        path.join(standaloneDir, '.next', 'static', 'css', 'app.css')
      ),
      true
    );
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
