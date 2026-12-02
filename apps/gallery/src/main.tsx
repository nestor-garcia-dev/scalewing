import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@scalewing/react/styles.css';

import { App } from './App.js';
import { AppShellFrame, appShellFrameQuery } from './frames/app-shell-frame.js';
import {
  PersonPickerFrame,
  personPickerFrameQuery,
} from './frames/person-picker-frame.js';
import './gallery.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Missing #root');
}

// The AppShell section shows its frame in iframes of three widths, and the
// PersonPicker section a window its tiles fit: each query renders that
// frame alone, at the iframe's size.
const query = window.location.search.slice(1).split('&');

function Page() {
  if (query.includes(appShellFrameQuery)) return <AppShellFrame />;
  if (query.includes(personPickerFrameQuery)) return <PersonPickerFrame />;
  return <App />;
}

createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
