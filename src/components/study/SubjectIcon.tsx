import type { SubjectId } from '../../data/types';

export interface SubjectIconProps {
  subjectId: SubjectId;
  className?: string;
}

/**
 * Custom clinical laboratory SVG emblems for each of the 5 core MedTech subjects.
 */
export function SubjectIcon({ subjectId, className = 'h-6 w-6' }: SubjectIconProps) {
  switch (subjectId) {
    case 'clinical-chemistry':
      // Cuvette & spectrophotometric light beam flask
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4h8M13 4v7.5L7.8 21.8A3 3 0 0 0 10.5 26h11a3 3 0 0 0 2.7-4.2L19 11.5V4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 19.5h12.8l1.4 2.7a1.5 1.5 0 0 1-1.35 2.18H9.55A1.5 1.5 0 0 1 8.2 22.2l1.4-2.7Z"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <circle cx="15" cy="22" r="1.3" fill="currentColor" />
          <circle cx="18.5" cy="20.5" r="1" fill="currentColor" />
        </svg>
      );

    case 'hematology':
      // Biconcave RBC + micro-pipette drop
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.2" />
          <ellipse cx="16" cy="16" rx="5" ry="3.6" stroke="currentColor" strokeWidth="2" />
          <circle cx="23.5" cy="7.5" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'clinical-microscopy':
      // Laboratory microscope & slide stage
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 5l4 1-2.5 9.5-4-1L14 5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 10.5A7.5 7.5 0 0 1 23 18c0 3.2-2 6-5 7H9M8 25h16M10 19h8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'immunology-serology':
      // Y-shaped IgG antibody binding antigen
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 26v-9.5M16 16.5L8.5 9M16 16.5L23.5 9M10.5 14L7 10.5M21.5 14L25 10.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7.5" cy="6.5" r="2.3" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="24.5" cy="6.5" r="2.3" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );

    case 'microbiology':
      // Culture petri dish with bacterial colonies
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="13" r="1.8" fill="currentColor" />
          <circle cx="18.5" cy="12" r="1.4" fill="currentColor" />
          <circle cx="14.5" cy="19.5" r="2" fill="currentColor" />
          <circle cx="20.5" cy="18" r="1.2" fill="currentColor" />
          <path d="M10 16.5c2-1 4-1 5.5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'uploaded-pdf':
    case 'uploaded-pdf-synovial':
    case 'uploaded-pdf-hema':
    case 'uploaded-pdf-hema-2':
      // Document sheet + body fluid drop emblem
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 5h10l6 6v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M18 5v6h6" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
          <path
            d="M15 14.5s3.5 4 3.5 6.2a3.5 3.5 0 1 1-7 0c0-2.2 3.5-6.2 3.5-6.2Z"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
}
