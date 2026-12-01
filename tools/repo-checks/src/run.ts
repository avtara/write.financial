// SPDX-License-Identifier: AGPL-3.0-only
import { findFilesWithoutSpdx, findMigrationProblems, MIGRATIONS_DIR, SPDX_HEADER } from './checks.ts';

export interface Output {
  log(message: string): void;
  error(message: string): void;
}

/** Runs one repository check and returns the process exit code. */
export function run(args: readonly string[], root: string, output: Output): number {
  const [check] = args;
  if (check === 'spdx') {
    const missing = findFilesWithoutSpdx(root);
    if (missing.length === 0) {
      output.log('Every code file has the SPDX header.');
      return 0;
    }
    output.error(`Files without "${SPDX_HEADER}" in the first 3 lines:\n${missing.map((f) => `  - ${f}`).join('\n')}`);
    return 1;
  }
  if (check === 'migrations') {
    const problems = findMigrationProblems(root);
    if (problems.length === 0) {
      output.log('Migrations are numbered consecutively and match meta/_journal.json.');
      return 0;
    }
    output.error(`Migration order problems in ${MIGRATIONS_DIR}:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
    return 1;
  }
  output.error('Usage: repo-checks <spdx|migrations>');
  return 2;
}
