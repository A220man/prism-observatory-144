import React from 'react';
import ReactDOM from 'react-dom';
import { ThemeProvider } from '@astryxdesign/core';
import { NeutralTheme } from '@astryxdesign/theme-neutral';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <ThemeProvider theme={NeutralTheme}>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
  document.getElementById('root')
);
