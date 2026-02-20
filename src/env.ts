/**
 * Environment and feature flag configuration
 * Supports both standalone and Module Federation modes
 */

export interface EnvConfig {
  mode: 'standalone' | 'remote';
  profileServiceUrl: string;
  basePath: string;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  mfeMode: 'standalone' | 'remote';
}

const getEnv = (): EnvConfig => {
  const mode = (import.meta.env.MODE as 'development' | 'production') || 'development';
  const isDev = mode === 'development';

  return {
    // Runtime mode: standalone (app is self-hosted) vs remote (loaded via Module Federation)
    mode: (import.meta.env.VITE_MFE_MODE as 'standalone' | 'remote') || 'standalone',

    // Profile service endpoint (defaults to mock)
    profileServiceUrl: import.meta.env.VITE_PROFILE_API_URL || 'mock',

    // Base path for routing (e.g., "/mfe/profile" when mounted in a host)
    basePath: import.meta.env.VITE_BASE_PATH || '/',

    // Logging level for development
    logLevel: (import.meta.env.VITE_LOG_LEVEL as 'debug' | 'info' | 'warn' | 'error') || (isDev ? 'info' : 'warn'),

    // Explicit MFE mode (can override general mode)
    mfeMode: (import.meta.env.VITE_MFE_MODE as 'standalone' | 'remote') || 'standalone',
  };
};

export const config = getEnv();

// Logger utility
export const logger = {
  debug: (...args: unknown[]) => {
    if (['debug'].includes(config.logLevel)) console.log('[DEBUG]', ...args);
  },
  info: (...args: unknown[]) => {
    if (['debug', 'info'].includes(config.logLevel)) console.log('[INFO]', ...args);
  },
  warn: (...args: unknown[]) => {
    if (['debug', 'info', 'warn'].includes(config.logLevel)) console.warn('[WARN]', ...args);
  },
  error: (...args: unknown[]) => {
    console.error('[ERROR]', ...args);
  },
};
