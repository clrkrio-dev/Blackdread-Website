import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// fonts are bundled with the site (no Google Fonts request)
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';

// global styles first, then the app (each component imports its own CSS)
import './styles/tokens.css';
import './styles/base.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
