import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  MessageCard,
  type MessageCardProps,
} from './components/MessageCard.js';

afterEach(() => cleanup());

function glyph() {
  return <svg aria-hidden="true" data-testid="glyph" height={24} width={24} />;
}

describe('MessageCard', () => {
  it('is an outlined alert: a muted glyph, an h2 title, muted lines and a focused neutral action', () => {
    const retry = vi.fn();
    const { container } = render(
      <MessageCard
        action={{
          label: 'Try again',
          onPress: retry,
          icon: <svg data-testid="action-glyph" />,
        }}
        icon={glyph()}
        lines={['The heron count could not load.', 'Check the connection.']}
        title="The count could not load"
      />,
    );
    const column = container.firstElementChild as HTMLElement;
    expect(column.className).toBe('sw-container-form');
    const card = column.firstElementChild as HTMLElement;
    expect(card.getAttribute('role')).toBe('alert');
    expect(card.className).toContain('sw-card-outlined');
    expect(card.className).toContain('sw-padding-6');
    const stack = card.firstElementChild as HTMLElement;
    expect(stack.className).toContain('sw-gap-3');
    expect(stack.className).toContain('sw-align-center');

    const icon = screen.getByTestId('glyph').parentElement!;
    expect(icon.tagName).toBe('SPAN');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(icon.style.color).toBe('var(--sw-color-muted)');

    const heading = screen.getByRole('heading', {
      level: 2,
      name: 'The count could not load',
    });
    expect(heading.className).toContain('sw-text-heading');
    expect(heading.className).toContain('sw-text-align-center');
    for (const line of [
      'The heron count could not load.',
      'Check the connection.',
    ]) {
      const node = screen.getByText(line);
      expect(node.tagName).toBe('P');
      expect(node.style.color).toBe('var(--sw-color-muted)');
      expect(node.className).toContain('sw-text-align-center');
    }

    const button = screen.getByRole('button', { name: 'Try again' });
    expect(document.activeElement).toBe(button);
    expect(button.className).toContain('sw-button-neutral');
    expect(button.parentElement!.className).toContain('sw-padding-top-2');
    expect(button.firstElementChild).toBe(screen.getByTestId('action-glyph'));
    fireEvent.click(button);
    expect(retry).toHaveBeenCalledOnce();

    // Reading order: glyph (hidden), title, lines, action.
    expect([...stack.children].map((child) => child.tagName)).toEqual([
      'SPAN',
      'H2',
      'P',
      'P',
      'DIV',
    ]);
  });

  it('takes an h1 title and a primary action', () => {
    render(
      <MessageCard
        action={{ label: 'Sign in', onPress: () => {}, variant: 'primary' }}
        headingAs="h1"
        title="This screen is no longer a lane"
      />,
    );
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'This screen is no longer a lane',
      }),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Sign in' }).className).toContain(
      'sw-button-primary',
    );
  });

  it('as a plain statement: no alert role, and the action does not take the focus', () => {
    const { container } = render(
      <MessageCard
        action={{ label: 'Sign in with a password', onPress: () => {} }}
        alert={false}
        lines={['Nobody has a code yet.']}
        title="No codes yet"
      />,
    );
    expect(
      container.firstElementChild!.firstElementChild!.hasAttribute('role'),
    ).toBe(false);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(document.activeElement).toBe(document.body);
  });

  it('draws only what it is given', () => {
    const { container } = render(<MessageCard title="All quiet" />);
    const stack =
      container.firstElementChild!.firstElementChild!.firstElementChild!;
    expect(stack.children).toHaveLength(1);
    expect(screen.queryByRole('button')).toBeNull();
    // An empty icon slot draws no box (and so no gap).
    cleanup();
    const { container: again } = render(
      <MessageCard icon={false} title="All quiet" />,
    );
    expect(
      again.firstElementChild!.firstElementChild!.firstElementChild!.children,
    ).toHaveLength(1);
  });

  it('fails closed on blank words or an unknown level or variant', () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const bad: [Partial<MessageCardProps>, string][] = [
      [{ title: ' ' }, 'title'],
      [{ headingAs: 'h3' as never }, 'headingAs'],
      [{ lines: ['One', ' '] }, 'lines'],
      [{ action: { label: '', onPress: () => {} } }, 'action.label'],
      [
        {
          action: {
            label: 'Go',
            onPress: () => {},
            variant: 'danger' as never,
          },
        },
        'variant',
      ],
    ];
    for (const [props, message] of bad)
      expect(() => render(<MessageCard title="Paused" {...props} />)).toThrow(
        message,
      );
    quiet.mockRestore();
  });
});
