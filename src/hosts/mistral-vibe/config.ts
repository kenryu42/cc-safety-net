import { join, resolve } from 'node:path';
import type { Environment } from '@/core/environment';
import { expandTilde, readHookConfig } from '@/hosts/detect/context';
import { managedHookCommands } from '@/hosts/managed-command';

export const VIBE_HOOK = {
  name: 'cc-safety-net',
  type: 'pre_tool',
  command: managedHookCommands['mistral-vibe'],
  match: '*',
};

export function getVibeHome(environment: Environment) {
  const home = environment.env.get('VIBE_HOME');
  return home ? resolve(expandTilde(home, environment.home)) : join(environment.home, '.vibe');
}

function invalidHooks(): never {
  throw new Error('Expected [[hooks]] tables or an inline hooks array with simple hook fields');
}

export function parseHooks(content: string) {
  let offset = 0;
  function take(pattern: RegExp) {
    pattern.lastIndex = offset;
    const match = pattern.exec(content);
    if (match) offset = pattern.lastIndex;
    return match;
  }
  const consume = (pattern: RegExp) => take(pattern) ?? invalidHooks();
  const skip = () => take(/(?:[\t ]*(?:#[^\r\n]*)?\r?\n)*[\t ]*(?:#[^\r\n]*)?/y);
  const endLine = () => consume(/[\t ]*(?:#[^\r\n]*)?(?:\r?\n|$)/y);
  skip();
  const inline = Boolean(take(/hooks[\t ]*=[\t ]*\[/y));
  const insert = offset;
  if (inline) skip();
  const entries = [];
  while (offset < content.length && (!inline || content[offset] !== ']')) {
    const start = offset;
    consume(inline ? /\{[\t ]*/y : /\[\[[\t ]*hooks[\t ]*]]/y);
    if (!inline) {
      endLine();
      skip();
    }
    const fields = new Map<string, { value: string; start: number; end: number }>();
    let end = offset;
    do {
      const field = consume(
        /([\w-]+)[\t ]*=[\t ]*("(?:[^"\\\r\n]|\\["\\bfnrt]|\\u[\da-fA-F]{4})*"|'[^'\r\n]*'|true|false|(?:0|[1-9]\d*)(?:\.\d+)?)/y,
      );
      const key = field[1];
      const raw = field[2];
      if (!key || !raw || fields.has(key)) invalidHooks();
      const quoted = raw.startsWith('"') || raw.startsWith("'");
      if (key === 'strict' && !/^(true|false)$/.test(raw)) invalidHooks();
      if (key === 'timeout' && !Number.isFinite(Number(raw))) invalidHooks();
      if (key !== 'strict' && key !== 'timeout' && !quoted) invalidHooks();
      const value = raw.startsWith('"')
        ? (JSON.parse(raw) as string)
        : quoted
          ? raw.slice(1, -1)
          : raw;
      fields.set(key, { value, start: offset - raw.length, end: offset });
      if (inline) {
        if (!take(/[\t ]*,[\t ]*/y)) break;
        continue;
      }
      endLine();
      end = offset;
      skip();
    } while (offset < content.length && content[offset] !== '[');
    if (
      !fields.get('name')?.value ||
      !fields.get('type')?.value ||
      !fields.get('command')?.value.trim()
    )
      invalidHooks();
    if (inline) {
      consume(/[\t ]*\}/y);
      end = offset;
      skip();
    }
    const comma = inline ? take(/,/y)?.index : undefined;
    entries.push({ start, end, fields, comma });
    if (inline && comma === undefined) break;
    if (inline) skip();
  }
  if (inline) {
    consume(/]/y);
    skip();
    if (offset !== content.length) invalidHooks();
  }
  const named = entries.filter((entry) => entry.fields.get('name')?.value === VIBE_HOOK.name);
  const hook = named[0];
  const conflict =
    named.length > 1 || (hook && hook.fields.get('command')?.value !== VIBE_HOOK.command);
  const match = hook?.fields.get('match')?.value;
  const active =
    hook?.fields.get('type')?.value === VIBE_HOOK.type && (match === undefined || match === '*');
  return { content, inline, insert, entries, hook, conflict, active };
}

export function readVibeHooks(path: string) {
  return readHookConfig('mistral-vibe', 'Mistral Vibe', path, parseHooks);
}
