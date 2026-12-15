export function createBrowserSessionHandler(options: {
  getApiUrl: () => string | undefined;
  localDev?: boolean;
  fetchUpstream?: typeof fetch;
}): (req: unknown, res: unknown) => Promise<void>;
