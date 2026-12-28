import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Relative URL keeps the scope inside the app's folder on GitHub Pages.
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.warn('Service Worker registration failed:', error);
    });
  });
}
