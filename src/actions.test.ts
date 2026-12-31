import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// The release tag in each comment is the one whose commit is that SHA.
// `v4` still points at v4.3.0, not at the later v4.4.0 tag.
const PINNED = [
  'actions/checkout@fbc6f3992d24b796d5a048ff273f7fcc4a7b6c09 # v5.1.0',
  'pnpm/action-setup@b906affcce14559ad1aafd4ab0e942779e9f58b1 # v4.3.0',
  'actions/setup-node@a0853c24544627f65ddf259abe73b1d18a591444 # v5.0.0',
];

function actionUses(relativePath: string): string[] {
  const text = readFileSync(join(ROOT, relativePath), 'utf8');
  return text
    .split('\n')
    .filter((line) => /^\s*uses:/.test(line))
    .map((line) => line.trim().replace(/^uses:\s*/, ''));
}

describe('pinned third-party actions', () => {
  it('pins every action in CI to a commit', () => {
    expect(actionUses('.github/workflows/ci.yml')).toEqual(PINNED);
  });

  it('pins every action in the release workflow to the same commits', () => {
    expect(actionUses('.github/workflows/release.yml')).toEqual(PINNED);
  });
});
