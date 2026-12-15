import { createBrowserSessionHandler } from '../server/browser-session.js';

export default createBrowserSessionHandler({
  getApiUrl: () => process.env.SONA_API_URL ?? process.env.VITE_API_URL,
});
