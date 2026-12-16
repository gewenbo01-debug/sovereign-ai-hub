# Sovereign AI Builder Hub

- **Live:** [sovereign-ai.psyverse.fun](https://sovereign-ai.psyverse.fun)
- **Vercel:** [sovereign-ai-hub.vercel.app](https://sovereign-ai-hub.vercel.app)
- **GitHub:** [github.com/gewenbo01-debug/sovereign-ai-hub](https://github.com/gewenbo01-debug/sovereign-ai-hub)

Unified storefront, interactive AI stack fee & token leakage calculator, local `stdio` + remote Streamable HTTP MCP server, and instant 5-chain USDC/USDT checkout (Base, Arbitrum, Polygon, Ethereum, Optimism) for the **$59 Sovereign AI Builder All-43-Kit Bundle** ($1,017 value, save $958).

## Local `stdio` MCP & CLI (Zero External Dependencies)

Run locally via `npx`:

```bash
# Calculate payment rail + LLM token leakage in terminal
npx -y github:gewenbo01-debug/sovereign-ai-hub --roi 3000 gumroad 50 10

# Inspect all production files included in the $59 bundle
npx -y github:gewenbo01-debug/sovereign-ai-hub --manifest
```

Claude Desktop / Cursor `mcpServers` config:

```json
{
  "mcpServers": {
    "sovereign-ai-hub": {
      "command": "npx",
      "args": ["-y", "github:gewenbo01-debug/sovereign-ai-hub", "--stdio"]
    }
  }
}
```

## Live Services & Kits Included

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-sovereign-ai-hub-28886475/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-sovereign-ai-hub-28886475)

[![Sovereign AI Builder Hub MCP connector](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/sovereign-ai-hub/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/sovereign-ai-hub)

- **MCP Shield x402**: 12-control MCP tool poisoning & SSRF scanner (`https://mcp-shield.psyverse.fun`)
- **x402 LaunchKit**: 10-point x402/MCP compliance auditor (`https://x402-kit.psyverse.fun`)
- **TokenMargin Radar**: 12-model LLM pricing simulator & circuit-breaker router (`https://tokenmargin.psyverse.fun`)
- **PayRail Radar**: 7-rail margin comparator & on-chain USDC verifier (`https://payrail.psyverse.fun`)
- **AgentRead x402**: SSRF-guarded HTML-to-Markdown extractor (`https://agentread.psyverse.fun`)
- **ChainPulse x402**: Multi-chain EVM gas oracle & calldata decoder (`https://chainpulse.psyverse.fun`)

## Endpoints
- `GET /` — Storefront, interactive ROI calculator, live file manifest & instant USDC/USDT bundle verifier
- `POST /api/roi-calc` — Compute payment fee + LLM token leakage
- `GET /api/catalog` — Full JSON catalog
- `GET /api/bundle-manifest` — Exact file list, line counts, and byte sizes inside the `$59` ZIP
- `GET /api/stack-brief` — Paid x402 endpoint ($0.01 Base USDC)
- `POST /api/verify-bundle-tx` — On-chain Base/Arbitrum/Polygon/Ethereum/Optimism >= $59 USDC/USDT TX verifier
- `POST /mcp` — Streamable HTTP MCP JSON-RPC 2.0 server

## Checkout & Support
- Direct Wallet (`gewenbo.eth`): `0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C`
- PayPal ($59 Bundle): https://paypal.me/gewenbo888/59
- Multi-Rail Portal: https://psyverse.fun/payment
