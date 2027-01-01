import { afterAll, expect, test } from 'bun:test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { runCliDifferential } from '../helpers/cli-differential';
import { createTempRoot, removeTempRoots } from '../helpers/temp-home';

afterAll(removeTempRoots);

test.skipIf(process.platform !== 'win32')('Vibe checks child tools in a Windows workspace', () => {
  const cwd = createTempRoot('vibe-');
  const project = join(cwd, 'local code');
  mkdirSync(project);
  for (const call of [
    { tool_name: 'file_system.read_file', tool_input: { file_path: join(project, '.env') } },
    { tool_name: 'process.start', tool_input: { command: 'git reset --hard', cwd: project } },
  ]) {
    const result = runCliDifferential({
      args: ['hook', '--mistral-vibe'],
      stdin: JSON.stringify({
        hook_event_name: 'pre_tool',
        session_id: 'vibe-child',
        parent_session_id: 'vibe-root',
        cwd,
        ...call,
      }),
    });
    expect(result.exitCode).toBe(0);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toMatchObject({
      decision: 'deny',
      reason: expect.stringContaining('Rule:'),
    });
  }
});
