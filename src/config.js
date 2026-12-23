export const PORT = Number(process.env.PORT || 3000);
export const SERVICE_ID = "io.github.gewenbo01-debug/sovereign-ai-hub";
export const SERVICE_NAME = "Sovereign AI Builder Hub";
export const SERVICE_VERSION = "1.1.0";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const ENS_NAME = "gewenbo.eth";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payai.network";

export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_BUNDLE_URL = "https://paypal.me/gewenbo888/59";
export const GITHUB_PROFILE_URL = "https://github.com/gewenbo01-debug";

export const LICENSE_SIGNING_SECRET =
  process.env.LICENSE_SIGNING_SECRET || "sovereign-ai-hub-v1-hmac-signing-key-gewenbo";

export const PRICING = {
  portfolioRouteUsd: 0.002,
  portfolioRouteAtomic: "2000", // 0.002 USDC (6 decimals)
  stackBriefUsd: 0.01,
  stackBriefAtomic: "10000", // 0.01 USDC (6 decimals)
  starterPackUsd: 0.5,
  starterPackAtomic: "500000", // 0.50 USDC (6 decimals)
  bundleUsd: 59,
  individualTotalUsd: 1663,
  bundleSavingsUsd: 1604,
};

export const EVM_PAYMENT_CHAINS = {
  base: {
    id: "base",
    chainId: 8453,
    name: "Base Mainnet",
    rpc: process.env.BASE_RPC_URL || "https://mainnet.base.org",
    tokens: {
      USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    },
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    decimals: 6,
    explorer: "https://basescan.org/tx/",
  },
  arbitrum: {
    id: "arbitrum",
    chainId: 42161,
    name: "Arbitrum One",
    rpc: process.env.ARBITRUM_RPC_URL || "https://arb1.arbitrum.io/rpc",
    tokens: {
      USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    },
    usdc: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    decimals: 6,
    explorer: "https://arbiscan.io/tx/",
  },
  polygon: {
    id: "polygon",
    chainId: 137,
    name: "Polygon PoS",
    rpc: process.env.POLYGON_RPC_URL || "https://polygon-bor-rpc.publicnode.com",
    tokens: {
      USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    },
    usdc: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
    decimals: 6,
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    id: "ethereum",
    chainId: 1,
    name: "Ethereum Mainnet",
    rpc: process.env.ETH_RPC_URL || "https://ethereum-rpc.publicnode.com",
    tokens: {
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    },
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    decimals: 6,
    explorer: "https://etherscan.io/tx/",
  },
  optimism: {
    id: "optimism",
    chainId: 10,
    name: "Optimism",
    rpc: process.env.OPTIMISM_RPC_URL || "https://mainnet.optimism.io",
    tokens: {
      USDC: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      USDT: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",
    },
    usdc: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
    decimals: 6,
    explorer: "https://optimistic.etherscan.io/tx/",
  },
};

export const EVM_USDC_CHAINS = EVM_PAYMENT_CHAINS;

export const GUIDE_PAGES = [
  {
    slug: "indie-ai-payment-stack",
    title: "Stop Losing 11% to Gumroad & Stripe: The Sovereign USDC + PayPal Payment Stack",
    description:
      "Exact fee math across 7 payment rails at $19-$59 price points, and how to ship instant on-chain USDC verification with zero monthly SaaS tax.",
    keywords: ["Gumroad vs Base USDC", "Stripe alternative indie hackers", "0% fee digital checkout"],
    faqs: [
      {
        q: "How much does Gumroad actually take on a $29 developer kit?",
        a: "Gumroad charges 10% flat plus payment processing (~2.9% + $0.30) or Marketplace Discover fees up to 30%, costing $3.74 to $9+ per $29 sale. Base USDC takes $0.00 platform cut.",
      },
      {
        q: "How does instant on-chain verification work without a backend database?",
        a: "Verify the ERC-20 Transfer(from,to,amount) receipt directly via public Base/Polygon/Ethereum JSON-RPC and issue a stateless HMAC-SHA256 download token.",
      },
    ],
  },
  {
    slug: "cut-llm-token-burn",
    title: "How One Uncached Claude Loop Burns $380/mo — And How Tiered Routing Cuts It 74%",
    description:
      "Real per-1M token cost breakdown across 12 frontier models with prompt caching, 50% batch discounts, and daily USD circuit breakers.",
    keywords: ["LLM API cost optimization", "prompt caching ROI", "AI agent budget circuit breaker"],
    faqs: [
      {
        q: "Which routine agent tasks should never hit Opus or Sonnet uncached?",
        a: "Classification, JSON extraction, URL triage, and formatting should route to Gemini 2.5 Flash ($0.15/1M) or DeepSeek V3 ($0.27/1M), saving 85%-95% per call.",
      },
      {
        q: "How much does prompt caching save on repeated system prompts?",
        a: "Anthropic and OpenAI prompt caching cut repeated input prefix costs by 75%-90% once your system prompt exceeds 1,024-2,048 tokens.",
      },
    ],
  },
  {
    slug: "mcp-x402-production-checklist",
    title: "12 Security & Discovery Bugs That Get Remote MCP + x402 APIs Rejected",
    description:
      "Why tool-poisoning markers, missing readOnlyHint annotations, SSRF URL inputs, and 400-before-402 validation kill agent adoption.",
    keywords: ["MCP tool poisoning checklist", "x402 402-first validation", "remote MCP security"],
    faqs: [
      {
        q: "Why do x402 directories reject endpoints that validate parameters before returning 402?",
        a: "Automated crawlers like x402scan and PayAPI probe endpoints with no query parameters. If you return HTTP 400 before HTTP 402, discovery fails.",
      },
      {
        q: "What MCP tool annotations do directories and clients check?",
        a: "Directories and safety scanners inspect readOnlyHint, destructiveHint, idempotentHint, and openWorldHint, alongside hidden instruction tags in descriptions.",
      },
    ],
  },
];
