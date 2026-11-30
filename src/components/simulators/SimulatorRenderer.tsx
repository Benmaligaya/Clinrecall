import { Suspense, lazy } from 'react';
import type { VisualSimId } from '../../data/types';

const SpectrophotometrySim = lazy(() =>
  import('./SpectrophotometrySim').then((m) => ({ default: m.SpectrophotometrySim }))
);
const RbcCoagulationSim = lazy(() =>
  import('./RbcCoagulationSim').then((m) => ({ default: m.RbcCoagulationSim }))
);
const UrinalysisSedimentSim = lazy(() =>
  import('./UrinalysisSedimentSim').then((m) => ({ default: m.UrinalysisSedimentSim }))
);
const ElisaHookSim = lazy(() =>
  import('./ElisaHookSim').then((m) => ({ default: m.ElisaHookSim }))
);
const GramBiochemSim = lazy(() =>
  import('./GramBiochemSim').then((m) => ({ default: m.GramBiochemSim }))
);
const BodyFluidsSim = lazy(() =>
  import('./BodyFluidsSim').then((m) => ({ default: m.BodyFluidsSim }))
);

export interface SimulatorRendererProps {
  simId: VisualSimId;
  preset?: string;
}

function SimulatorFallback() {
  return (
    <div
      role="status"
      className="rounded-2xl border border-[#E5E0F5] bg-white p-6 text-center text-xs font-semibold text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]"
    >
      Loading simulator...
    </div>
  );
}

/**
 * Routes a lesson's `VisualSimId` and optional `visualPreset` to its lazy-loaded interactive simulator component.
 */
export function SimulatorRenderer({ simId, preset }: SimulatorRendererProps) {
  let simNode: JSX.Element;
  switch (simId) {
    case 'spectrophotometry':
      simNode = <SpectrophotometrySim initialPreset={preset} />;
      break;
    case 'rbc-coagulation':
      simNode = <RbcCoagulationSim initialPreset={preset} />;
      break;
    case 'urinalysis-sediment':
      simNode = <UrinalysisSedimentSim initialPreset={preset} />;
      break;
    case 'elisa-hook':
      simNode = <ElisaHookSim initialPreset={preset} />;
      break;
    case 'gram-biochem':
      simNode = <GramBiochemSim initialPreset={preset} />;
      break;
    case 'body-fluids':
      simNode = <BodyFluidsSim initialPreset={preset} />;
      break;
  }

  return <Suspense fallback={<SimulatorFallback />}>{simNode}</Suspense>;
}
