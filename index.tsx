import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const ensureRootElement = () => {
  const existingRoot = document.getElementById('root');
  if (existingRoot) {
    return existingRoot;
  }

  const createdRoot = document.createElement('div');
  createdRoot.id = 'root';
  document.body.appendChild(createdRoot);
  return createdRoot;
};

const rootElement = ensureRootElement();

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  console.error('Application failed to start:', error);
  rootElement.innerHTML = `
    <div style="padding: 24px; font-family: Inter, sans-serif; color: #111827;">
      <h1 style="margin-bottom: 8px; font-size: 20px;">Something went wrong while loading the app.</h1>
      <p style="margin: 0;">Please refresh the page. If the issue persists, check the browser console for details.</p>
    </div>
  `;
}
