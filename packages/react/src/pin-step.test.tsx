import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { createRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PinStep, type PinStepProps } from './components/PinStep.js';

afterEach(() => cleanup());

const labels = {
  count: '{count} of {length} digits entered',
  delete: 'Delete the last digit',
  pad: 'Number pad',
};

function HeldPinStep(
  props: Partial<PinStepProps> & {
    onDone?: (value: string) => void;
  },
) {
  const [value, setValue] = useState('');
  const { onDone, ...rest } = props;
  return (
    <PinStep
      description="Six digits."
      eyebrow="Amara K."
      heading="Enter your hide code"
      label="Hide code for Amara K."
      labelVisuallyHidden
      labels={labels}
      onChange={setValue}
      onComplete={onDone}
      value={value}
      {...rest}
    />
  );
}

function input(): HTMLInputElement {
  return screen.getByLabelText('Hide code for Amara K.');
}

describe('PinStep', () => {
  it('lays out back, the name over an h1, the padded field and the secondary action, in that order', () => {
    const back = vi.fn();
    const forgot = vi.fn();
    const { container } = render(
      <HeldPinStep
        back={{ label: 'Back', onPress: back }}
        secondaryAction={{ label: 'Forgot your code?', onPress: forgot }}
      />,
    );
    const heading = screen.getByRole('heading', {
      level: 1,
      name: 'Enter your hide code',
    });
    expect(heading.className).toContain('sw-text-heading');
    const eyebrow = screen.getByText('Amara K.');
    expect(eyebrow.tagName).toBe('SPAN');
    expect(eyebrow.className).toContain('sw-text-label');
    expect(eyebrow.nextElementSibling).toBe(heading);
    // The pad is drawn and the input has the focus.
    expect(screen.getByRole('group', { name: 'Number pad' })).toBeTruthy();
    expect(document.activeElement).toBe(input());
    expect(screen.getByText('Six digits.')).toBeTruthy();

    const buttons = [...container.querySelectorAll('button')].map(
      (button) => button.textContent,
    );
    expect(buttons[0]).toBe('Back');
    expect(buttons.at(-1)).toBe('Forgot your code?');
    const root = container.firstElementChild!;
    expect(root.className).toContain('sw-gap-4');
    expect(heading.parentElement!.className).toContain('sw-gap-1');

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(back).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('button', { name: 'Forgot your code?' }));
    expect(forgot).toHaveBeenCalledOnce();
    for (const name of ['Back', 'Forgot your code?'])
      expect(screen.getByRole('button', { name }).className).toContain(
        'sw-button-ghost',
      );
  });

  it('leaves out what it is not given', () => {
    render(<HeldPinStep eyebrow={undefined} headingAs="h2" />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Enter your hide code' }),
    ).toBeTruthy();
    expect(screen.queryByText('Amara K.')).toBeNull();
    // Only the pad's keys are buttons.
    const pad = screen.getByRole('group', { name: 'Number pad' });
    expect(screen.getAllByRole('button')).toHaveLength(
      within(pad).getAllByRole('button').length,
    );
    // Idle: no spinner, and every status (the field's count, the busy
    // line) is empty.
    expect(document.querySelector('.sw-spinner')).toBeNull();
    expect(
      screen.getAllByRole('status').every((node) => node.textContent === ''),
    ).toBe(true);
  });

  it('passes entries to the field and completes once', () => {
    const done = vi.fn();
    render(<HeldPinStep onDone={done} />);
    fireEvent.change(input(), { target: { value: '123456' } });
    expect(done).toHaveBeenCalledWith('123456');
    expect(input().value).toBe('••••••');
  });

  it('says it is busy in a status mounted before, with a spinner and the field disabled', async () => {
    const { container, rerender } = render(<HeldPinStep />);
    const regions = () =>
      container.querySelectorAll('[role="status"][aria-live="polite"]');
    const before = [...regions()];
    // The region is in the page before the words, as LiveRegion asks.
    await act(() => new Promise((done) => setTimeout(done, 150)));
    rerender(<HeldPinStep busy="Checking…" disabled />);
    const words = screen.getByText('Checking…');
    const status = words.closest('[role="status"]')!;
    expect(before).toContain(status);
    const spinner = container.querySelector('.sw-spinner')!;
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
    expect(spinner.nextElementSibling).toBe(status);
    expect(input().disabled).toBe(true);
    // Done: the words leave and the spinner with them.
    rerender(<HeldPinStep />);
    expect(screen.queryByText('Checking…')).toBeNull();
    expect(container.querySelector('.sw-spinner')).toBeNull();
    expect(status.isConnected).toBe(true);
  });

  it('shows an error in place of the hint', () => {
    render(<HeldPinStep error="That code is not right." />);
    expect(screen.getByText('That code is not right.')).toBeTruthy();
    expect(screen.queryByText('Six digits.')).toBeNull();
    expect(input().getAttribute('aria-invalid')).toBe('true');
  });

  it('forwards its ref to the input, and can leave the focus alone', () => {
    const ref = createRef<HTMLInputElement>();
    render(<HeldPinStep autoFocus={false} ref={ref} />);
    expect(ref.current).toBe(input());
    expect(document.activeElement).toBe(document.body);
    ref.current!.focus();
    expect(document.activeElement).toBe(input());
  });

  it('fails closed on blank words or an unknown heading level', () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<HeldPinStep heading=" " />)).toThrow('heading');
    expect(() => render(<HeldPinStep headingAs={'h3' as never} />)).toThrow(
      'headingAs',
    );
    expect(() => render(<HeldPinStep eyebrow="" />)).toThrow('eyebrow');
    expect(() => render(<HeldPinStep busy=" " />)).toThrow('busy');
    expect(() => render(<HeldPinStep eyebrow={3 as never} />)).toThrow(
      RangeError,
    );
    expect(() =>
      render(<HeldPinStep back={{ label: '', onPress: () => {} }} />),
    ).toThrow('back.label');
    expect(() =>
      render(
        <HeldPinStep secondaryAction={{ label: ' ', onPress: () => {} }} />,
      ),
    ).toThrow('secondaryAction.label');
    quiet.mockRestore();
  });
});
