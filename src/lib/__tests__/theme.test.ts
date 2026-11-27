import { describe, expect, it } from 'vitest';
import type { SubjectAccentKey } from '../../data/types';
import { SUBJECT_THEMES, type SubjectThemeClasses } from '../theme';

const ACCENT_KEYS: SubjectAccentKey[] = [
  'amber',
  'crimson',
  'teal',
  'indigo',
  'emerald',
  'sky',
];

const REQUIRED_FIELDS: (keyof SubjectThemeClasses)[] = [
  'badge',
  'border',
  'deckBorder',
  'iconBox',
  'softBg',
  'text',
  'ring',
  'button',
  'progressFill',
];

describe('SUBJECT_THEMES', () => {
  it('defines all five subject accent keys with static non-empty Tailwind classes', () => {
    expect(Object.keys(SUBJECT_THEMES).sort()).toEqual([...ACCENT_KEYS].sort());

    for (const key of ACCENT_KEYS) {
      const classes = SUBJECT_THEMES[key];
      expect(classes).toBeDefined();

      for (const field of REQUIRED_FIELDS) {
        const value = classes[field];
        expect(typeof value).toBe('string');
        expect(value.trim().length).toBeGreaterThan(0);
        expect(value).not.toContain('${');
      }
    }
  });
});
