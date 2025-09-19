/// <reference types="vite/client" />

declare global {
  interface Window {
    ttq: {
      track: (event: string, data?: any) => void;
      page: () => void;
    };
    OcuExternal: any;
  }
}
