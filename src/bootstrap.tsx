/**
 * Bootstrap module for Module Federation mount/unmount API
 * Allows host to dynamically load and mount the MFE at runtime
 */

import React, { ReactNode } from 'react';
import { createRoot, Root } from 'react-dom/client';
import App from './App';
import { resolveBasePath } from './utils/routing';
import { logger } from './env';

/**
 * Configuration passed from host when mounting the MFE
 */
export interface MountProps {
  /**
   * Base path for routing (e.g., "/mfe/profile")
   * Router will prefix all routes with this path
   * @default "/"
   */
  basePath?: string;

  /**
   * Callback fired when MFE navigates to a new internal route
   * Host can use this to sync URL without page reload
   * @optional
   */
  onNavigate?: (pathname: string) => void;

  /**
   * Locale override (e.g., "en-US", "hi-IN")
   * If not provided, MFE uses browser locale
   * @default browser locale
   */
  locale?: string;

  /**
   * Additional application context (e.g., theme, user ID)
   * Passed to the App via context provider
   * @optional
   */
  context?: Record<string, unknown>;
}

/**
 * MFE API exposed to host
 */
export interface MFEApi {
  /**
   * Mount the MFE into a container element
   * @param container - Target DOM element to render into
   * @param props - Optional configuration for the MFE
   * @throws Error if container is invalid
   */
  mount(container: HTMLElement, props?: MountProps): void;

  /**
   * Unmount the MFE from a container element
   * Cleans up React state, event listeners, and DOM
   * @param container - Target DOM element where MFE was mounted
   */
  unmount(container: HTMLElement): void;

  /**
   * Get current MFE version (utility)
   */
  version?: string;
}

// Keep track of React roots by container
const rootMap = new WeakMap<HTMLElement, Root>();

/**
 * Mount implementation
 */
function mount(container: HTMLElement, props?: MountProps): void {
  if (!container) {
    throw new Error('Mount container is required and must be a valid DOM element');
  }

  if (!(container instanceof HTMLElement)) {
    throw new TypeError('Container must be an HTMLElement');
  }

  logger.info('Mounting Profile MFE', { basePath: props?.basePath, locale: props?.locale });

  // Resolve base path (props take precedence)
  const basePath = resolveBasePath(props?.basePath);

  // Create App wrapper with context
  const AppWithContext = () => (
    <MFEProvider basePath={basePath} onNavigate={props?.onNavigate} locale={props?.locale}>
      <App />
    </MFEProvider>
  );

  try {
    // Create React root
    const root = createRoot(container);
    rootMap.set(container, root);

    // Render app
    root.render(React.createElement(AppWithContext));

    logger.info('Profile MFE mounted successfully');
  } catch (error) {
    logger.error('Failed to mount Profile MFE', error);
    throw error;
  }
}

/**
 * Unmount implementation
 */
function unmount(container: HTMLElement): void {
  if (!container) {
    logger.warn('Unmount container not provided');
    return;
  }

  const root = rootMap.get(container);

  if (root) {
    try {
      root.unmount();
      rootMap.delete(container);
      container.innerHTML = '';
      logger.info('Profile MFE unmounted successfully');
    } catch (error) {
      logger.error('Failed to unmount Profile MFE', error);
    }
  } else {
    logger.warn('MFE not mounted in this container or already unmounted');
  }
}

/**
 * Context provider for MFE configuration
 */
const MFEContext = React.createContext<{
  basePath: string;
  onNavigate?: (pathname: string) => void;
  locale?: string;
}>({
  basePath: '/',
});

export const useMFEContext = () => React.useContext(MFEContext);

interface MFEProviderProps {
  children: ReactNode;
  basePath: string;
  onNavigate?: (pathname: string) => void;
  locale?: string;
}

function MFEProvider({ children, basePath, onNavigate, locale }: MFEProviderProps) {
  return (
    <MFEContext.Provider value={{ basePath, onNavigate, locale }}>
      {children}
    </MFEContext.Provider>
  );
}

/**
 * Export the MFE API for host consumption
 */
export const mfeApi: MFEApi = {
  mount,
  unmount,
  version: '0.1.0',
};

// Default export for standalone mode
export default mfeApi;
