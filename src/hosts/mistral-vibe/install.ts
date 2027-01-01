import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Environment } from '@/core/environment';
import { atomicWriteFile } from '@/core/io/atomic-write';
import { lstatOrUndefined } from '@/hosts/detect/context';
import { getVibeHome, parseHooks, readVibeHooks, VIBE_HOOK } from './config';

function editHooks(file: ReturnType<typeof parseHooks>, remove: boolean) {
  const { content, inline, hook } = file;
  if (hook && remove) {
    const after =
      hook.comma === undefined
        ? content.slice(hook.end)
        : content.slice(hook.end, hook.comma) + content.slice(hook.comma + 1);
    return content.slice(0, hook.start) + after;
  }
  if (hook) {
    return [...hook.fields]
      .reverse()
      .reduce(
        (text, [key, field]) =>
          key === 'type' || key === 'match'
            ? text.slice(0, field.start) + JSON.stringify(VIBE_HOOK[key]) + text.slice(field.end)
            : text,
        content,
      );
  }
  const fields = Object.entries(VIBE_HOOK).map(([key, value]) => `${key} = "${value}"`);
  if (inline) {
    const last = file.entries.at(-1);
    const pos = last?.end ?? file.insert;
    return (
      content.slice(0, pos) + (last ? ', ' : '') + `{ ${fields.join(', ')} }` + content.slice(pos)
    );
  }
  const newline = content.includes('\r\n') ? '\r\n' : '\n';
  const prefix = content && !content.endsWith('\n') ? newline : '';
  return content + prefix + ['[[hooks]]', ...fields, ''].join(newline);
}

function updateHooks(environment: Environment, remove: boolean) {
  const home = getVibeHome(environment);
  const path = join(home, 'hooks.toml');
  const info = lstatOrUndefined(path);
  if (info && !info.isFile()) throw new Error(`Expected a regular file at ${path}`);
  const result = readVibeHooks(path);
  if ('errors' in result && result.errors?.[0]) throw new Error(result.errors[0]);
  const file = 'value' in result ? result.value : parseHooks('');
  if (file.conflict) throw new Error(`Another hook named ${VIBE_HOOK.name} exists in ${path}`);
  if (remove ? !file.hook : file.active) return { path, alreadyInstalled: !remove };

  const content = editHooks(file, remove);
  mkdirSync(home, { recursive: true });
  atomicWriteFile(path, content);
  return { path, alreadyInstalled: remove };
}

export const installMistralVibe = (environment: Environment) => updateHooks(environment, false);
export const uninstallMistralVibe = (environment: Environment) => updateHooks(environment, true);
