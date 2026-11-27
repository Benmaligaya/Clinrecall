import type { SubjectAccentKey } from '../data/types';

export interface SubjectThemeClasses {
  badge: string;
  border: string;
  deckBorder: string;
  iconBox: string;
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
    deckBorder:
      'border-amber-300 border-b-amber-500 hover:border-amber-400 dark:border-amber-500/50 dark:border-b-amber-600',
    iconBox:
      'bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40',
    softBg: 'bg-amber-50 dark:bg-amber-500/10',
    text: 'text-amber-700 dark:text-amber-300',
    ring: 'focus:ring-amber-400 focus-visible:ring-amber-400',
    button:
      'bg-amber-700 text-white border-2 border-b-4 border-amber-900 hover:bg-amber-800 active:translate-y-[2px] active:border-b-2',
    progressFill: 'bg-amber-500 dark:bg-amber-400',
  },
  crimson: {
    badge:
      'bg-rose-100 text-rose-800 border border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/40',
    border: 'border-rose-300 dark:border-rose-500/40',
    deckBorder:
      'border-rose-300 border-b-rose-500 hover:border-rose-400 dark:border-rose-500/50 dark:border-b-rose-600',
    iconBox:
      'bg-rose-100 text-rose-700 border border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/40',
    softBg: 'bg-rose-50 dark:bg-rose-500/10',
    text: 'text-rose-700 dark:text-rose-300',
    ring: 'focus:ring-rose-400 focus-visible:ring-rose-400',
    button:
      'bg-rose-600 text-white border-2 border-b-4 border-rose-800 hover:bg-rose-500 active:translate-y-[2px] active:border-b-2',
    progressFill: 'bg-rose-500 dark:bg-rose-400',
  },
  teal: {
    badge:
      'bg-teal-100 text-teal-800 border border-teal-300 dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/40',
    border: 'border-teal-300 dark:border-teal-500/40',
    deckBorder:
      'border-teal-300 border-b-teal-500 hover:border-teal-400 dark:border-teal-500/50 dark:border-b-teal-600',
    iconBox:
      'bg-teal-100 text-teal-700 border border-teal-300 dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/40',
    softBg: 'bg-teal-50 dark:bg-teal-500/10',
    text: 'text-teal-700 dark:text-teal-300',
    ring: 'focus:ring-teal-400 focus-visible:ring-teal-400',
    button:
      'bg-teal-600 text-white border-2 border-b-4 border-teal-800 hover:bg-teal-500 active:translate-y-[2px] active:border-b-2',
    progressFill: 'bg-teal-500 dark:bg-teal-400',
  },
  indigo: {
    badge:
      'bg-indigo-100 text-indigo-800 border border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/40',
    border: 'border-indigo-300 dark:border-indigo-500/40',
    deckBorder:
      'border-indigo-300 border-b-indigo-500 hover:border-indigo-400 dark:border-indigo-500/50 dark:border-b-indigo-600',
    iconBox:
      'bg-indigo-100 text-indigo-700 border border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/40',
    softBg: 'bg-indigo-50 dark:bg-indigo-500/10',
    text: 'text-indigo-700 dark:text-indigo-300',
    ring: 'focus:ring-indigo-400 focus-visible:ring-indigo-400',
    button:
      'bg-indigo-600 text-white border-2 border-b-4 border-indigo-800 hover:bg-indigo-500 active:translate-y-[2px] active:border-b-2',
    progressFill: 'bg-indigo-500 dark:bg-indigo-400',
  },
  emerald: {
    badge:
      'bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
    border: 'border-emerald-300 dark:border-emerald-500/40',
    deckBorder:
      'border-emerald-300 border-b-emerald-500 hover:border-emerald-400 dark:border-emerald-500/50 dark:border-b-emerald-600',
    iconBox:
      'bg-emerald-100 text-emerald-700 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
    softBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    text: 'text-emerald-700 dark:text-emerald-300',
    ring: 'focus:ring-emerald-400 focus-visible:ring-emerald-400',
    button:
      'bg-emerald-700 text-white border-2 border-b-4 border-emerald-900 hover:bg-emerald-800 active:translate-y-[2px] active:border-b-2',
    progressFill: 'bg-emerald-500 dark:bg-emerald-400',
  },
  sky: {
    badge:
      'bg-sky-100 text-sky-800 border border-sky-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/40',
    border: 'border-sky-300 dark:border-sky-500/40',
    deckBorder:
      'border-sky-300 border-b-sky-500 hover:border-sky-400 dark:border-sky-500/50 dark:border-b-sky-600',
    iconBox:
      'bg-sky-100 text-sky-700 border border-sky-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/40',
    softBg: 'bg-sky-50 dark:bg-sky-500/10',
    text: 'text-sky-700 dark:text-sky-300',
    ring: 'focus:ring-sky-400 focus-visible:ring-sky-400',
    button:
      'bg-sky-700 text-white border-2 border-b-4 border-sky-900 hover:bg-sky-800 active:translate-y-[2px] active:border-b-2',
    progressFill: 'bg-sky-500 dark:bg-sky-400',
  },
};
