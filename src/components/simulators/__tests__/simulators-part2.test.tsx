import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ElisaHookSim } from '../ElisaHookSim';
import { GramBiochemSim } from '../GramBiochemSim';
import { BodyFluidsSim } from '../BodyFluidsSim';
import { SimulatorRenderer } from '../SimulatorRenderer';
import type { VisualSimId } from '../../../data/types';

describe('ElisaHookSim', () => {
  it('advances ELISA steps to Chromogenic Substrate and displays signal/color developed', async () => {
    const user = userEvent.setup();
    render(<ElisaHookSim initialPreset="elisa-principles" />);

    const substrateStepBtn = screen.getByRole('button', { name: /chromogenic substrate/i });
    await user.click(substrateStepBtn);

    expect(screen.getByTestId('elisa-signal-status').textContent).toMatch(/color developed|positive signal/i);

    await user.click(screen.getByRole('button', { name: /competitive/i }));
    expect(screen.getByTestId('elisa-signal-status').textContent).toMatch(/inverse|color developed|signal/i);
  });

  it('switches to Zone of Equivalence and displays Prozone (False Negative) at high antibody excess', async () => {
    const user = userEvent.setup();
    render(<ElisaHookSim initialPreset="elisa-principles" />);

    await user.click(screen.getByRole('tab', { name: /zone of equivalence/i }));

    const titerSlider = screen.getByRole('slider', { name: /antibody concentration/i });
    fireEvent.change(titerSlider, { target: { value: '95' } });

    expect(screen.getByTestId('zone-status-badge').textContent).toMatch(/Prozone \(False Negative\)/i);

    fireEvent.change(titerSlider, { target: { value: '50' } });
    expect(screen.getByTestId('zone-status-badge').textContent).toMatch(/Zone of Equivalence/i);

    fireEvent.change(titerSlider, { target: { value: '10' } });
    expect(screen.getByTestId('zone-status-badge').textContent).toMatch(/Postzone/i);
  });

  it('supports initialPreset="zone-of-equivalence" and uses SVG coordinate attributes without translate stacking', () => {
    render(<ElisaHookSim initialPreset="zone-of-equivalence" />);

    const marker = screen.getByTestId('equivalence-point');
    expect(marker).toHaveAttribute('cx');
    expect(marker).toHaveAttribute('cy');
    expect(marker.style.transform).not.toContain('translate');
  });
});

describe('GramBiochemSim', () => {
  it('shows Gram+ Purple and Gram- Colorless on Decolorizer, then Gram- Pink / Red on Safranin', async () => {
    const user = userEvent.setup();
    render(<GramBiochemSim initialPreset="gram-stain" />);

    await user.click(screen.getByRole('button', { name: /decolorizer/i }));
    expect(screen.getByTestId('gram-pos-color').textContent).toMatch(/Purple/i);
    expect(screen.getByTestId('gram-neg-color').textContent).toMatch(/Colorless/i);

    await user.click(screen.getByRole('button', { name: /safranin/i }));
    expect(screen.getByTestId('gram-pos-color').textContent).toMatch(/Purple/i);
    expect(screen.getByTestId('gram-neg-color').textContent).toMatch(/Pink\s*\/\s*Red/i);
  });

  it('switches to Biochemical Bench and shows Bubbling (+) for Staphylococcus aureus Catalase', async () => {
    const user = userEvent.setup();
    render(<GramBiochemSim initialPreset="gram-stain" />);

    await user.click(screen.getByRole('tab', { name: /biochemical bench/i }));
    await user.click(screen.getByRole('button', { name: /staphylococcus aureus/i }));
    await user.click(screen.getByRole('button', { name: /catalase/i }));

    expect(screen.getByTestId('biochem-result-badge').textContent).toMatch(/Bubbling \(\+\)/i);

    await user.click(screen.getByRole('button', { name: /salmonella enterica/i }));
    await user.click(screen.getByRole('button', { name: /tsi slant/i }));
    expect(screen.getByTestId('biochem-result-badge').textContent).toMatch(/K\/A/i);
  });

  it('uses SVG coordinate attributes without CSS translate stacking on animated Gram/Biochem rects', () => {
    render(<GramBiochemSim initialPreset="gram-stain" />);
    const gramPosWall = screen.getByTestId('gram-pos-wall');
    expect(gramPosWall).toHaveAttribute('x');
    expect(gramPosWall).toHaveAttribute('y');
    expect(gramPosWall.style.transform).not.toContain('translate');
  });
});

