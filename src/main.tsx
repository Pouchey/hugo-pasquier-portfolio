import '@fontsource-variable/inter';
import '@fontsource/poppins/latin-700.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '_style/global.css';
import '_style/theme.css';

import App from './App';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
