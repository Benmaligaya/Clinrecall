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
      'bg-slate-100 text-slate-700 border border-[#E2E8F0] dark:bg-slate-800 dark:text-slate-200 dark:border-[#334155]',
    border: 'border-[#E2E8F0] dark:border-[#334155]',
    softBg: 'bg-[#F8FAFC] dark:bg-[#0F172A]',
    text: 'text-[#0F766E] dark:text-teal-400',
    ring: 'focus:ring-[#0F766E] focus-visible:ring-[#0F766E]',
    button:
      'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59]',
    progressFill: 'bg-[#0F766E] dark:bg-teal-500',
  },
  crimson: {
    badge:
      'bg-slate-100 text-slate-700 border border-[#E2E8F0] dark:bg-slate-800 dark:text-slate-200 dark:border-[#334155]',
    border: 'border-[#E2E8F0] dark:border-[#334155]',
    softBg: 'bg-[#F8FAFC] dark:bg-[#0F172A]',
    text: 'text-[#0F766E] dark:text-teal-400',
    ring: 'focus:ring-[#0F766E] focus-visible:ring-[#0F766E]',
    button:
      'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59]',
    progressFill: 'bg-[#0F766E] dark:bg-teal-500',
  },
  teal: {
    badge:
      'bg-teal-50 text-[#0F766E] border border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800',
    border: 'border-[#E2E8F0] dark:border-[#334155]',
    softBg: 'bg-[#F8FAFC] dark:bg-[#0F172A]',
    text: 'text-[#0F766E] dark:text-teal-400',
    ring: 'focus:ring-[#0F766E] focus-visible:ring-[#0F766E]',
    button:
      'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59]',
    progressFill: 'bg-[#0F766E] dark:bg-teal-500',
  },
  indigo: {
    badge:
      'bg-slate-100 text-slate-700 border border-[#E2E8F0] dark:bg-slate-800 dark:text-slate-200 dark:border-[#334155]',
    border: 'border-[#E2E8F0] dark:border-[#334155]',
    softBg: 'bg-[#F8FAFC] dark:bg-[#0F172A]',
    text: 'text-[#0F766E] dark:text-teal-400',
    ring: 'focus:ring-[#0F766E] focus-visible:ring-[#0F766E]',
    button:
      'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59]',
    progressFill: 'bg-[#0F766E] dark:bg-teal-500',
  },
  emerald: {
    badge:
      'bg-slate-100 text-slate-700 border border-[#E2E8F0] dark:bg-slate-800 dark:text-slate-200 dark:border-[#334155]',
    border: 'border-[#E2E8F0] dark:border-[#334155]',
    softBg: 'bg-[#F8FAFC] dark:bg-[#0F172A]',
    text: 'text-[#0F766E] dark:text-teal-400',
    ring: 'focus:ring-[#0F766E] focus-visible:ring-[#0F766E]',
    button:
      'bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59]',
    progressFill: 'bg-[#0F766E] dark:bg-teal-500',
  },
};
