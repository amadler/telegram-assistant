/**
 * deploy.mjs — universal deploy for Windows/macOS/Linux.
 *
 * Pushes code to Apps Script, then deploys to the same deployment ID
 * with a short git hash as the description.
 *
 * Requires: .deployment-id file with the target deployment ID.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const run = (cmd, opts) =>
  execSync(cmd, { stdio: 'inherit', shell: true, ...opts });

// 1. Read deployment ID
const deploymentId = readFileSync('.deployment-id', 'utf8').trim();

// 2. Get short git hash
const rev = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();

// 3. Push code
run('clasp push -f');

// 4. Deploy to the same deployment
run(`clasp deploy -i ${deploymentId} -d "${rev}"`);