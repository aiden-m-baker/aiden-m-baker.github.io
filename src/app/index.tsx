// @ts-ignore - Side-effect CSS imports are valid in JS but TypeScript needs explicit types
import '../assets/global.css'; // Application-wide styles
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
