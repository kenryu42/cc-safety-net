import { describe, expect, test } from 'bun:test';
import { assertReleaseVersion, classifyReleaseState } from '../../scripts/release-state';

describe('release state', () => {
  const matchingRelease = {
    requestedVersion: '2.0.0',
    packageVersion: '2.0.0',
    pluginVersion: '2.0.0',
    codexVersion: '2.0.0',
    cursorVersion: '2.0.0',
    kimiVersion: '2.0.0',
    headCommit: 'release',
    tagCommit: 'release',
    npmCommit: null,
  };

  test('accepts stable semantic versions only', () => {
    expect(assertReleaseVersion('2.0.0')).toBe('2.0.0');
    expect(() => assertReleaseVersion('v2.0.0')).toThrow('stable semantic version');
    expect(() => assertReleaseVersion('2.0.0-beta.1')).toThrow('stable semantic version');
    expect(() => assertReleaseVersion('2.0')).toThrow('stable semantic version');
  });

  test('rejects mismatched versions and mutable tag targets', () => {
    for (const mismatch of [
      { pluginVersion: '1.9.0', kimiVersion: '1.9.0' },
      { kimiVersion: '1.9.0' },
      { codexVersion: '1.9.0' },
      { cursorVersion: '1.9.0' },
    ]) {
      expect(() => classifyReleaseState({ ...matchingRelease, ...mismatch })).toThrow(
        'version files disagree',
      );
    }
    expect(() => classifyReleaseState({ ...matchingRelease, headCommit: 'other' })).toThrow(
      'immutable tag',
    );
  });

  test('rejects a recorded release version without its immutable tag', () => {
    expect(() => classifyReleaseState({ ...matchingRelease, tagCommit: null })).toThrow(
      'Release version is already recorded without its immutable tag',
    );
  });

  test('rejects published package identity that differs from the immutable tag', () => {
    expect(() => classifyReleaseState({ ...matchingRelease, npmCommit: 'other' })).toThrow(
      'Published package identity does not match the immutable tag',
    );
  });

  test('accepts published resume only when npm, tag, and HEAD identify one commit', () => {
    expect(classifyReleaseState({ ...matchingRelease, npmCommit: 'release' })).toEqual({
      kind: 'published',
      commit: 'release',
    });
  });
});
