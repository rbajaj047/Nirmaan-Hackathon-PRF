import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Extend the Window interface to include google
declare global {
  interface Window {
    google: typeof google;
  }
}

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}

const root = createRoot(container);
root.render(<App />);
