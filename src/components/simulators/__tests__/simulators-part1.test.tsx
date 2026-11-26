import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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

  it('uses SVG viewBox attributes without CSS translateX/Y stacking on animated cuvette, cast, and bacteria rects', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<SpectrophotometrySim initialPreset="beer-lambert" />);

    const cuvetteRect = screen.getByTestId('cuvette-rect');
    expect(cuvetteRect).toHaveAttribute('x', '203');
    expect(cuvetteRect.style.transform).not.toContain('translateX');

    const chromogenRect = screen.getByTestId('chromogen-rect');
    expect(chromogenRect).toHaveAttribute('x', '207');
    expect(chromogenRect.style.transform).not.toContain('translateX');
    unmount();

    render(<UrinalysisSedimentSim initialPreset="dipstick-chemistry" />);
    const hyalineCast = screen.getByTestId('hyaline-cast-rect');
    expect(hyalineCast).toHaveAttribute('x', '118');
    expect(hyalineCast).toHaveAttribute('y', '72');
    expect(hyalineCast.style.transform).not.toContain('translateY');

    await user.click(screen.getByRole('button', { name: /acute bacterial uti/i }));
    const rod1 = screen.getByTestId('uti-rod-1');
    const rod2 = screen.getByTestId('uti-rod-2');
    expect(rod1).toHaveAttribute('x');
    expect(rod2).toHaveAttribute('x');
    expect(rod1.style.transform).not.toContain('translateX');
    expect(rod2.style.transform).not.toContain('translateX');
  });
});

describe('RbcCoagulationSim SVG keyboard accessibility & Fibrinogen blocked state', () => {
  it('supports keyboard activation on coagulation SVG factor nodes and shows Fibrinogen blocked state for Common pathway', async () => {
    const user = userEvent.setup();
    render(<RbcCoagulationSim initialPreset="coagulation-cascade" />);

    const extrinsicNode = screen.getByRole('button', { name: /tissue factor and factor vii cascade node/i });
    expect(extrinsicNode).toHaveAttribute('tabindex', '0');
    expect(extrinsicNode).toHaveClass('focus-visible:outline');
    expect(extrinsicNode).not.toHaveClass('focus:outline-none');
    extrinsicNode.focus();
    await user.keyboard('{Enter}');

    expect(screen.getByText(/PT:\s*Prolonged/i)).toBeInTheDocument();
    expect(screen.getByText(/aPTT:\s*Normal/i)).toBeInTheDocument();

    const commonNode = screen.getByRole('button', { name: /common pathway factor x and v cascade node/i });
    expect(commonNode).toHaveClass('focus-visible:outline');
    expect(commonNode).not.toHaveClass('focus:outline-none');
    commonNode.focus();
    await user.keyboard(' ');

    expect(screen.getByText(/PT:\s*Prolonged/i)).toBeInTheDocument();
    expect(screen.getByText(/aPTT:\s*Prolonged/i)).toBeInTheDocument();
    const fibrinogenNode = screen.getByTestId('coag-node-fibrinogen');
    expect(fibrinogenNode).toHaveAttribute('data-blocked', 'true');
    await waitFor(() => {
      expect(fibrinogenNode.getAttribute('fill')).toMatch(/#F43F5E|rgba\(244,\s*63,\s*94,\s*1\)/i);
    });
  });

  it('uses dark-mode-aware SVG text fill classes across part 1 simulators', () => {
    const { unmount: unmountSpec } = render(<SpectrophotometrySim initialPreset="michaelis-menten" />);
    const zeroOrderText = screen.getByText(/Zero-Order Zone/i, { selector: 'text' });
    expect(zeroOrderText).not.toHaveAttribute('fill');
    expect(zeroOrderText.getAttribute('class')).toMatch(/dark:fill-/);
    unmountSpec();

    const { unmount: unmountRbc } = render(<RbcCoagulationSim initialPreset="coagulation-cascade" />);
    const intrinsicText = screen.getByText(/INTRINSIC \(aPTT\)/i, { selector: 'text' });
    expect(intrinsicText).not.toHaveAttribute('fill');
    expect(intrinsicText.getAttribute('class')).toMatch(/dark:fill-/);
    unmountRbc();

    render(<UrinalysisSedimentSim initialPreset="dipstick-chemistry" />);
    const nitriteSvgLabel = screen.getByText('Nitrite', { selector: 'text' });
    expect(nitriteSvgLabel).not.toHaveAttribute('fill');
    expect(nitriteSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);
  });
});
