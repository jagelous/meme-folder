/**
 * Environment configuration.
 * All client-side env vars must be prefixed with VITE_ in Vite.
 */

function getEnvVar(key: string): string {
  const value = import.meta.env[key];
  if (!value && import.meta.env.DEV) {
    console.warn(`Missing environment variable: ${key}`);
  }
  return value ?? '';
}

export const config = {
  heliusApiKey: getEnvVar('VITE_HELIUS_API_KEY'),
} as const;

export function getHeliusRpcUrl(): string {
  const apiKey = config.heliusApiKey;
  if (!apiKey) {
    throw new Error('VITE_HELIUS_API_KEY is not set. Add it to your .env file.');
  }
  return `https://mainnet.helius-rpc.com/?api-key=${apiKey}`;
}
