// Type declarations for Electron IPC
declare global {
  interface Window {
    electron?: {
      platform: string;
      send: (channel: string, data?: unknown) => void;
      receive: (channel: string, func: (...args: unknown[]) => void) => void;
      removeListener: (channel: string, func: (...args: unknown[]) => void) => void;
      minimize: () => void;
      maximize: () => void;
      close: () => void;
      showOpenDialog: (options: {
        title?: string;
        defaultPath?: string;
        filters?: Array<{ name: string; extensions: string[] }>;
        properties?: string[];
      }) => Promise<{
        canceled: boolean;
        filePaths: string[];
      }>;
      showSaveDialog: (options: {
        title?: string;
        defaultPath?: string;
        filters?: Array<{ name: string; extensions: string[] }>;
      }) => Promise<{
        canceled: boolean;
        filePath?: string;
      }>;
    };
  }
}

export {};
