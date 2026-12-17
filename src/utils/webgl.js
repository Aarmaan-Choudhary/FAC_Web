import { Component, createElement } from 'react';

let supported;

/**
 * Whether this browser has hardware-backed WebGL. Crawlers such as Googlebot
 * only have a software renderer that refuses the 3D scenes, and a failed scene
 * used to crash the whole page, so callers skip loading 3D when this is false.
 * Always true during server rendering.
 */
export function hasWebGL() {
  if (typeof document === 'undefined') return true;
  if (supported !== undefined) return supported;

  try {
    const canvas = document.createElement('canvas');
    const options = { failIfMajorPerformanceCaveat: true };
    const gl =
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2', options) || canvas.getContext('webgl', options));
    supported = !!gl;
    // free the probe context so it doesn't count against the browser's limit
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    supported = false;
  }

  return supported;
}

const Empty = () => null;

/**
 * Renders `fallback` instead of crashing the page if a 3D component throws.
 */
class WebGLBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.warn('3D component disabled:', error?.message);
  }

  render() {
    const { failed } = this.state;
    const { fallback, inner, props } = this.props;
    return createElement(failed ? fallback : inner, props);
  }
}

/**
 * Wrap a next/dynamic loader so it resolves to `fallback` when WebGL is
 * missing, and so the component falls back instead of crashing if it fails.
 */
export const webglOnly =
  (loader, fallback = Empty) =>
  () =>
    hasWebGL()
      ? loader().then(Inner => {
          const Safe = props => createElement(WebGLBoundary, { inner: Inner, fallback, props });
          Safe.displayName = `WebGLSafe(${Inner.displayName || Inner.name || 'Component'})`;
          return Safe;
        })
      : Promise.resolve(fallback);
