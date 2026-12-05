/// <reference types="vite/client" />

interface Window {
  /** Global Lenis instance created in App.tsx — used for smooth programmatic scrolling. */
  __lenis?: import('@studio-freight/lenis').default;
}
