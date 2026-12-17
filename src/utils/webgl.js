let supported;

/**
 * Whether this browser can create a WebGL context. Crawlers such as Googlebot
 * can't, and the 3D components crash the page without it, so callers skip
 * loading them when this returns false. Always true during server rendering.
 */
export function hasWebGL() {
  if (typeof document === 'undefined') return true;
  if (supported !== undefined) return supported;

  try {
    const canvas = document.createElement('canvas');
    supported = !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    supported = false;
  }

  return supported;
}

const Empty = () => null;

/**
 * Wrap a next/dynamic loader so it resolves to `fallback` when WebGL is missing.
 */
export const webglOnly =
  (loader, fallback = Empty) =>
  () =>
    hasWebGL() ? loader() : Promise.resolve(fallback);
