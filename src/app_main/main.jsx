import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './app.css';
import './totito.css';
import './contador.css';

createRoot(document.getElementById('root')).render(
  React.createElement(React.StrictMode, null, React.createElement(App))
);
