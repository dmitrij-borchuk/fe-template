import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { Providers } from './providers';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline />
    <Providers />
  </StrictMode>
);
