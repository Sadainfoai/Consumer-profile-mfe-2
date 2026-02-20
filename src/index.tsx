/**
 * Vite entry point for standalone mode
 * In Module Federation mode, the host will call mfeApi.mount() instead
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { mfeApi } from './bootstrap';
import { config, logger } from './env';

// Check if we're in standalone mode
const isStandalone = config.mode === 'standalone' && !globalThis.__PROFILE_MFE_MOUNTED__;

logger.info('Profile MFE initializing', {
  mode: config.mode,
  standalone: isStandalone,
  basePath: config.basePath,
});

if (isStandalone) {
  // Standalone mode: mount to #app element
  const rootElement = document.getElementById('app');

  if (!rootElement) {
    throw new Error('Root element #app not found in HTML');
  }

  // Mount MFE to root
  mfeApi.mount(rootElement, {
    basePath: config.basePath,
    locale: navigator.language,
  });

  // Mark as mounted to prevent double-mounting
  globalThis.__PROFILE_MFE_MOUNTED__ = true;

  logger.info('Profile MFE mounted in standalone mode');
} else {
  logger.info('Profile MFE in host mode - waiting for mount() call');
}

export default mfeApi;
