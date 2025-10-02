import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { UserProvider } from './context/UserProvider';
import './i18n.js';


const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <UserProvider>
      <Suspense fallback={<div>Loading...</div>}>
        <App />
      </Suspense>
    </UserProvider>
  </React.StrictMode>
);