describe('BodyFluidsSim', () => {
  it('updates 3-tube CSF profiles across Traumatic Tap, ICH, Bacterial, TB, and Fungal Meningitis', async () => {
    const user = userEvent.setup();
    render(<BodyFluidsSim initialPreset="csf-meningitis" />);

    const tube1 = screen.getByTestId('csf-tube-1-liquid');
    expect(tube1).toHaveAttribute('x');
    expect(tube1).toHaveAttribute('y');
    expect(tube1.style.transform).not.toContain('translate');

    await user.click(screen.getByRole('button', { name: /traumatic tap/i }));
    expect(screen.getByTestId('csf-tube-pattern').textContent).toMatch(/1 > 2 > 3 Clearing/i);
    expect(screen.getByTestId('csf-tube-1-supernatant')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /intracranial hemorrhage/i }));
    expect(screen.getByTestId('csf-tube-pattern').textContent).toMatch(/1 = 2 = 3 Uniform.*Xanthochromic/i);

    await user.click(screen.getByRole('button', { name: /bacterial meningitis/i }));
    expect(screen.getByTestId('csf-wbc').textContent).toMatch(/PMNs/i);
    expect(screen.getByTestId('csf-glucose').textContent).toMatch(/<40 mg\/dL/i);
    expect(screen.getByTestId('csf-lactate').textContent).toMatch(/>35 mg\/dL/i);
    expect(screen.getByTestId('csf-ldh').textContent).toMatch(/LD4 & LD5/i);

    await user.click(screen.getByRole('button', { name: /tubercular meningitis/i }));
    expect(screen.getByTestId('csf-diagnostic-note').textContent).toMatch(/pellicle/i);

    await user.click(screen.getByRole('button', { name: /fungal \/ cryptococcus/i }));
    expect(screen.getByTestId('csf-diagnostic-note').textContent).toMatch(/India Ink/i);
  });

  it('supports Amniotic FLM & Liley tab and updates FLM metrics and Liley Zone indicator', async () => {
    const user = userEvent.setup();
    render(<BodyFluidsSim initialPreset="amniotic-flm" />);

    expect(screen.getByTestId('flm-ls-ratio').textContent).toMatch(/L\/S Ratio >2\.0/i);
    expect(screen.getByTestId('flm-amniostat').textContent).toMatch(/Amniostat PG/i);
    expect(screen.getByTestId('flm-lamellar').textContent).toMatch(/>32,000\/uL/i);
    expect(screen.getByTestId('flm-od650').textContent).toMatch(/OD 650 >0\.150/i);

    const lileyMarker = screen.getByTestId('liley-od450-marker');
    expect(lileyMarker).toHaveAttribute('cx');
    expect(lileyMarker).toHaveAttribute('cy');
    expect(lileyMarker.style.transform).not.toContain('translate');

    await user.click(screen.getByRole('button', { name: /hdn zone iii/i }));
    expect(screen.getByTestId('amniotic-liley-badge').textContent).toMatch(/Zone III/i);

    await user.click(screen.getByRole('button', { name: /meconium/i }));
    expect(screen.getByTestId('flm-amniostat').textContent).toMatch(/Unaffected by Meconium/i);

    await user.click(screen.getByRole('button', { name: /maternal urine/i }));
    expect(screen.getByTestId('amniotic-liley-badge').textContent).toMatch(/Maternal Urine/i);
  });

  it('supports Sputum & Sweat Cl⁻ tab with sputum macroscopy presets and Gibson-Cooke slider thresholds', async () => {
    const user = userEvent.setup();
    render(<BodyFluidsSim initialPreset="sputum-sweat" />);

    expect(screen.getByTestId('sputum-etiology').textContent).toMatch(/Klebsiella pneumoniae/i);

    await user.click(screen.getByRole('button', { name: /bright green/i }));
    expect(screen.getByTestId('sputum-etiology').textContent).toMatch(/Pseudomonas aeruginosa/i);

    await user.click(screen.getByRole('button', { name: /3-layer/i }));
    expect(screen.getByTestId('sputum-3-layer-group')).toBeInTheDocument();

    const sweatSlider = screen.getByRole('slider', { name: /sweat chloride concentration/i });
    fireEvent.change(sweatSlider, { target: { value: '25' } });
    expect(screen.getByTestId('sweat-cl-status').textContent).toMatch(/<40 mEq\/L Normal/i);

    fireEvent.change(sweatSlider, { target: { value: '55' } });
    expect(screen.getByTestId('sweat-cl-status').textContent).toMatch(/40–69 mEq\/L Borderline CF/i);

    fireEvent.change(sweatSlider, { target: { value: '82' } });
    expect(screen.getByTestId('sweat-cl-status').textContent).toMatch(
      /≥70 mEq\/L Diagnostic of Cystic Fibrosis \(Gibson-Cooke Pilocarpine\)/i,
    );

    const sweatMarker = screen.getByTestId('sweat-gauge-marker');
    expect(sweatMarker).toHaveAttribute('cx');
    expect(sweatMarker).toHaveAttribute('cy');
    expect(sweatMarker.style.transform).not.toContain('translate');
  });

  it('supports Synovial Fluid & Seminal Fluid tabs with crystal birefringence and Eosin-Nigrosin presets', async () => {
    const user = userEvent.setup();
    render(<BodyFluidsSim initialPreset="synovial-fluid" />);

    expect(screen.getByTestId('synovial-microscopy').textContent).toMatch(/Monosodium Urate/i);
    await user.click(screen.getByRole('button', { name: /perpendicular/i }));
    expect(screen.getByText(/Compensated Field · Slow Ray Perpendicular/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /seminal fluid/i }));
    expect(screen.getByTestId('seminal-conc').textContent).toMatch(/20–160 million\/mL/i);

    await user.click(screen.getByRole('button', { name: /necrospermia/i }));
    expect(screen.getByTestId('seminal-viability').textContent).toMatch(/82% RED/i);

    await user.click(screen.getByRole('button', { name: /medico-legal/i }));
    expect(screen.getByTestId('seminal-barbiero-crystals')).toBeInTheDocument();
  });
});

