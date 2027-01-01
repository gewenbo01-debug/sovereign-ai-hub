export const PORT = Number(process.env.PORT || 3000);
export const SERVICE_ID = "io.github.gewenbo01-debug/sovereign-ai-hub";
export const SERVICE_NAME = "Sovereign AI Builder Hub";
export const SERVICE_VERSION = "1.2.0";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const ENS_NAME = "gewenbo.eth";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payai.network";

export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_STARTER_URL = "https://paypal.me/gewenbo888/9";
export const PAYPAL_BUNDLE_URL = "https://paypal.me/gewenbo888/59";
export const GITHUB_PROFILE_URL = "https://github.com/gewenbo01-debug";

export const LICENSE_SIGNING_SECRET =
  process.env.LICENSE_SIGNING_SECRET || "sovereign-ai-hub-v1-hmac-signing-key-gewenbo";

export const PRICING = {
  portfolioRouteUsd: 0.002,
  portfolioRouteAtomic: "2000", // 0.002 USDC (6 decimals)
  stackBriefUsd: 0.01,
  stackBriefAtomic: "10000", // 0.01 USDC (6 decimals)
  fullDossierUsd: 0.05,
  fullDossierAtomic: "50000", // 0.05 USDC (6 decimals)
  starterPackUsd: 0.5,
  starterPackAtomic: "500000", // 0.50 USDC (6 decimals)
  starterBundleUsd: 9,
  starterBundleIndividualUsd: 95,
  starterBundleSavingsUsd: 86,
  bundleUsd: 59,
  individualTotalUsd: 2651,
  bundleSavingsUsd: 2592,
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
    pitfalls: [
      "Gumroad 10% platform fee + Discover 30% cut + processing (~2.9% + $0.30) erodes $4-$9 on every $29 sale.",
      "Stripe cross-border (+1.5%), FX conversion (+1.0%), and Stripe Tax (+0.5%) push international SaaS fees to 5.4%-5.9% + $0.30.",
      "Manual PayPal or crypto order fulfillment creates 12-hour delivery delays unless paired with stateless RPC receipt verification.",
    ],
    comparisonRows: [
      ["Base / Polygon USDC", "0% + ~$0.01 gas", "Instant on-chain RPC + HMAC", "Technical & Web3 buyers, global 0% checkout"],
      ["PayPal Direct / PayPal.me", "3.49%-4.4% + $0.30", "Standard webhook / manual", "Non-crypto international card & PayPal buyers"],
      ["Paddle / Lemon Squeezy (MoR)", "5.0% + $0.50", "Hosted MoR + EU/UK VAT", "Choose Paddle or Stripe if you need global MoR VAT handling"],
      ["Gumroad", "10% + processing", "Hosted storefront", "Choose Gumroad only if you rely on internal marketplace discovery"],
    ],
    tradeoffNote:
      "Choose Paddle or Stripe if you require full Merchant-of-Record VAT remittance, subscription dunning, and enterprise invoicing out of the box.",
    calcLabel: "Monthly Digital Product GMV ($)",
    calcDefault: 3000,
    calcRatePct: 10.5,
    faqs: [
      {
        q: "How much does Gumroad actually take on a $29 developer kit?",
        a: "Gumroad charges 10% flat plus payment processing (~2.9% + $0.30) or Marketplace Discover fees up to 30%, costing $3.74 to $9+ per $29 sale. Base USDC takes $0.00 platform cut.",
      },
      {
        q: "How does instant on-chain verification work without a backend database?",
        a: "Verify the ERC-20 Transfer(from,to,amount) receipt directly via public Base/Polygon/Ethereum JSON-RPC and issue a stateless HMAC-SHA256 download token.",
      },
      {
        q: "Which EVM chains and stablecoins can buyers pay with?",
        a: "Sovereign PayRail modules verify USDC and USDT across Base, Arbitrum, Polygon, Ethereum Mainnet, and Optimism with zero third-party facilitator fees.",
      },
      {
        q: "Should indie developers still keep PayPal or Stripe alongside USDC?",
        a: "Yes — pairing 0%-fee USDC/USDT for crypto-native developers with direct PayPal or Stripe maximizes checkout conversion across both buyer segments.",
      },
      {
        q: "Where can I test the exact fee leakage for my ticket size?",
        a: "Use the interactive calculator above or run our live PayRail Radar tool (/tools/payrail-radar) and unlock the $9 Top-5 Starter Pack or $59 All-107-Kit Bundle.",
      },
    ],
  },
  {
    slug: "cut-llm-token-burn",
    title: "How One Uncached Claude Loop Burns $380/mo — And How Tiered Routing Cuts It 74%",
    description:
      "Real per-1M token cost breakdown across 12 frontier models with prompt caching, 50% batch discounts, and daily USD circuit breakers.",
    keywords: ["LLM API cost optimization", "prompt caching ROI", "AI agent budget circuit breaker"],
    pitfalls: [
      "Injecting Date.now() timestamps or random UUIDs into system prompts invalidates Anthropic (90% off) and OpenAI (50%-75% off) prefix caches on every request.",
      "Unsorted JSON tool[] arrays change prompt hashes between deploys, breaking cache hits across multi-turn agent loops.",
      "Routing routine JSON extraction, classification, and triage to Sonnet/Opus costs 15x-20x more than Gemini 2.5 Flash ($0.15/1M) or DeepSeek V3 ($0.27/1M).",
    ],
    comparisonRows: [
      ["Tiered Flash/DeepSeek + Cache", "$0.15-$0.30 / 1M input", "90% cached prefix discount", "High-volume extraction, routing, and agent loops"],
      ["Claude Sonnet 4 (Uncached)", "$3.00 / $15.00 per 1M", "0% without cache_control", "Choose uncached Sonnet/Opus only for one-off complex reasoning"],
      ["Batch Async API (50% Off)", "50% list rate", "24h async SLA", "Choose Batch API if nightly evals tolerate async latency"],
    ],
    tradeoffNote:
      "Choose uncached frontier models like Claude Opus or GPT-4o only when single-shot architectural reasoning outweighs latency and per-million token cost.",
    calcLabel: "Monthly Uncached Input Tokens (Millions)",
    calcDefault: 50,
    calcRatePct: 2.22,
    faqs: [
      {
        q: "Which routine agent tasks should never hit Opus or Sonnet uncached?",
        a: "Classification, JSON extraction, URL triage, and formatting should route to Gemini 2.5 Flash ($0.15/1M) or DeepSeek V3 ($0.27/1M), saving 85%-95% per call.",
      },
      {
        q: "How much does prompt caching save on repeated system prompts?",
        a: "Anthropic and OpenAI prompt caching cut repeated input prefix costs by 75%-90% once your system prompt exceeds 1,024-2,048 tokens.",
      },
      {
        q: "Why do prompt caches silently miss in production agent frameworks?",
        a: "Volatile userContext timestamps, dynamic request IDs at the top of the system prompt, and unsorted tool schemas break prefix byte equality.",
      },
      {
        q: "How do I stop runaway agent loops from draining API balances overnight?",
        a: "Hash canonical tool-call arguments with SHA-256, trip a circuit breaker after 2 identical calls or maxCostUsd, and enforce a daily USD budget cap.",
      },
      {
        q: "Where can I audit my prompt prefix and get drop-in Node/Python router code?",
        a: "Test live with CacheMint (/tools/cachemint-x402) and TokenMargin (/tools/tokenmargin-radar), or unlock both kits in the $9 Top-5 Starter Pack.",
      },
    ],
  },
  {
    slug: "mcp-x402-production-checklist",
    title: "12 Security & Discovery Bugs That Get Remote MCP + x402 APIs Rejected",
    description:
      "Why tool-poisoning markers, missing readOnlyHint annotations, SSRF URL inputs, and 400-before-402 validation kill agent adoption.",
    keywords: ["MCP tool poisoning checklist", "x402 402-first validation", "remote MCP security"],
    pitfalls: [
      "Returning HTTP 400 before HTTP 402 on parameterless probes causes x402scan, AgentCash, and PayAPI Market crawlers to reject endpoints.",
      "Missing readOnlyHint, destructiveHint, idempotentHint, and openWorldHint annotations trigger safety warnings in Claude Desktop and Cursor.",
      "Fetching user-supplied URLs without private-CIDR/IPv6 loopback blocking exposes serverless environments to SSRF metadata leaks.",
    ],
    comparisonRows: [
      ["402-First + Annotated MCP 2026", "100% directory pass", "Zero-config Streamable HTTP", "Public monetized agent APIs & MCP registries"],
      ["Unannotated Legacy 2024 MCP", "Fails mcpscore & security", "Manual client allowlisting", "Choose minimal stdio MCP only for private local-only scripts"],
      ["API-Key SaaS REST Gateway", "High onboarding friction", "Requires OAuth/card signup", "Choose API-key SaaS if enterprise RBAC & invoicing are mandatory"],
    ],
    tradeoffNote:
      "Choose traditional OAuth API keys if you serve enterprise B2B accounts requiring per-seat RBAC, whereas x402 + public MCP removes signup friction for autonomous agents.",
    calcLabel: "Monthly Agent API Calls (Thousands)",
    calcDefault: 200,
    calcRatePct: 0.45,
    faqs: [
      {
        q: "Why do x402 directories reject endpoints that validate parameters before returning 402?",
        a: "Automated crawlers like x402scan and PayAPI probe endpoints with no query parameters. If you return HTTP 400 before HTTP 402, discovery fails.",
      },
      {
        q: "What MCP tool annotations do directories and clients check?",
        a: "Directories and safety scanners inspect readOnlyHint, destructiveHint, idempotentHint, and openWorldHint, alongside hidden instruction tags in descriptions.",
      },
      {
        q: "How does mcpscore evaluate Streamable HTTP MCP servers in 2026?",
        a: "mcpscore checks negotiated protocolVersion, serverInfo.title, instructions, JSON-RPC -32700 parse errors, property descriptions, and hidden Unicode/prompt injection.",
      },
      {
        q: "How do I protect an MCP server that fetches external URLs from SSRF?",
        a: "Resolve DNS records prior to fetch, reject private IPv4/IPv6/CGNAT/metadata IPs (169.254.169.254), disable redirects to private hosts, and cap response bytes.",
      },
      {
        q: "Can I verify my own MCP endpoint before submitting to Official MCP Registry or Glama?",
        a: "Yes — run our live MCP Shield (/tools/mcp-shield-x402) and x402 LaunchKit (/tools/x402-launch-kit) sandboxes free in 5 seconds.",
      },
    ],
  },
  {
    slug: "sentry-alternative-2kb-error-collector",
    title: "Stop Paying $80/mo for Sentry: Ship a 2KB Zero-Dep JS Error Collector + Source-Map Stack Parser",
    description:
      "Replace bloated SaaS error trackers with a self-hosted 2KB fetch beacon, PII redactor, and error-spike deduplicator in 10 minutes.",
    keywords: ["Sentry alternative JavaScript", "lightweight JS error tracking", "zero dependency error collector"],
    pitfalls: [
      "Full Sentry/Datadog browser SDKs add 30-90KB gzipped bundle weight and slow First Input Delay on landing pages.",
      "Traffic spikes or third-party extension errors burn through 50k monthly event quotas and trigger $26-$80+/mo overage bills.",
      "Unredacted stack payloads leak Authorization headers, emails, and query tokens into third-party SaaS log retention buckets.",
    ],
    comparisonRows: [
      ["ErrorPulse 2KB Self-Hosted Collector", "2 KB gzipped · $0/mo", "PII redaction + stack fingerprint", "Indie SaaS, Next.js/Vercel apps, privacy-first teams"],
      ["Sentry Team / Business", "35-80 KB · $26-$80+/mo", "Hosted replays & issue triage", "Choose Sentry if enterprise orgs need session replay & Jira sync"],
      ["Bugsnag / Rollbar", "25-50 KB · $29-$99+/mo", "Hosted dashboards & alerts", "Choose Rollbar if large mobile teams need managed release stages"],
    ],
    tradeoffNote:
      "Choose Sentry or Datadog if your enterprise team needs full DOM session replays, distributed OpenTelemetry APM traces, and native Jira workflows.",
    calcLabel: "Current Monthly Error SaaS Spend ($)",
    calcDefault: 80,
    calcRatePct: 95,
    faqs: [
      {
        q: "How much bundle weight and monthly SaaS cost does a 2KB error collector save?",
        a: "Traditional SDKs add 30-90KB gzipped and charge $26-$80+/mo at moderate event spikes. A stateless 2KB navigator.sendBeacon + stack-frame fingerprinter runs on any serverless route for $0/mo.",
      },
      {
        q: "How do I test error deduplication and source-map parsing before deploying?",
        a: "Use our free live ErrorPulse sandbox (/tools/errorpulse-x402) or unlock the $9 Top-5 Starter Pack / $59 All-107-Kit Bundle for the standalone Node/TS source module.",
      },
      {
        q: "Does a lightweight sendBeacon collector strip PII like emails and Bearer tokens?",
        a: "Yes — deterministic regex redaction scrubs JWTs, API keys, emails, and query-string secrets in-browser before the beacon ever leaves the client.",
      },
      {
        q: "Can I group identical minified errors without paying per-seat SaaS fees?",
        a: "Fingerprinting normalized error name + top 3 stack frames hashes duplicates into a single alert webhook to Slack, Discord, or Telegram.",
      },
      {
        q: "When should a team stick with Sentry instead of self-hosting?",
        a: "Stick with Sentry if you have 20+ engineers relying on session video replay, release health regressions, and multi-service distributed tracing.",
      },
    ],
  },
  {
    slug: "app-store-connect-iap-automation",
    title: "Automate App Store Connect IAP, Subscriptions & Metadata Without Fastlane Bloat",
    description:
      "Deterministic App Store Connect preflight, ES256 JWT signing, subscription localization diffing, and rejection prevention for solo iOS builders.",
    keywords: ["automate App Store Connect IAP", "App Store Connect metadata CLI", "Apple IAP validation"],
    pitfalls: [
      "Manual App Store Connect web forms cost 2-4 hours per release across 15+ localizations, screenshots, and IAP review notes.",
      "Unlinked StoreKit product IDs, missing EULA/privacy URLs, or stale ES256 JWT timestamps silently fail review.",
      "Heavy Ruby Fastlane environments frequently break across macOS Xcode updates and CI runners.",
    ],
    comparisonRows: [
      ["ASC Config Zero-Dep Node/MCP", "0 Ruby deps · <50ms", "ES256 JWT + IAP/locale preflight", "Solo iOS indie devs & AI coding agent CI pipelines"],
      ["Fastlane (deliver / pilot)", "Ruby + 40+ gems", "Full screenshot & binary upload", "Choose Fastlane if you need full Xcode archive & screenshot framing"],
      ["Manual App Store Connect Web UI", "0 setup · 2-4h/release", "Error-prone copy/paste", "Choose manual UI only for a single one-off app with 1 locale"],
    ],
    tradeoffNote:
      "Choose Fastlane if your team already maintains a Ruby CI pipeline for automated TestFlight binary uploads and framed device screenshots.",
    calcLabel: "Apps / Releases Per Month",
    calcDefault: 4,
    calcRatePct: 180,
    faqs: [
      {
        q: "Why do App Store Connect IAP and subscription submissions fail silently or stall review?",
        a: "Mismatched product IDs, missing localized review screenshots, expired ES256 JWT claims, and unlinked StoreKit configuration files cause most automated release failures.",
      },
      {
        q: "Can I validate StoreKit and App Store Connect payloads locally before upload?",
        a: "Yes — run our free ASC Config MCP/API tool (/tools/asc-config-x402) or grab the zero-dependency production modules in the $9 Starter Pack or $59 Sovereign Bundle.",
      },
      {
        q: "How does ES256 JWT authentication work for the App Store Connect API?",
        a: "Sign a short-lived (<=20 min) ES256 JWT using your Issuer ID, Key ID, and .p8 private key with audience appstoreconnect-v1 via Node built-in node:crypto.",
      },
      {
        q: "What are the top subscription localization traps that trigger Apple Guideline 3.1.2 rejections?",
        a: "Missing auto-renewal pricing disclosures, broken Terms of Use links, and untranslated promotional offer descriptions cause most Guideline 3.1.2 rejections.",
      },
      {
        q: "Can Claude Code or Cursor automate App Store Connect preflight via MCP?",
        a: "Yes — connect https://asc-config.psyverse.fun/mcp in .cursor/mcp.json to validate IAP matrices and metadata diffs directly inside your IDE.",
      },
    ],
  },
];
