import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { openDB } from 'idb'; // Import just to ensure it's bundled if needed by services

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
