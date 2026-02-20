/**
 * Routing utilities for resolving base path in both standalone and host-mounted modes
 */

import { config } from '../env';

/**
 * Resolves the base path for routing
 * @param propsBasePath - Base path from mount props (takes precedence)
 * @returns Resolved base path for React Router
 */
export function resolveBasePath(propsBasePath?: string): string {
  // Props (from host mount) take highest priority
  if (propsBasePath && propsBasePath !== '/') {
    return propsBasePath;
  }

  // Then check environment variable
  if (config.basePath && config.basePath !== '/') {
    return config.basePath;
  }

  // Default to root
  return '/';
}

/**
 * Resolves the public base path for static assets
 * Follows same priority as routing base path
 */
export function resolvePublicBasePath(propsBasePath?: string): string {
  const basePath = resolveBasePath(propsBasePath);
  // Ensure it starts with / and ends without /
  if (basePath === '/') return '/';
  return basePath.startsWith('/') ? basePath : `/${basePath}`;
}
