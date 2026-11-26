import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ElisaHookSim } from '../ElisaHookSim';
import { GramBiochemSim } from '../GramBiochemSim';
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

describe('SimulatorRenderer', () => {
  it('renders without error for all 5 VisualSimId values', () => {
    const simCases: Array<{ simId: VisualSimId; preset?: string; expectedText: RegExp }> = [
      { simId: 'spectrophotometry', preset: 'beer-lambert', expectedText: /Beer-Lambert/i },
      { simId: 'rbc-coagulation', preset: 'rbc-morphometry', expectedText: /RBC Morphometry/i },
      { simId: 'urinalysis-sediment', preset: 'dipstick-chemistry', expectedText: /Reagent Strip Readout/i },
      { simId: 'elisa-hook', preset: 'elisa-principles', expectedText: /ELISA/i },
      { simId: 'gram-biochem', preset: 'gram-stain', expectedText: /Gram Stain/i },
    ];

    for (const testCase of simCases) {
      const { unmount } = render(
        <SimulatorRenderer simId={testCase.simId} preset={testCase.preset} />,
      );
      expect(screen.getAllByText(testCase.expectedText).length).toBeGreaterThan(0);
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

    render(<GramBiochemSim initialPreset="gram-stain" />);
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
  });
});
