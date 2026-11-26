import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { loadStudyState } from './lib/storage';
import './index.css';

// Sync initial persisted theme before first paint to prevent light/dark flicker.
const initialState = loadStudyState();
document.documentElement.classList.toggle('dark', initialState.theme === 'dark');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
