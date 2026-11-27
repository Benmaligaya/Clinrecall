import type { VisualSimId } from '../../data/types';
import { SpectrophotometrySim } from './SpectrophotometrySim';
import { RbcCoagulationSim } from './RbcCoagulationSim';
import { UrinalysisSedimentSim } from './UrinalysisSedimentSim';
import { ElisaHookSim } from './ElisaHookSim';
import { GramBiochemSim } from './GramBiochemSim';
import { BodyFluidsSim } from './BodyFluidsSim';

export interface SimulatorRendererProps {
  simId: VisualSimId;
  preset?: string;
}

/**
 * Routes a lesson's `VisualSimId` and optional `visualPreset` to its interactive simulator component.
 */
export function SimulatorRenderer({ simId, preset }: SimulatorRendererProps) {
  switch (simId) {
    case 'spectrophotometry':
      return <SpectrophotometrySim initialPreset={preset} />;
    case 'rbc-coagulation':
      return <RbcCoagulationSim initialPreset={preset} />;
    case 'urinalysis-sediment':
      return <UrinalysisSedimentSim initialPreset={preset} />;
    case 'elisa-hook':
      return <ElisaHookSim initialPreset={preset} />;
    case 'gram-biochem':
      return <GramBiochemSim initialPreset={preset} />;
    case 'body-fluids':
      return <BodyFluidsSim initialPreset={preset} />;
  }
}
