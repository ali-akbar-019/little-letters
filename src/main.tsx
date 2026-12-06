import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/nunito-sans';
import './styles/tokens.css';
import './styles/global.css';
import { App } from './app/App';
import { validateContent } from './content/validate';

if (import.meta.env.DEV) validateContent().forEach((p) => console.error(`[content] ${p}`));

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
