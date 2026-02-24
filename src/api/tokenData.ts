/**
 * Token data API – Helius RPC for top 5 holders.
 * Fetches: logo, name, amount, price, 24h change (Phantom-style display).
 */

import { Connection, PublicKey } from '@solana/web3.js';
import { getHeliusRpcUrl } from '@/config/env';
import { formatTokenAmount, formatTokenAmountFull } from '@/lib/formatters';
import type {
  TokenData,
  TokenInfo,
  TokenHolderItem,
  DexScreenerResponse,
  DexScreenerPair,
} from '@/types/token';

const DEXSCREENER_URL = 'https://api.dexscreener.com';

interface ParsedTokenAccountInfo {
  parsed?: { info?: { owner?: string } };
}

export async function fetchTokenData(mintAddress: string): Promise<TokenData> {
  const mint = new PublicKey(mintAddress);
  const conn = new Connection(getHeliusRpcUrl());

  const [holdersRes, supplyRes, dexData] = await Promise.all([
    conn.getTokenLargestAccounts(mint),
    conn.getTokenSupply(mint),
    fetch(`${DEXSCREENER_URL}/token-pairs/v1/solana/${mintAddress}`).then(
      (r) => r.json()
    ),
  ]);

  const supply = supplyRes?.value;
  const holders = holdersRes?.value ?? [];
  const decimals = supply?.decimals ?? 6;

  const top5 = [...holders]
    .sort((a, b) => Number(b.amount) - Number(a.amount))
    .slice(0, 5);

  if (top5.length === 0) throw new Error('No token holders found');

  const ownerAddresses = await Promise.all(
    top5.map(async (h) => {
      const addr = typeof h.address === 'string' ? h.address : String(h.address);
      const info = await conn.getParsedAccountInfo(new PublicKey(addr));
      const parsed = (info.value?.data as ParsedTokenAccountInfo)?.parsed;
      const owner = parsed?.info?.owner ?? addr;
      return String(owner);
    })
  );

  const tokenInfo = parseTokenInfo(dexData, mintAddress);
  const priceUsd = tokenInfo.priceUsd;
  const priceChange24h = tokenInfo.priceChange24h;

  const tokenItems: TokenHolderItem[] = top5.map((holder, i) => {
    const amountRaw = Number(holder.amount ?? 0);
    const amount = amountRaw / Math.pow(10, decimals);
    const usdValue = amount * priceUsd;
    return {
      rank: i + 1,
      ownerAddress: ownerAddresses[i] ?? String(holder.address),
      amount,
      amountFormatted: formatTokenAmount(amountRaw, decimals),
      amountFull: formatTokenAmountFull(amount, Math.min(decimals, 6)),
      usdValue,
      change: priceChange24h,
    };
  });

  const totalUsd = tokenItems.reduce((s, i) => s + i.usdValue, 0);
  const totalChangeUsd = totalUsd * (priceChange24h / 100);

  return {
    tokenInfo,
    tokenItems,
    totalUsd,
    totalChangeUsd,
    priceChange24h,
  };
}

const JUPITER_LOGO_URL = 'https://statics.jup.ag/tokens/solana';

function parseTokenInfo(
  dexData: DexScreenerResponse | DexScreenerPair[],
  mintAddress: string
): TokenInfo {
  // DexScreener returns array directly, not { pairs: [...] }
  const pairs = Array.isArray(dexData) ? dexData : dexData?.pairs ?? [];
  const mintLower = mintAddress.toLowerCase();

  if (!pairs.length) {
    return {
      name: 'Token',
      symbol: 'TOKEN',
      logo: `${JUPITER_LOGO_URL}/${mintAddress}.png`,
      priceUsd: 0,
      priceChange24h: 0,
    };
  }

  let pair = pairs[0];
  let ourToken =
    pair?.baseToken?.address?.toLowerCase() === mintLower
      ? pair.baseToken
      : pair?.quoteToken?.address?.toLowerCase() === mintLower
        ? pair.quoteToken
        : pair?.baseToken;

  // Prefer pair where our token is baseToken so info.imageUrl is our token's logo
  if (pairs.length > 1) {
    const basePair = pairs.find(
      (p) => p.baseToken?.address?.toLowerCase() === mintLower
    );
    if (basePair) {
      pair = basePair;
      ourToken = basePair.baseToken;
    }
  }

  let logo: string | null =
    pair?.info?.imageUrl ?? (ourToken as { logoURI?: string })?.logoURI ?? null;
  if (!logo) {
    logo = `${JUPITER_LOGO_URL}/${mintAddress}.png`;
  }

  const priceChange = pair?.priceChange?.h24 ?? pair?.priceChange?.h6 ?? 0;

  return {
    name: ourToken?.name ?? 'Unknown',
    symbol: ourToken?.symbol ?? '???',
    logo: logo || null,
    priceUsd: parseFloat(pair?.priceUsd ?? '0') || 0,
    priceChange24h: parseFloat(String(priceChange)) || 0,
  };
}
