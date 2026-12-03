import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Text } from './index.js';

afterEach(() => cleanup());

describe('Text figure', () => {
  it.each(['figure', 'figureLg'] as const)(
    'draws %s as a paragraph in its class',
    (variant) => {
      render(<Text variant={variant}>$43.39</Text>);
      const figure = screen.getByText('$43.39');
      expect(figure.tagName).toBe('P');
      expect(figure.className).toBe(`sw-text-${variant}`);
    },
  );
});
