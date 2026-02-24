/**
 * Token and holder types for the Phantom clone.
 */

export interface TokenInfo {
  name: string;
  symbol: string;
  logo: string | null;
  priceUsd: number;
  priceChange24h: number;
}

export interface TokenHolderItem {
  rank: number;
  ownerAddress: string;
  amount: number;
  amountFormatted: string;
  amountFull: string;
  usdValue: number;
  change: number;
}

export interface TokenData {
  tokenInfo: TokenInfo;
  tokenItems: TokenHolderItem[];
  totalUsd: number;
  totalChangeUsd: number;
  priceChange24h: number;
}

export interface DexScreenerPair {
  baseToken?: { address: string; name?: string; symbol?: string; logoURI?: string };
  quoteToken?: { address: string; name?: string; symbol?: string; logoURI?: string };
  priceUsd?: string;
  priceChange?: { h24?: number; h6?: number };
  info?: { imageUrl?: string };
}

export interface DexScreenerResponse {
  pairs?: DexScreenerPair[];
}
