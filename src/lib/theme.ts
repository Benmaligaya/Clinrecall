import type { SubjectAccentKey } from '../data/types';

export interface SubjectThemeClasses {
  badge: string;
  border: string;
  softBg: string;
  text: string;
  ring: string;
  button: string;
  progressFill: string;
}

export const SUBJECT_THEMES: Record<SubjectAccentKey, SubjectThemeClasses> = {
  amber: {
    badge:
      'bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40',
    border: 'border-amber-300 dark:border-amber-500/40',
    softBg: 'bg-amber-50 dark:bg-amber-500/10',
    text: 'text-amber-700 dark:text-amber-300',
    ring: 'focus:ring-amber-400 focus-visible:ring-amber-400',
    button:
      'bg-amber-500 text-white border-b-4 border-amber-700 hover:bg-amber-400 active:translate-y-0.5 active:border-b-2',
    progressFill: 'bg-amber-500 dark:bg-amber-400',
  },
  crimson: {
    badge:
      'bg-rose-100 text-rose-800 border border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/40',
    border: 'border-rose-300 dark:border-rose-500/40',
    softBg: 'bg-rose-50 dark:bg-rose-500/10',
    text: 'text-rose-700 dark:text-rose-300',
    ring: 'focus:ring-rose-400 focus-visible:ring-rose-400',
    button:
      'bg-rose-600 text-white border-b-4 border-rose-800 hover:bg-rose-500 active:translate-y-0.5 active:border-b-2',
    progressFill: 'bg-rose-500 dark:bg-rose-400',
  },
  teal: {
    badge:
      'bg-teal-100 text-teal-800 border border-teal-300 dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/40',
    border: 'border-teal-300 dark:border-teal-500/40',
    softBg: 'bg-teal-50 dark:bg-teal-500/10',
    text: 'text-teal-700 dark:text-teal-300',
    ring: 'focus:ring-teal-400 focus-visible:ring-teal-400',
    button:
      'bg-teal-600 text-white border-b-4 border-teal-800 hover:bg-teal-500 active:translate-y-0.5 active:border-b-2',
    progressFill: 'bg-teal-500 dark:bg-teal-400',
  },
  indigo: {
    badge:
      'bg-indigo-100 text-indigo-800 border border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/40',
    border: 'border-indigo-300 dark:border-indigo-500/40',
    softBg: 'bg-indigo-50 dark:bg-indigo-500/10',
    text: 'text-indigo-700 dark:text-indigo-300',
    ring: 'focus:ring-indigo-400 focus-visible:ring-indigo-400',
    button:
      'bg-indigo-600 text-white border-b-4 border-indigo-800 hover:bg-indigo-500 active:translate-y-0.5 active:border-b-2',
    progressFill: 'bg-indigo-500 dark:bg-indigo-400',
  },
  emerald: {
    badge:
      'bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
    border: 'border-emerald-300 dark:border-emerald-500/40',
    softBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    text: 'text-emerald-700 dark:text-emerald-300',
    ring: 'focus:ring-emerald-400 focus-visible:ring-emerald-400',
    button:
      'bg-emerald-600 text-white border-b-4 border-emerald-800 hover:bg-emerald-500 active:translate-y-0.5 active:border-b-2',
    progressFill: 'bg-emerald-500 dark:bg-emerald-400',
  },
};
