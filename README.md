# Phantom Wallet Clone

A Phantom-style wallet UI that displays the **top 5 holders** of any Solana meme coin. Built with React, TypeScript, Tailwind CSS, and Helius API.

## Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS** – Phantom dark theme
- **@solana/web3.js** – Connection, PublicKey
- **Helius RPC** – `getTokenLargestAccounts` for top holders
- **DexScreener** – Token metadata, price, 24h change

## Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your Helius API key to `.env`:
   ```
   VITE_HELIUS_API_KEY=your_api_key_here
   ```

3. Install and run:
   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:5173

## Usage

1. Enter a Solana SPL token contract address (e.g. BONK: `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`)
2. Click **Load**
3. View the top 5 holders with logo, amount, USD value, and 24h change

## Project Structure

```
src/
├── api/          # Helius + DexScreener data fetching
├── components/   # UI components
├── config/       # Environment config
├── lib/          # Formatters, utilities
├── types/        # TypeScript types
└── App.tsx       # Main app
```
