import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Button } from './components/Button.js';
import { TaskList, type TaskListItem } from './components/TaskList.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(cleanup);

const items: TaskListItem[] = [
  { id: 'walk', title: 'Walk the transect', status: 'done' },
  {
    id: 'count',
    title: 'Count the roost',
    status: 'next',
    action: <Button onPress={() => undefined}>Count</Button>,
  },
  { id: 'log', title: 'Close the log', status: 'todo' },
];

describe('TaskList equalRows', () => {
  it('is off by default and adds one class on request', () => {
    render(
      <>
        <TaskList items={items} label="Dusk" />
        <TaskList equalRows items={items} label="Dawn" numbered />
      </>,
    );
    expect(screen.getByRole('list', { name: 'Dusk' }).className).toBe(
      'sw-task-list',
    );
    expect(screen.getByRole('list', { name: 'Dawn' }).className).toBe(
      'sw-task-list sw-task-list-numbered sw-task-list-equal-rows',
    );
  });

  it('gives every row the height an md action gives one', () => {
    expect(generateStylesheet()).toContain(
      '.sw-task-list-equal-rows .sw-task-list-item {\n  box-sizing: content-box;\n  min-height: var(--sw-control-md-min-height);\n}',
    );
    expect(utilityClassCatalog()).toContain('sw-task-list-equal-rows');
  });
});
