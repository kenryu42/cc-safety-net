import { expect, test } from 'bun:test';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 18766;

type ChatMessage = { role: string; content: unknown };

test.skipIf(process.platform !== 'win32' && !process.env.OMP_PROBE)(
  'Oh My Pi loads the Pi extension and blocks on Windows',
  async () => {
    const root = mkdtempSync(join(process.env.CC_SAFETY_NET_TEST_TMPDIR ?? tmpdir(), 'omp-probe-'));
    const home = join(root, 'home');
    const work = join(root, 'work');
    const inst = join(root, 'inst');
    [join(home, '.omp', 'agent'), work, inst].forEach((dir) => mkdirSync(dir, { recursive: true }));
    writeFileSync(join(inst, 'package.json'), '{"name":"inst","private":true}');
    writeFileSync(join(work, '.env'), 'SECRET=abc\n');
    writeFileSync(
      join(home, '.omp', 'agent', 'models.yml'),
      `providers:\n  stub:\n    baseUrl: http://127.0.0.1:${PORT}/v1\n    apiKey: STUB_KEY\n    api: openai-completions\n    models:\n      - id: stub\n        name: stub\n`,
    );

    const env = {
      ...process.env,
      HOME: home,
      USERPROFILE: home,
      STUB_KEY: 'k',
      NO_PROXY: '127.0.0.1,localhost',
      no_proxy: '127.0.0.1,localhost',
    };
    const run = async (cmd: string[], cwd: string) => {
      const child = Bun.spawn(cmd, { cwd, env, stdin: 'ignore', stdout: 'pipe', stderr: 'pipe' });
      const [code, out, err] = await Promise.all([
        child.exited,
        new Response(child.stdout).text(),
        new Response(child.stderr).text(),
      ]);
      return `exit ${code}\n${out.slice(-1500)}\n${err.slice(-1500)}`;
    };

    const state = { tool: '', args: {} as Record<string, unknown>, results: [] as string[] };
    const server = Bun.serve({
      port: PORT,
      hostname: '127.0.0.1',
      fetch: async (request) => {
        if (request.method === 'GET') {
          return Response.json({ object: 'list', data: [{ id: 'stub', object: 'model' }] });
        }
        const body = (await request.json()) as { messages?: ChatMessage[]; tools?: unknown[] };
        const toolMessages = (body.messages ?? []).filter((message) => message.role === 'tool');
        const chunk = (delta: unknown, finish: string | null) =>
          `data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', model: 'stub', choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`;
        const wantsTool = (body.tools ?? []).length > 0 && toolMessages.length === 0;
        if (!wantsTool) {
          state.results.push(...toolMessages.map((message) => JSON.stringify(message.content)));
        }
        return new Response(
          wantsTool
            ? `${chunk({ role: 'assistant', tool_calls: [{ index: 0, id: 'call_1', type: 'function', function: { name: state.tool, arguments: JSON.stringify(state.args) } }] }, null)}${chunk({}, 'tool_calls')}data: [DONE]\n\n`
            : `${chunk({ role: 'assistant', content: 'finished' }, null)}${chunk({}, 'stop')}data: [DONE]\n\n`,
          { headers: { 'content-type': 'text/event-stream' } },
        );
      },
    });

    const add = await run([process.execPath, 'add', '@oh-my-pi/pi-coding-agent@19.9.1'], inst);
    const cli = join(inst, 'node_modules', '@oh-my-pi', 'pi-coding-agent', 'src', 'cli.ts');
    const omp = (args: string[]) => run([process.execPath, cli, ...args], work);
    const install = await omp(['plugin', 'install', 'cc-safety-net']);
    const toolResult = async (tool: string, args: Record<string, unknown>) => {
      state.tool = tool;
      state.args = args;
      state.results = [];
      const output = await omp(['-p', '--model', 'stub/stub', 'go']);
      return `${state.results.join('\n')}\n--- omp output\n${output}`;
    };
    const bash = await toolResult('bash', { command: 'git reset --hard' });
    const read = await toolResult('read', { path: '.env' });
    void server.stop(true);

    const pluginsDir = join(home, '.omp', 'plugins');
    console.log(
      JSON.stringify(
        {
          add,
          install,
          bash,
          read,
          pluginsDir: existsSync(pluginsDir) ? readdirSync(pluginsDir) : 'missing',
          homeEntries: readdirSync(home),
        },
        null,
        1,
      ),
    );

    expect(install).toContain('exit 0');
    expect(existsSync(join(pluginsDir, 'omp-plugins.lock.json'))).toBe(true);
    expect(bash).toContain('BLOCKED by CC Safety Net');
    expect(bash).toContain('git.reset-hard');
    expect(read).toContain('secret.basename.env');
  },
  900_000,
);
