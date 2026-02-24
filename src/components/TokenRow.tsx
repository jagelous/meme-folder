/**
 * Phantom-style token row.
 * Matches Phantom wallet layout: logo, name, amount, USD value, portfolio change.
 */

import { useState } from "react";
import { formatUsd, formatPercent, shortenAddress } from "@/lib/formatters";

interface TokenRowProps {
  symbol: string;
  logo: string | null;
  ownerAddress: string;
  amountFull: string;
  usdValue: number;
  change: number;
}

export function TokenRow({
  symbol,
  logo,
  ownerAddress,
  amountFull,
  usdValue,
  change,
}: TokenRowProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const isNegative = change < 0;
  const showPlaceholder = !logo || imgError;

  const copyAddress = () => {
    navigator.clipboard.writeText(ownerAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mb-2 flex items-center gap-3.5 rounded-xl border border-white/5 bg-phantom-card p-4">
      {/* Token icon - Phantom style with verification badge */}
      <div className="relative flex-shrink-0">
        {!showPlaceholder ? (
          <img
            src={logo!}
            alt={symbol}
            className="h-11 w-11 rounded-full object-cover bg-phantom-tertiary"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-purple-400 text-base font-bold text-white">
            {symbol.charAt(0)}
          </div>
        )}
        <svg
          className="absolute -bottom-0.5 -right-0.5 h-4 w-4 text-phantom-purple"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      </div>

      {/* Token name, amount, address - Phantom layout */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 font-semibold">
          {symbol}
          <svg
            className="h-4 w-4 shrink-0 text-phantom-purple"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
        </div>
        <div className="mt-0.5 text-sm text-gray-400">
          {amountFull} {symbol}
        </div>
        <button
          onClick={copyAddress}
          className="mt-1 flex items-center gap-1 text-xs font-mono text-gray-500 transition-colors hover:text-phantom-purple-light"
          title="Click to copy"
        >
          {shortenAddress(ownerAddress, 6)}
          {copied && <span className="text-phantom-green"> ✓</span>}
        </button>
      </div>

      {/* USD value and change - Phantom style */}
      <div className="flex-shrink-0 text-right">
        <div className="font-semibold">{formatUsd(usdValue)}</div>
        <div
          className={`text-sm ${
            isNegative ? "text-phantom-red" : "text-phantom-green"
          }`}
        >
          {(change >= 0 ? "+" : "") + formatPercent(change)}
        </div>
      </div>
    </div>
  );
}
