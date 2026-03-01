/**
 * Phantom wallet clone – main landing page.
 * Displays top 5 meme coin holders with logo, name, amount, portfolio value.
 */

import { useState, useCallback } from 'react';
import { fetchTokenData } from '@/api/tokenData';
import { formatUsd, formatPercent } from '@/lib/formatters';
import type { TokenData } from '@/types/token';
import { TokenRow } from './components/TokenRow';
import {
  SearchIcon,
  SendIcon,
  SwapIcon,
  ReceiveIcon,
  BuyIcon,
  ChevronIcon,
  HomeIcon,
  ClockIcon,
  PerpsIcon,
  NoCollectiblesIcon,
} from './components/Icons';

const SOLANA_ADDRESS_MIN = 32;
const SOLANA_ADDRESS_MAX = 44;

type TabId = 'tokens' | 'collectibles';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('tokens');
  const [modalOpen, setModalOpen] = useState(false);
  const [contractInput, setContractInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TokenData | null>(null);

  const handleFetch = useCallback(async () => {
    const address = contractInput.trim();
    if (!address) {
      setError('Please enter a contract address');
      return;
    }
    if (address.length < SOLANA_ADDRESS_MIN || address.length > SOLANA_ADDRESS_MAX) {
      setError('Invalid Solana address');
      return;
    }

    setError('');
    setModalOpen(false);
    setLoading(true);
    setData(null);

    try {
      const result = await fetchTokenData(address);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [contractInput]);

  const totalUsd = data?.totalUsd ?? 0;
  const totalChangeUsd = data?.totalChangeUsd ?? 0;
  const priceChange24h = data?.priceChange24h ?? 0;
  const isNegative = priceChange24h < 0;

  return (
    <div className="min-h-screen bg-phantom-bg text-white font-sans">
      <div className="mx-auto min-h-screen max-w-[420px] pb-20 relative">
        <button
          onClick={() => { setModalOpen(true); setError(''); }}
          className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl bg-phantom-tertiary text-phantom-purple-light transition-colors hover:bg-[#2a2a32]"
          title="Enter token contract"
        >
          <SearchIcon className="w-5 h-5" />
        </button>

        {modalOpen && (
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-5"
            onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
          >
            <div className="w-full max-w-[380px] rounded-2xl border border-white/5 bg-phantom-card p-6">
              <h3 className="mb-2 text-lg font-semibold">Enter Meme Coin Contract</h3>
              <p className="mb-4 text-sm text-gray-400">
                Solana SPL token – fetches top 5 holders
              </p>
              <input
                type="text"
                value={contractInput}
                onChange={(e) => setContractInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
                placeholder="e.g. DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"
                className="mb-2 w-full rounded-xl border border-white/10 bg-phantom-tertiary px-4 py-3.5 text-white placeholder-gray-500 focus:border-phantom-purple focus:outline-none"
              />
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setModalOpen(false)}
                  className="flex-1 rounded-xl bg-phantom-tertiary py-3 font-semibold hover:opacity-90"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFetch}
                  className="flex-1 rounded-xl bg-phantom-purple py-3 font-semibold hover:opacity-90"
                >
                  Load Wallet
                </button>
              </div>
              {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
            </div>
          </div>
        )}

        <main className="px-5 pt-6 pb-5">
          {/* Balance – Phantom style */}
          <section className="mb-6 text-center">
            <h1 className="mb-2 text-4xl font-bold tracking-tight">
              {formatUsd(totalUsd)}
            </h1>
            {data && (
              <div className="flex items-center justify-center gap-2">
                <span
                  className={`text-sm ${
                    isNegative ? 'text-phantom-red' : 'text-phantom-green'
                  }`}
                >
                  {(totalChangeUsd >= 0 ? '+' : '') + formatUsd(Math.abs(totalChangeUsd))}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs ${
                    isNegative
                      ? 'bg-red-500/15 text-phantom-red'
                      : 'bg-phantom-green-bg text-phantom-green'
                  }`}
                >
                  {formatPercent(priceChange24h)}
                </span>
              </div>
            )}
          </section>

          {/* Action buttons – Phantom style */}
          <section className="mb-7 grid grid-cols-4 gap-3">
            {[
              { icon: SendIcon, label: 'Send' },
              { icon: SwapIcon, label: 'Swap' },
              { icon: ReceiveIcon, label: 'Receive' },
              { icon: BuyIcon, label: 'Buy' },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex flex-col items-center justify-center gap-2 rounded-xl bg-phantom-card px-2 py-4 transition-colors hover:bg-phantom-tertiary"
              >
                <Icon className="w-6 h-6 text-phantom-purple-light" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </section>

          {/* Perps – Phantom style */}
          <section className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-base font-semibold">Perps</span>
              <ChevronIcon className="w-4 h-4 text-gray-500" />
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-phantom-card p-4">
              <div className="relative h-12 w-12 flex-shrink-0">
                <PerpsIcon />
                <span className="absolute -top-0.5 -right-0.5 text-xs text-amber-400">✦</span>
              </div>
              <div>
                <h4 className="font-semibold">More Power with Perps</h4>
                <p className="text-sm text-gray-400">Trade with up to 40x leverage</p>
              </div>
            </div>
          </section>

          {/* Tokens / Collectibles tabs – Phantom style */}
          <section>
            <div className="mb-4 flex items-center gap-6">
              <button
                onClick={() => setActiveTab('tokens')}
                className={`text-base font-semibold transition-colors ${
                  activeTab === 'tokens' ? 'text-white' : 'text-gray-500 hover:text-gray-400'
                }`}
              >
                Tokens
              </button>
              <button
                onClick={() => setActiveTab('collectibles')}
                className={`text-base font-semibold transition-colors ${
                  activeTab === 'collectibles' ? 'text-white' : 'text-gray-500 hover:text-gray-400'
                }`}
              >
                Collectibles
              </button>
              <span className="ml-auto cursor-pointer text-lg text-gray-500">⋯</span>
            </div>

            {activeTab === 'tokens' && (
            <>
            <div className="mb-4 rounded-xl border border-white/5 bg-phantom-card p-4">
              <label className="mb-2 block text-sm text-gray-400">
                Meme coin contract address
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={contractInput}
                  onChange={(e) => setContractInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
                  placeholder="e.g. DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"
                  className="flex-1 rounded-xl border border-white/10 bg-phantom-tertiary px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-phantom-purple focus:outline-none"
                />
                <button
                  onClick={handleFetch}
                  disabled={loading}
                  className="whitespace-nowrap rounded-xl bg-phantom-purple px-5 py-3 font-semibold hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Load'}
                </button>
              </div>
            </div>

            {loading && (
              <div className="flex justify-center py-12">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-phantom-tertiary border-t-phantom-purple" />
              </div>
            )}

            {!loading && !data && !error && (
              <div className="py-10 text-center text-sm text-gray-400">
                <p>Enter a contract address and click Load</p>
              </div>
            )}

            {error && !loading && (
              <div className="py-10 text-center text-sm text-phantom-red">
                <p className="mb-2">Failed to load: {error}</p>
                <p className="text-xs text-gray-500">Check the address and try again</p>
              </div>
            )}

            {!loading &&
              data &&
              data.tokenItems.map((item) => (
                <TokenRow
                  key={item.ownerAddress}
                  symbol={data.tokenInfo.symbol}
                  logo={data.tokenInfo.logo}
                  ownerAddress={item.ownerAddress}
                  amountFull={item.amountFull}
                  usdValue={item.usdValue}
                  change={item.change}
                />
              ))}
            </>
            )}

            {activeTab === 'collectibles' && (
              <div className="flex flex-col items-center justify-center py-16">
                <NoCollectiblesIcon className="mb-6 w-[91px] h-[91px]" />
                <p className="mb-2 text-lg font-semibold">No collectibles found</p>
                <p className="text-sm text-gray-400">
                  Buy or transfer a collectible to start building your collection
                </p>
              </div>
            )}
          </section>
        </main>

        {/* Bottom nav – Phantom style */}
        <nav className="fixed bottom-0 left-1/2 w-full max-w-[420px] -translate-x-1/2 flex justify-around items-center border-t border-white/5 bg-phantom-bg py-3 px-5 pb-6">
          <button className="flex h-12 w-12 items-center justify-center rounded-xl bg-phantom-purple/15 text-phantom-purple">
            <HomeIcon className="h-6 w-6" />
          </button>
          <button className="flex h-12 w-12 items-center justify-center rounded-xl text-gray-500 hover:text-gray-400">
            <SwapIcon className="h-6 w-6" />
          </button>
          <button className="flex h-12 w-12 items-center justify-center rounded-xl text-gray-500 hover:text-gray-400">
            <ClockIcon className="h-6 w-6" />
          </button>
          <button className="flex h-12 w-12 items-center justify-center rounded-xl text-gray-500 hover:text-gray-400">
            <SearchIcon className="h-6 w-6" />
          </button>
        </nav>
      </div>
    </div>
  );
}
