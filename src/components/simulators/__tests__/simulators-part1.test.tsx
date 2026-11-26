import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SpectrophotometrySim } from '../SpectrophotometrySim';
import { RbcCoagulationSim } from '../RbcCoagulationSim';
import { UrinalysisSedimentSim } from '../UrinalysisSedimentSim';

describe('SpectrophotometrySim', () => {
  it('updates Absorbance (A) and %T readouts when concentration changes and warns when A > 2.0', async () => {
    render(<SpectrophotometrySim initialPreset="beer-lambert" />);

    const absorbanceReadout = screen.getByTestId('absorbance-value');
    const transmittanceReadout = screen.getByTestId('transmittance-value');
    const initialA = absorbanceReadout.textContent;
    const initialT = transmittanceReadout.textContent;

    const concentrationSlider = screen.getByLabelText(/analyte concentration/i);
    fireEvent.change(concentrationSlider, { target: { value: '2.5' } });

    expect(absorbanceReadout.textContent).not.toBe(initialA);
    expect(transmittanceReadout.textContent).not.toBe(initialT);
    expect(screen.getByText(/linearity warning/i)).toBeInTheDocument();
  });

  it('switches to Michaelis-Menten tab and displays Vmax, Km, and live V0 indicators', async () => {
    const user = userEvent.setup();
    render(<SpectrophotometrySim initialPreset="beer-lambert" />);

    await user.click(screen.getByRole('tab', { name: /michaelis-menten/i }));

    expect(screen.getByText(/Vmax Ceiling/i)).toBeInTheDocument();
    expect(screen.getByText(/Km Constant/i)).toBeInTheDocument();

    const velocityReadout = screen.getByTestId('velocity-value');
    const initialV0 = velocityReadout.textContent;

    const substrateSlider = screen.getByLabelText(/substrate concentration/i);
    fireEvent.change(substrateSlider, { target: { value: '80' } });

    expect(velocityReadout.textContent).not.toBe(initialV0);
  });

  it('supports initialPreset="glucose-standard" and "michaelis-menten"', () => {
    const { unmount } = render(<SpectrophotometrySim initialPreset="glucose-standard" />);
    expect(screen.getByText(/Hexokinase Standard Preset \(340 nm\)/i)).toBeInTheDocument();
    unmount();

    render(<SpectrophotometrySim initialPreset="michaelis-menten" />);
    expect(screen.getByLabelText(/substrate concentration/i)).toBeInTheDocument();
  });
});

describe('RbcCoagulationSim', () => {
  it('displays MCV < 80 fL when Microcytic / Hypochromic is selected', async () => {
    const user = userEvent.setup();
    render(<RbcCoagulationSim initialPreset="rbc-morphometry" />);

    await user.click(screen.getByRole('button', { name: /microcytic \/ hypochromic/i }));

    expect(screen.getByText(/MCV < 80 fL/i)).toBeInTheDocument();
    expect(screen.getByTestId('mcv-value').textContent).toMatch(/\b6\d\s*fL|\b7\d\s*fL/);
  });

  it('switches to Coagulation Cascade tab and shows aPTT: Prolonged and PT: Normal for Factor VIII', async () => {
    const user = userEvent.setup();
    render(<RbcCoagulationSim initialPreset="rbc-morphometry" />);

    await user.click(screen.getByRole('tab', { name: /coagulation cascade/i }));
    await user.click(screen.getByRole('button', { name: /factor viii/i }));

    expect(screen.getByText(/aPTT:\s*Prolonged/i)).toBeInTheDocument();
    expect(screen.getByText(/PT:\s*Normal/i)).toBeInTheDocument();
  });

  it('supports initialPreset="coagulation-cascade" and "hemoglobinopathy"', () => {
    const { unmount } = render(<RbcCoagulationSim initialPreset="hemoglobinopathy" />);
    expect(screen.getByText(/Target Cells \(Codocytes\)/i)).toBeInTheDocument();
    unmount();

    render(<RbcCoagulationSim initialPreset="coagulation-cascade" />);
    expect(screen.getByRole('button', { name: /factor viii/i })).toBeInTheDocument();
  });
});

describe('UrinalysisSedimentSim', () => {
  it('updates dipstick indicators to LE: + and Nitrite: + and sediment caption for Acute Bacterial UTI', async () => {
    const user = userEvent.setup();
    render(<UrinalysisSedimentSim initialPreset="dipstick-chemistry" />);

    const initialCaption = screen.getByTestId('sediment-caption').textContent;

    await user.click(screen.getByRole('button', { name: /acute bacterial uti/i }));

    expect(screen.getByText(/LE:\s*\+/i)).toBeInTheDocument();
    expect(screen.getByText(/Nitrite:\s*\+/i)).toBeInTheDocument();
    expect(screen.getByTestId('sediment-caption').textContent).not.toBe(initialCaption);
    expect(screen.getByTestId('sediment-caption').textContent).toMatch(/wbc|neutrophil|bacteria/i);
  });

  it('updates dipstick and microscopic field for Nephrotic Syndrome and Alkaline Triple Phosphate', async () => {
    const user = userEvent.setup();
    render(<UrinalysisSedimentSim initialPreset="urine-casts" />);

    await user.click(screen.getByRole('button', { name: /nephrotic syndrome/i }));
    expect(screen.getByText(/Protein:\s*4\+/i)).toBeInTheDocument();
    expect(screen.getByTestId('sediment-caption').textContent).toMatch(/fatty cast|oval fat/i);

    await user.click(screen.getByRole('button', { name: /alkaline triple phosphate/i }));
    expect(screen.getByText(/pH:\s*8\.0/i)).toBeInTheDocument();
    expect(screen.getByTestId('sediment-caption').textContent).toMatch(/coffin-lid|triple phosphate/i);
  });
});