describe('SimulatorRenderer', () => {
  it('renders without error for all 6 VisualSimId values', async () => {
    const simCases: Array<{ simId: VisualSimId; preset?: string; expectedText: RegExp }> = [
      { simId: 'spectrophotometry', preset: 'beer-lambert', expectedText: /Beer-Lambert/i },
      { simId: 'rbc-coagulation', preset: 'rbc-morphometry', expectedText: /RBC Morphometry/i },
      { simId: 'urinalysis-sediment', preset: 'dipstick-chemistry', expectedText: /Reagent Strip Readout/i },
      { simId: 'elisa-hook', preset: 'elisa-principles', expectedText: /ELISA/i },
      { simId: 'gram-biochem', preset: 'gram-stain', expectedText: /Gram Stain/i },
      { simId: 'body-fluids', preset: 'csf-meningitis', expectedText: /CSF 3-Tube/i },
    ];

    for (const testCase of simCases) {
      const { unmount } = render(
        <SimulatorRenderer simId={testCase.simId} preset={testCase.preset} />,
      );
      expect((await screen.findAllByText(testCase.expectedText)).length).toBeGreaterThan(0);
      unmount();
    }
  });
});

describe('Dark-mode SVG text contrast', () => {
  it('uses dark:fill- classes without hardcoded dark fill attributes on SVG background labels', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<ElisaHookSim initialPreset="elisa-principles" />);

    await user.click(screen.getByRole('button', { name: /chromogenic substrate/i }));
    const chromogenSvgLabel = screen.getByText(/TMB \+ H₂O₂ → Yellow Chromogen \(450 nm\)/i);
    expect(chromogenSvgLabel).not.toHaveAttribute('fill');
    expect(chromogenSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);

    await user.click(screen.getByRole('tab', { name: /zone of equivalence/i }));
    const equivalenceSvgLabel = screen.getByText('Equivalence', { selector: 'text' });
    expect(equivalenceSvgLabel).not.toHaveAttribute('fill');
    expect(equivalenceSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);
    unmount();

    const { unmount: unmountGram } = render(<GramBiochemSim initialPreset="gram-stain" />);
    await user.click(screen.getByRole('button', { name: /decolorizer/i }));
    const lpsSvgLabel = screen.getByText(/LPS Dissolved by Decolorizer/i);
    expect(lpsSvgLabel).not.toHaveAttribute('fill');
    expect(lpsSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);

    await user.click(screen.getByRole('tab', { name: /biochemical bench/i }));
    const catalaseSvgLabel = screen.getByText(/Rapid O₂ Bubbling/i, { selector: 'text' });
    expect(catalaseSvgLabel).not.toHaveAttribute('fill');
    expect(catalaseSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);

    await user.click(screen.getByRole('button', { name: /salmonella enterica/i }));
    await user.click(screen.getByRole('button', { name: /tsi slant/i }));
    const tsiSvgLabel = screen.getByText('K/A + H₂S (+)', { selector: 'text' });
    expect(tsiSvgLabel).not.toHaveAttribute('fill');
    expect(tsiSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);
    unmountGram();

    render(<BodyFluidsSim initialPreset="csf-meningitis" />);
    const tube1SvgLabel = screen.getByText('Tube 1', { selector: 'text' });
    expect(tube1SvgLabel).not.toHaveAttribute('fill');
    expect(tube1SvgLabel.getAttribute('class')).toMatch(/dark:fill-/);

    await user.click(screen.getByRole('tab', { name: /amniotic flm/i }));
    const lileyZoneSvgLabel = screen.getByText('Zone III', { selector: 'text' });
    expect(lileyZoneSvgLabel).not.toHaveAttribute('fill');
    expect(lileyZoneSvgLabel.getAttribute('class')).toMatch(/dark:fill-/);

    await user.click(screen.getByRole('tab', { name: /sputum & sweat/i }));
    const sweatScaleLabel = screen.getByText('<40 Normal', { selector: 'text' });
    expect(sweatScaleLabel).not.toHaveAttribute('fill');
    expect(sweatScaleLabel.getAttribute('class')).toMatch(/dark:fill-/);
  });
});
