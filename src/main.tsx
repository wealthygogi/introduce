import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';
import { LangProvider } from './contexts/LangContext';
import { FormStateProvider } from './contexts/FormStateContext';
import './styles/global.css';

const basePath = import.meta.env.BASE_URL;
const appPath = window.location.pathname.startsWith(basePath)
  ? window.location.pathname.slice(basePath.length)
  : window.location.pathname.replace(/^\/+/, '');
if (/^(?:concept\/[a-o](?:\/|$)|v1(?:\/|$))/.test(appPath)) {
  // Retired v1 shares must not be imported by FormStateProvider and overwrite the current draft.
  window.history.replaceState(null, '', basePath);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider>
        <LangProvider>
          <FormStateProvider>
            <App />
          </FormStateProvider>
        </LangProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
