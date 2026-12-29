import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './index.css';
import { store } from '@/store';
import { App } from '@/app/App';
import { theme } from '@/app/theme';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

// Derive runtime base path so a router added later can use it as `basename`.
// Safe at the domain root: evaluates to '/' when served from /.
export const basename = new URL(document.baseURI).pathname.replace(/\/[^/]*$/, '') || '/';

createRoot(root).render(
  <StrictMode>
    <Provider store={store}>
      <MantineProvider theme={theme}>
        <Notifications />
        <App />
      </MantineProvider>
    </Provider>
  </StrictMode>,
);
