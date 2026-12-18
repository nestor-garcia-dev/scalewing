import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@scalewing/react/styles.css';

import { App } from './App.js';
import { AppShellFrame, appShellFrameQuery } from './frames/app-shell-frame.js';
import {
  PersonPickerFrame,
  personPickerFrameQuery,
} from './frames/person-picker-frame.js';
import {
  WorkstationFrameExample,
  workstationFrameQuery,
} from './frames/workstation-frame.js';
import {
  WorkstationGateExample,
  workstationGateQuery,
} from './frames/workstation-gate.js';
import {
  WorkstationTopExample,
  workstationTopQuery,
} from './frames/workstation-top.js';
import { PageFrameExample, pageFrameQuery } from './frames/page-frame.js';
import { StepPageExample, stepPageQuery } from './frames/step-page.js';
import './gallery.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Missing #root');
}

// The AppShell section shows its frame in iframes of three widths, the
// PersonPicker section a window its tiles fit, and the WorkstationFrame
// PageFrame and StepPage sections their windows: each query renders that
// frame alone, at the iframe's size.
const query = window.location.search.slice(1).split('&');

function Page() {
  if (query.includes(appShellFrameQuery)) return <AppShellFrame />;
  if (query.includes(personPickerFrameQuery)) return <PersonPickerFrame />;
  if (query.includes(workstationFrameQuery)) return <WorkstationFrameExample />;
  if (query.includes(workstationGateQuery)) return <WorkstationGateExample />;
  if (query.includes(workstationTopQuery)) return <WorkstationTopExample />;
  if (query.includes(pageFrameQuery)) return <PageFrameExample />;
  if (query.includes(stepPageQuery)) return <StepPageExample />;
  return <App />;
}

createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
