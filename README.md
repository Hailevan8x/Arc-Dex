# Arc Dex 🔵

> Bridge USDC từ Arc Network sang các blockchain khác với AI assistant tích hợp

## Tính năng

- 🌉 **Bridge USDC** từ Arc Testnet sang 20+ blockchain (Ethereum, Base, Arbitrum, Polygon, Solana...)
- 🤖 **AI Assistant** powered by Claude — hỗ trợ tiếng Việt & tiếng Anh
- ⚡ **CCTP v2** — burn-and-mint protocol của Circle, không wrapped tokens
- 🦊 **MetaMask** — kết nối ví và tự động thêm mạng Arc Testnet
- 📊 **Real-time** — hiển thị các bước bridge với transaction links

## Tech Stack

- **Next.js 14** — React framework, chạy trên Vercel
- **Tailwind CSS** — UI styling
- **Viem** — Ethereum interactions
- **@circle-fin/app-kit** — CCTP bridging SDK
- **Claude API** — AI assistant (Anthropic)

## Deploy lên Vercel

### 1. Clone và cài đặt

```bash
git clone <your-repo>
cd arc-dex
npm install
```

### 2. Cấu hình môi trường

```bash
cp .env.example .env.local
```

Điền `ANTHROPIC_API_KEY` vào `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Lấy key tại: https://console.anthropic.com

### 3. Chạy local

```bash
npm run dev
# → http://localhost:3000
```

### 4. Deploy Vercel

```bash
# Cài Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable
vercel env add ANTHROPIC_API_KEY
```

Hoặc import từ GitHub tại: https://vercel.com/new

**Quan trọng:** Thêm `ANTHROPIC_API_KEY` vào Vercel Environment Variables trong Settings.

## Lấy USDC Testnet

1. Mở [Circle Faucet](https://faucet.circle.com)
2. Chọn **Arc Testnet**
3. Nhập địa chỉ ví
4. Nhận USDC miễn phí!

## Arc Testnet

| Thông số | Giá trị |
|----------|---------|
| Chain ID | 5042002 |
| RPC | https://rpc.testnet.arc.network |
| Explorer | https://testnet.arcscan.app |
| Gas Token | USDC |

## Contracts (Arc Testnet)

| Contract | Địa chỉ |
|----------|---------|
| USDC | `0x3600000000000000000000000000000000000000` |
| TokenMessengerV2 | `0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA` |
| MessageTransmitterV2 | `0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275` |

## Tài liệu

- [Arc Docs](https://docs.arc.io)
- [CCTP Docs](https://developers.circle.com/cctp)
- [App Kit SDK](https://docs.arc.io/app-kit)

---

Built with ❤️ on Arc Network
