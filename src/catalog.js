import { PAYPAL_BUNDLE_URL, PAYMENT_PORTAL, PAY_TO_ADDRESS, PRICING } from "./config.js";

export const LIVE_SUITE = [
  {
    id: "steampulse-x402",
    name: "SteamPulse x402",
    tagline: "Zero-key Steam Store catalog search (genre/price/discount filters), live concurrent players (CCU), US/CN/JP/DE regional pricing parity & deals feed ($0.003–$0.005 Base USDC)",
    liveUrl: "https://steam.psyverse.fun",
    mcpUrl: "https://steam.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/steampulse-x402",
    freeEndpoint: "/api/sample/search",
    paidEndpoint: "/api/steam/search",
    paidPriceUsd: 0.004,
    kitName: "SteamPulse Indie Intel Kit",
    kitPriceUsd: 19,
  },
  {
    id: "marketpulse-x402",
    name: "MarketPulse x402",
    tagline: "Zero-key Crypto Spot, 7-day Fear & Greed Regime, CoinTelegraph/HN News Sentiment & 160+ Fiat/Crypto FX Oracle ($0.003–$0.005 Base USDC)",
    liveUrl: "https://market.psyverse.fun",
    mcpUrl: "https://market.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/marketpulse-x402",
    freeEndpoint: "/api/sample/market",
    paidEndpoint: "/api/market-pulse",
    paidPriceUsd: 0.005,
    kitName: "MarketPulse Quant Feed Kit",
    kitPriceUsd: 19,
  },
  {
    id: "promptgate-x402",
    name: "PromptGate x402",
    tagline: "14-rule Indirect Prompt Injection Firewall & GitLab/GitHub Issue/Markdown Sanitizer (Unicode Tag decoding, CSS cloaking & SHA-256 receipts, $0.005 Base USDC)",
    liveUrl: "https://promptgate.psyverse.fun",
    mcpUrl: "https://promptgate.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/promptgate-x402",
    freeEndpoint: "/api/sample?preset=gitlab-hidden-issue",
    paidEndpoint: "/api/sanitize",
    paidPriceUsd: 0.005,
    kitName: "PromptGate Firewall Pro Kit",
    kitPriceUsd: 19,
  },
  {
    id: "routerpulse-x402",
    name: "RouterPulse x402",
    tagline: "DeepSeek 10x price-hike shock simulator, 3-tier OpenAI-compatible failover config compiler (LiteLLM/OpenRouter/Node) & config security auditor ($0.005 Base USDC)",
    liveUrl: "https://router.psyverse.fun",
    mcpUrl: "https://router.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/routerpulse-x402",
    freeEndpoint: "/api/sample?preset=deepseek-10x-hike-app",
    paidEndpoint: "/api/route-policy",
    paidPriceUsd: 0.005,
    kitName: "RouterPulse Failover Proxy Pro Kit",
    kitPriceUsd: 29,
  },
  {
    id: "triagepulse-x402",
    name: "TriagePulse x402",
    tagline: "Zero-seat-tax Canny ($79/mo) alternative: deterministic user feedback & GitHub issue clustering, RICE/churn scoring & self-hosted collector kit ($0.005 Base USDC)",
    liveUrl: "https://triage.psyverse.fun",
    mcpUrl: "https://triage.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/triagepulse-x402",
    freeEndpoint: "/api/sample?preset=saas-launch-chaos",
    paidEndpoint: "/api/triage-feedback",
    paidPriceUsd: 0.005,
    kitName: "TriagePulse Feedback Triage Kit",
    kitPriceUsd: 29,
  },
  {
    id: "errorpulse-x402",
    name: "ErrorPulse x402",
    tagline: "2KB Sentry alternative: deterministic JS/Node stack-trace fingerprinting, root-cause patch hints & self-hosted Edge/Docker collector ($0.005 Base USDC)",
    liveUrl: "https://error.psyverse.fun",
    mcpUrl: "https://error.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/errorpulse-x402",
    freeEndpoint: "/api/sample?preset=nextjs-hydration",
    paidEndpoint: "/api/triage-error",
    paidPriceUsd: 0.005,
    kitName: "ErrorPulse 2KB Collector Pro Kit",
    kitPriceUsd: 29,
  },
  {
    id: "asc-config-x402",
    name: "StoreKit & ASC Config x402",
    tagline: "App Store Connect IAP/Subscription validator, Xcode .storekit v4 JSON compiler, 8-locale payloads & Fastlane Ruby generator ($0.005 Base USDC)",
    liveUrl: "https://asc.psyverse.fun",
    mcpUrl: "https://asc.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/asc-config-x402",
    freeEndpoint: "/api/sample?preset=ai-saas",
    paidEndpoint: "/api/generate-asc",
    paidPriceUsd: 0.005,
    kitName: "StoreKit & ASC Automation Pro Kit",
    kitPriceUsd: 29,
  },
  {
    id: "perppulse-x402",
    name: "PerpPulse x402",
    tagline: "235-market Hyperliquid funding-rate arbitrage, L2 orderbook slippage, resting open orders, trade fills & portfolio PnL oracle ($0.005/$0.01 Base USDC)",
    liveUrl: "https://perppulse.psyverse.fun",
    mcpUrl: "https://perppulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/perppulse-x402",
    freeEndpoint: "/api/funding?minOiUsd=250000",
    paidEndpoint: "/api/funding-arb",
    paidPriceUsd: 0.01,
    kitName: "PerpPulse Hyperliquid Quant & Arb Kit",
    kitPriceUsd: 29,
  },
  {
    id: "schemapulse-x402",
    name: "SchemaPulse x402",
    tagline: "SSRF-safe Web-to-JSON schema extractor, HTML table/JSON-LD parser & tailored Node/Python scraper codegen ($0.01/$0.50 Base USDC)",
    liveUrl: "https://schemapulse.psyverse.fun",
    mcpUrl: "https://schemapulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/schemapulse-x402",
    freeEndpoint: "/api/inspect?url=https://sovereign-ai.psyverse.fun&preset=auto",
    paidEndpoint: "/api/extract-json",
    paidPriceUsd: 0.01,
    kitName: "SchemaPulse Extraction Kit",
    kitPriceUsd: 19,
  },
  {
    id: "cloudpulse-x402",
    name: "CloudPulse x402",
    tagline: "10-Provider Cloud Egress Shock, AWS NAT Gateway Tax & H100/A100 GPU Arbitrage Oracle + Live URL Cache Probe ($0.01 Base USDC)",
    liveUrl: "https://cloudpulse.psyverse.fun",
    mcpUrl: "https://cloudpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/cloudpulse-x402",
    freeEndpoint: "/api/simulate?egressGb=5000&natGb=2000&gpuModel=h100_80gb",
    paidEndpoint: "/api/egress-audit",
    paidPriceUsd: 0.01,
    kitName: "CloudPulse Infra Guard Kit",
    kitPriceUsd: 19,
  },
  {
    id: "offerpulse-x402",
    name: "OfferPulse x402",
    tagline: "Deterministic Unit Economics, Break-Even ROAS, Value-Stack Bundle Optimizer & Copy Bias Gate ($0.01 Base USDC)",
    liveUrl: "https://offerpulse.psyverse.fun",
    mcpUrl: "https://offerpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/offerpulse-x402",
    freeEndpoint: "/api/simulate?price=79&cogs=22&shipping=8&discountPct=25&bundleQty=2",
    paidEndpoint: "/api/offer-stress-test",
    paidPriceUsd: 0.01,
    kitName: "OfferPulse Unit Economics & ROAS Kit",
    kitPriceUsd: 19,
  },
  {
    id: "nichepulse-x402",
    name: "NichePulse x402",
    tagline: "Zero-API-key market demand & saturation oracle: Apple App Store ratings, Hacker News launch velocity & npm OSS supply ($0.015 Base USDC)",
    liveUrl: "https://nichepulse.psyverse.fun",
    mcpUrl: "https://nichepulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/nichepulse-x402",
    freeEndpoint: "/api/market-quick?query=invoice%20pdf&country=us",
    paidEndpoint: "/api/market-validate",
    paidPriceUsd: 0.015,
    kitName: "NichePulse Market Validation & GTM Kit",
    kitPriceUsd: 29,
  },
  {
    id: "oddspulse-x402",
    name: "OddsPulse x402",
    tagline: "Real-time Polymarket L2 CLOB slippage, multi-outcome Dutch-book arbitrage, Kalshi spread & resolution-bond APY oracle ($0.015 Base USDC)",
    liveUrl: "https://oddspulse.psyverse.fun",
    mcpUrl: "https://oddspulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/oddspulse-x402",
    freeEndpoint: "/api/market-quick?tradeSizeUsd=2500",
    paidEndpoint: "/api/market-audit",
    paidPriceUsd: 0.015,
    kitName: "OddsPulse Quant & Arbitrage Kit",
    kitPriceUsd: 29,
  },
  {
    id: "tokenrisk-x402",
    name: "TokenRisk x402",
    tagline: "Multi-oracle EVM & Base token honeypot, rug-pull, buy/sell tax, bytecode & DEX liquidity guard ($0.005 Base USDC)",
    liveUrl: "https://tokenrisk.psyverse.fun",
    mcpUrl: "https://tokenrisk.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/tokenrisk-x402",
    freeEndpoint: "/api/token-quick?chain=base&address=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    paidEndpoint: "/api/token-risk",
    paidPriceUsd: 0.005,
    kitName: "TokenRisk DeFi Bot Pre-Trade Guard Kit",
    kitPriceUsd: 29,
  },
  {
    id: "rivalwatch-x402",
    name: "RivalWatch x402",
    tagline: "Live multi-competitor pricing, positioning diff, enterprise gate & trust gap scanner + Markdown sales battlecards",
    liveUrl: "https://rivalwatch.psyverse.fun",
    mcpUrl: "https://rivalwatch.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/rivalwatch-x402",
    freeEndpoint: "/api/compare?rivals=linear.app,asana.com",
    paidEndpoint: "/api/battlecard",
    paidPriceUsd: 0.02,
    kitName: "RivalWatch Multi-Competitor Battlecard Kit",
    kitPriceUsd: 29,
  },
  {
    id: "leadpulse-x402",
    name: "LeadPulse x402",
    tagline: "Zero-API-key B2B company enrichment, 28-signature tech stack & ATS hiring radar, DoH MX/DMARC, RDAP age & cold-email hooks",
    liveUrl: "https://leadpulse.psyverse.fun",
    mcpUrl: "https://leadpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/leadpulse-x402",
    freeEndpoint: "/api/enrich?domain=linear.app",
    paidEndpoint: "/api/prospect-dossier",
    paidPriceUsd: 0.015,
    kitName: "LeadPulse B2B Enrichment & Outbound Kit",
    kitPriceUsd: 29,
  },
  {
    id: "taxnexus-x402",
    name: "TaxNexus x402",
    tagline: "51-jurisdiction US Economic Nexus + 9-region Global Digital VAT/GST (€0 non-EU trap), Stripe Tax vs MoR breakeven & %PDF-1.4 tax memo",
    liveUrl: "https://taxnexus.psyverse.fun",
    mcpUrl: "https://taxnexus.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/taxnexus-x402",
    freeEndpoint: "/api/nexus?annualUsRevenueUsd=480000&avgTicketUsd=29&productType=saas",
    paidEndpoint: "/api/nexus-audit",
    paidPriceUsd: 0.01,
    kitName: "TaxNexus Global Compliance Kit",
    kitPriceUsd: 19,
  },
  {
    id: "chargeback-shield-x402",
    name: "ChargebackShield x402",
    tagline: "Visa CE3.0 eligibility evaluator, 10-point merchant descriptor/refund audit & deterministic %PDF-1.4 Stripe dispute packet",
    liveUrl: "https://chargeback.psyverse.fun",
    mcpUrl: "https://chargeback.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/chargeback-shield-x402",
    freeEndpoint: "/api/dossier-preview?reasonCode=10.4&amountUsd=149&priorUndisputedTxCount=2&priorUndisputedDaysAgo=180",
    paidEndpoint: "/api/dispute-dossier",
    paidPriceUsd: 0.02,
    kitName: "ChargebackShield Defense Kit",
    kitPriceUsd: 29,
  },
  {
    id: "filingpulse-x402",
    name: "FilingPulse x402",
    tagline: "Live SEC EDGAR ASC 606 XBRL 10-K financials, Form 4/144 insider velocity & GLEIF LEI corporate KYB",
    liveUrl: "https://filingpulse.psyverse.fun",
    mcpUrl: "https://filingpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/filingpulse-x402",
    freeEndpoint: "/api/lookup?q=NVDA",
    paidEndpoint: "/api/company-dossier",
    paidPriceUsd: 0.02,
    kitName: "FilingPulse SEC EDGAR + GLEIF KYB Quant Kit",
    kitPriceUsd: 29,
  },
  {
    id: "pricecraft-x402",
    name: "PriceCraft x402",
    tagline: "SSRF-safe 12-check SaaS pricing page teardown, 3-tier decoy architect & 25-country PPP matrix",
    liveUrl: "https://pricecraft.psyverse.fun",
    mcpUrl: "https://pricecraft.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/pricecraft-x402",
    freeEndpoint: "/api/architect?cogsUsd=4&targetMarginPct=80&anchorArpaUsd=29",
    paidEndpoint: "/api/pricing-teardown",
    paidPriceUsd: 0.01,
    kitName: "PriceCraft Monetization Kit",
    kitPriceUsd: 19,
  },
  {
    id: "invoicemint-x402",
    name: "InvoiceMint x402",
    tagline: "Deterministic <5ms A4 PDF 1.4 invoice engine (zero Chromium), 28-country EU VAT/W-8BEN rules & Stripe fee audit",
    liveUrl: "https://invoicemint.psyverse.fun",
    mcpUrl: "https://invoicemint.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/invoicemint-x402",
    freeEndpoint: "/api/tax-rules?sellerCountry=US&buyerCountry=DE&amount=3000",
    paidEndpoint: "/api/invoice-pdf",
    paidPriceUsd: 0.005,
    kitName: "InvoiceMint Sovereign Billing Kit",
    kitPriceUsd: 19,
  },
  {
    id: "launchatlas-x402",
    name: "LaunchAtlas x402",
    tagline: "36+ audited AI, SaaS, MCP & x402 launch directories, paid-trap filter & 12-point readiness preflight",
    liveUrl: "https://launchatlas.psyverse.fun",
    mcpUrl: "https://launchatlas.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/launchatlas-x402",
    freeEndpoint: "/api/scan?sample=1",
    paidEndpoint: "/api/launch-audit",
    paidPriceUsd: 0.01,
    kitName: "LaunchAtlas Distribution & Directory Kit",
    kitPriceUsd: 29,
  },
  {
    id: "mailpulse-x402",
    name: "MailPulse x402",
    tagline: "Recursive RFC 7208 SPF 10-lookup trap, 16-selector DKIM, DMARC 2026, spam linter & MV3 Chrome Extension",
    liveUrl: "https://mailpulse.psyverse.fun",
    mcpUrl: "https://mailpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/mailpulse-x402",
    freeEndpoint: "/api/scan?domain=resend.com",
    paidEndpoint: "/api/deliverability-audit",
    paidPriceUsd: 0.008,
    kitName: "MailPulse Deliverability & Outreach Ops Kit",
    kitPriceUsd: 19,
  },
  {
    id: "saasstack-radar",
    name: "SaaSStack Radar",
    tagline: "16-vendor SaaS & AI GPU TCO calculator, overage cliff detector, 12 B2B affiliate minefields & pSEO Kit",
    liveUrl: "https://saasstack.psyverse.fun",
    mcpUrl: "https://saasstack.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/saasstack-radar",
    freeEndpoint: "/api/stack-calc?mau=25000&egressGb=400&gpuHours=40",
    paidEndpoint: "/api/stack-audit",
    paidPriceUsd: 0.01,
    kitName: "SaaSStack pSEO + Directory Boilerplate Kit",
    kitPriceUsd: 29,
  },
  {
    id: "yieldpulse-x402",
    name: "YieldPulse x402",
    tagline: "Live 6-chain DeFi & stablecoin Net-APY oracle (14,900+ pools, gas drag & emission trap filter) + CLI",
    liveUrl: "https://yieldpulse.psyverse.fun",
    mcpUrl: "https://yieldpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/yieldpulse-x402",
    freeEndpoint: "/api/yields?chain=Base&asset=USDC&capital=5000&days=30",
    paidEndpoint: "/api/yield-oracle",
    paidPriceUsd: 0.01,
    kitName: "Autonomous Treasury & Yield Bot Kit",
    kitPriceUsd: 29,
  },
  {
    id: "clauseradar-x402",
    name: "ClauseRadar x402",
    tagline: "Deterministic 15-rule MSA, NDA & AI-Terms red-flag analyzer + copy-paste redline counter-clauses & CLI",
    liveUrl: "https://clauseradar.psyverse.fun",
    mcpUrl: "https://clauseradar.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/clauseradar-x402",
    freeEndpoint: "/api/scan?sample=saas-msa",
    paidEndpoint: "/api/redline-audit",
    paidPriceUsd: 0.02,
    kitName: "ClauseRadar Founder & Agency Contract Vault",
    kitPriceUsd: 29,
  },
  {
    id: "depguard-x402",
    name: "DepGuard x402",
    tagline: "AI slopsquatting, OSV.dev CVE, typosquatting & AGPL/GPL license scanner for npm & PyPI + CLI",
    liveUrl: "https://depguard.psyverse.fun",
    mcpUrl: "https://depguard.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/depguard-x402",
    freeEndpoint: "/api/scan?repo=gewenbo01-debug/depguard-x402",
    paidEndpoint: "/api/deep-audit",
    paidPriceUsd: 0.01,
    kitName: "DepGuard Supply-Chain & Slopsquatting Kit",
    kitPriceUsd: 19,
  },
  {
    id: "namescope-x402",
    name: "NameScope x402",
    tagline: "14-surface RDAP multi-TLD domain (.com/.ai/.io/.dev/.fun) + npm/PyPI/crates.io/GitHub/Bluesky collision check + CLI",
    liveUrl: "https://namescope.psyverse.fun",
    mcpUrl: "https://namescope.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/namescope-x402",
    freeEndpoint: "/api/check?name=namescope-demo",
    paidEndpoint: "/api/deep-check",
    paidPriceUsd: 0.01,
    kitName: "NameScope Launch & Brand Automation Kit",
    kitPriceUsd: 19,
  },
  {
    id: "skillguard-x402",
    name: "SkillGuard x402",
    tagline: "12-rule SKILL.md, CLAUDE.md, AGENTS.md & .cursorrules prompt-injection & secret scanner + CLI",
    liveUrl: "https://skillguard.psyverse.fun",
    mcpUrl: "https://skillguard.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/skillguard-x402",
    freeEndpoint: "/api/scan?url=https://raw.githubusercontent.com/gewenbo01-debug/skillguard-x402/main/README.md",
    paidEndpoint: "/api/deep-audit",
    paidPriceUsd: 0.01,
    kitName: "SkillGuard Hardening Kit",
    kitPriceUsd: 19,
  },
  {
    id: "policypulse-x402",
    name: "PolicyPulse x402",
    tagline: "Live Stripe/Paddle/LemonSqueezy SaaS compliance auditor (Privacy, Terms, Refund, AI notice) + badge",
    liveUrl: "https://policypulse.psyverse.fun",
    mcpUrl: "https://policypulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/policypulse-x402",
    freeEndpoint: "/api/scan?url=https://sovereign-ai.psyverse.fun",
    paidEndpoint: "/api/deep-audit",
    paidPriceUsd: 0.01,
    kitName: "PolicyPulse Merchant Compliance Kit",
    kitPriceUsd: 19,
  },
  {
    id: "geopulse-x402",
    name: "GeoPulse x402",
    tagline: "Live AI search & GEO auditor (8 crawlers, /llms.txt, JSON-LD, SSR) + auto-fix generator",
    liveUrl: "https://geopulse.psyverse.fun",
    mcpUrl: "https://geopulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/geopulse-x402",
    freeEndpoint: "/api/scan?url=https://sovereign-ai.psyverse.fun",
    paidEndpoint: "/api/geo-audit",
    paidPriceUsd: 0.01,
    kitName: "GeoPulse AI Citation & GEO Kit",
    kitPriceUsd: 29,
  },
  {
    id: "shipguard-x402",
    name: "ShipGuard x402",
    tagline: "Live .env/.git leak, Supabase service_role JWT & CORS/CSP scanner + SVG badge",
    liveUrl: "https://shipguard.psyverse.fun",
    mcpUrl: "https://shipguard.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/shipguard-x402",
    freeEndpoint: "/api/scan?url=https://sovereign-ai.psyverse.fun",
    paidEndpoint: "/api/deep-audit",
    paidPriceUsd: 0.01,
    kitName: "ShipGuard Production Hardening Kit",
    kitPriceUsd: 29,
  },
  {
    id: "mcp-shield-x402",
    name: "MCP Shield x402",
    tagline: "12-control MCP tool-poisoning, zero-width injection & SSRF scanner",
    liveUrl: "https://mcp-shield.psyverse.fun",
    mcpUrl: "https://mcp-shield.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/mcp-shield-x402",
    freeEndpoint: "/api/scan-lite?url=https://payrail.psyverse.fun/mcp",
    paidEndpoint: "/api/deep-scan",
    paidPriceUsd: 0.01,
    kitName: "MCP Security Hardening Kit",
    kitPriceUsd: 29,
  },
  {
    id: "x402-launch-kit",
    name: "x402 LaunchKit",
    tagline: "10-point x402 & MCP readiness auditor + Bazaar compliance grader",
    liveUrl: "https://x402-kit.psyverse.fun",
    mcpUrl: "https://x402-kit.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/x402-launch-kit",
    freeEndpoint: "/api/audit-lite?url=https://tokenmargin.psyverse.fun",
    paidEndpoint: "/api/audit-deep",
    paidPriceUsd: 0.01,
    kitName: "x402 + Remote MCP Launch Kit",
    kitPriceUsd: 29,
  },
  {
    id: "tokenmargin-radar",
    name: "TokenMargin Radar",
    tagline: "12-model LLM pricing simulator, prompt caching & multi-tier router",
    liveUrl: "https://tokenmargin.psyverse.fun",
    mcpUrl: "https://tokenmargin.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/tokenmargin-radar",
    freeEndpoint: "/api/estimate?model=claude-sonnet-4&inputTokens=100000&outputTokens=20000&cachedRatio=0.7",
    paidEndpoint: "/api/route-optimize",
    paidPriceUsd: 0.005,
    kitName: "TokenMargin Pro Router Kit",
    kitPriceUsd: 19,
  },
  {
    id: "payrail-radar",
    name: "PayRail Radar",
    tagline: "7-rail net take-home margin calculator (Stripe vs MoR vs Base USDC)",
    liveUrl: "https://payrail.psyverse.fun",
    mcpUrl: "https://payrail.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/payrail-radar",
    freeEndpoint: "/api/compare?amount=29&orders=50",
    paidEndpoint: "/api/pricing-audit",
    paidPriceUsd: 0.005,
    kitName: "PayRail Sovereign Checkout Kit",
    kitPriceUsd: 19,
  },
  {
    id: "agentread-x402",
    name: "AgentRead x402",
    tagline: "SSRF-guarded HTML-to-Markdown extractor & DNS/AI-readiness probe",
    liveUrl: "https://agentread.psyverse.fun",
    mcpUrl: "https://agentread.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/agentread-x402",
    freeEndpoint: "/api/ai-ready?url=https://payrail.psyverse.fun",
    paidEndpoint: "/api/extract",
    paidPriceUsd: 0.005,
    kitName: null,
    kitPriceUsd: 0,
  },
  {
    id: "chainpulse-x402",
    name: "ChainPulse x402",
    tagline: "Multi-chain EVM gas oracle, calldata risk decoder & wallet audit",
    liveUrl: "https://chainpulse.psyverse.fun",
    mcpUrl: "https://chainpulse.psyverse.fun/mcp",
    repoUrl: "https://github.com/gewenbo01-debug/chainpulse-x402",
    freeEndpoint: "/api/gas?chain=base",
    paidEndpoint: "/api/wallet-audit",
    paidPriceUsd: 0.01,
    kitName: null,
    kitPriceUsd: 0,
  },
];

const RAIL_FEES = {
  gumroad: { label: "Gumroad (10% + processing)", pct: 0.129, fixedUsd: 0.3 },
  lemonsqueezy: { label: "Lemon Squeezy (5% + $0.50)", pct: 0.05, fixedUsd: 0.5 },
  paddle: { label: "Paddle (5% + $0.50)", pct: 0.05, fixedUsd: 0.5 },
  stripe: { label: "Stripe Standard (2.9% + $0.30)", pct: 0.029, fixedUsd: 0.3 },
  paypal: { label: "PayPal Cross-border (4.4% + $0.30)", pct: 0.044, fixedUsd: 0.3 },
  base_usdc: { label: "Direct Base USDC (0% platform cut)", pct: 0, fixedUsd: 0.001 },
};

export function calculateStackRoi({
  monthlyGmvUsd = 3000,
  avgTicketUsd = 29,
  monthlyInputTokensM = 50,
  monthlyOutputTokensM = 10,
  cacheHitRatio = 0.6,
  currentRail = "gumroad",
} = {}) {
  const gmv = Math.max(0, Number(monthlyGmvUsd) || 0);
  const ticket = Math.max(1, Number(avgTicketUsd) || 29);
  const orders = gmv / ticket;
  const rail = RAIL_FEES[currentRail] || RAIL_FEES.gumroad;

  const currentFeeUsd = Number((gmv * rail.pct + orders * rail.fixedUsd).toFixed(2));
  const blendedSovereignFeeUsd = Number((gmv * 0.3 * 0.039 + orders * 0.3 * 0.3 + orders * 0.7 * 0.001).toFixed(2));
  const monthlyPaymentSavedUsd = Number(Math.max(0, currentFeeUsd - blendedSovereignFeeUsd).toFixed(2));

  const inM = Math.max(0, Number(monthlyInputTokensM) || 0);
  const outM = Math.max(0, Number(monthlyOutputTokensM) || 0);
  const hit = Math.min(0.95, Math.max(0, Number(cacheHitRatio) || 0));

  // Baseline uncached Claude Sonnet 4 ($3/1M in, $15/1M out) vs Tiered (70% Flash $0.15/$0.60 + 30% Cached Sonnet)
  const uncachedBaselineUsd = Number((inM * 3 + outM * 15).toFixed(2));
  const tieredInCost =
    inM * 0.7 * 0.15 + inM * 0.3 * ((1 - hit) * 3 + hit * 0.3);
  const tieredOutCost = outM * 0.7 * 0.6 + outM * 0.3 * 15;
  const optimizedLlmUsd = Number((tieredInCost + tieredOutCost).toFixed(2));
  const monthlyLlmSavedUsd = Number(Math.max(0, uncachedBaselineUsd - optimizedLlmUsd).toFixed(2));

  const totalMonthlySavedUsd = Number((monthlyPaymentSavedUsd + monthlyLlmSavedUsd).toFixed(2));
  const paybackDays = totalMonthlySavedUsd > 0 ? Number(((PRICING.bundleUsd / totalMonthlySavedUsd) * 30).toFixed(1)) : null;

  return {
    inputs: {
      monthlyGmvUsd: gmv,
      avgTicketUsd: ticket,
      estimatedOrders: Number(orders.toFixed(1)),
      monthlyInputTokensM: inM,
      monthlyOutputTokensM: outM,
      cacheHitRatio: hit,
      currentRail: rail.label,
    },
    paymentSavings: {
      currentFeeUsd,
      sovereignHybridFeeUsd: blendedSovereignFeeUsd,
      monthlySavedUsd: monthlyPaymentSavedUsd,
    },
    llmSavings: {
      uncachedBaselineUsd,
      optimizedTieredUsd: optimizedLlmUsd,
      monthlySavedUsd: monthlyLlmSavedUsd,
    },
    summary: {
      totalMonthlySavedUsd,
      annualSavedUsd: Number((totalMonthlySavedUsd * 12).toFixed(2)),
      bundlePriceUsd: PRICING.bundleUsd,
      paybackDays,
    },
    checkout: {
      usdcWallet: PAY_TO_ADDRESS,
      paypalUrl: PAYPAL_BUNDLE_URL,
      paymentPortal: PAYMENT_PORTAL,
    },
  };
}

export function buildFullCatalog(baseUrl) {
  return {
    hub: baseUrl,
    bundle: {
      sku: "SOVEREIGN-BUNDLE-V1",
      name: "Sovereign AI Builder All-36-Kit Bundle",
      priceUsd: PRICING.bundleUsd,
      individualTotalUsd: PRICING.individualTotalUsd,
      savingsUsd: PRICING.bundleSavingsUsd,
      includedKits: [
        { name: "SteamPulse Indie Intel Kit", individualUsd: 19, folder: "36-steampulse-indie-intel-kit/" },
        { name: "MarketPulse Quant Feed Kit", individualUsd: 19, folder: "35-marketpulse-quant-kit/" },
        { name: "PromptGate Firewall Pro Kit", individualUsd: 19, folder: "34-promptgate-firewall-kit/" },
        { name: "RouterPulse Failover Proxy Pro Kit", individualUsd: 29, folder: "33-routerpulse-kit/" },
        { name: "TriagePulse Feedback Triage Kit", individualUsd: 29, folder: "32-triagepulse-kit/" },
        { name: "ErrorPulse 2KB Collector Pro Kit", individualUsd: 29, folder: "31-errorpulse-kit/" },
        { name: "StoreKit & ASC Automation Pro Kit", individualUsd: 29, folder: "30-asc-config-kit/" },
        { name: "PerpPulse Hyperliquid Quant & Arb Kit", individualUsd: 29, folder: "29-perppulse-quant-kit/" },
        { name: "SchemaPulse Extraction Kit", individualUsd: 19, folder: "28-schemapulse-extraction-kit/" },
        { name: "CloudPulse Infra & GPU Guard Kit", individualUsd: 19, folder: "27-cloudpulse-infra-kit/" },
        { name: "OfferPulse Unit Economics & ROAS Kit", individualUsd: 19, folder: "26-offerpulse-economics-kit/" },
        { name: "NichePulse Market Validation & GTM Kit", individualUsd: 29, folder: "25-nichepulse-validation-kit/" },
        { name: "OddsPulse Prediction Market Quant & Arb Kit", individualUsd: 29, folder: "24-oddspulse-quant-kit/" },
        { name: "TokenRisk DeFi Bot Pre-Trade Guard Kit", individualUsd: 29, folder: "23-tokenrisk-bot-guard-kit/" },
        { name: "RivalWatch Multi-Competitor Battlecard Kit", individualUsd: 29, folder: "22-rivalwatch-battlecard-kit/" },
        { name: "LeadPulse B2B Enrichment & Outbound Kit", individualUsd: 29, folder: "21-leadpulse-enrichment-kit/" },
        { name: "TaxNexus Global Compliance Kit", individualUsd: 19, folder: "20-taxnexus-compliance-kit/" },
        { name: "ChargebackShield Defense Kit", individualUsd: 29, folder: "19-chargeback-defense-kit/" },
        { name: "FilingPulse SEC EDGAR + GLEIF KYB Quant Kit", individualUsd: 29, folder: "18-filingpulse-edgar-kyb-kit/" },
        { name: "PriceCraft Monetization Kit", individualUsd: 19, folder: "17-pricecraft-monetization-kit/" },
        { name: "InvoiceMint Sovereign Billing Kit", individualUsd: 19, folder: "16-invoicemint-billing-kit/" },
        { name: "LaunchAtlas Distribution & Directory Kit", individualUsd: 29, folder: "15-launchatlas-distribution-kit/" },
        { name: "MailPulse Deliverability & Outreach Ops Kit", individualUsd: 19, folder: "14-mailpulse-deliverability-kit/" },
        { name: "SaaSStack pSEO + Directory Boilerplate Kit", individualUsd: 29, folder: "13-saasstack-pseo-kit/" },
        { name: "Autonomous Treasury & Yield Bot Kit", individualUsd: 29, folder: "12-yieldpulse-treasury-kit/" },
        { name: "ClauseRadar Founder & Agency Contract Vault", individualUsd: 29, folder: "11-clauseradar-contract-vault/" },
        { name: "DepGuard Supply-Chain & Slopsquatting Kit", individualUsd: 19, folder: "10-depguard-supplychain-kit/" },
        { name: "NameScope Launch & Brand Automation Kit", individualUsd: 19, folder: "09-namescope-brand-kit/" },
        { name: "SkillGuard Hardening Kit", individualUsd: 19, folder: "08-skillguard-hardening-kit/" },
        { name: "PolicyPulse Merchant Compliance Kit", individualUsd: 19, folder: "07-policypulse-merchant-kit/" },
        { name: "GeoPulse AI Citation & GEO Kit", individualUsd: 29, folder: "06-geopulse-citation-kit/" },
        { name: "ShipGuard Production Hardening Kit", individualUsd: 29, folder: "05-shipguard-hardening-kit/" },
        { name: "x402 + Remote MCP Launch Kit", individualUsd: 29, folder: "01-x402-mcp-launch-kit/" },
        { name: "MCP Security Hardening Kit", individualUsd: 29, folder: "02-mcp-security-hardening-kit/" },
        { name: "TokenMargin Pro Router Kit", individualUsd: 19, folder: "03-tokenmargin-router-kit/" },
        { name: "PayRail Sovereign Checkout Kit", individualUsd: 19, folder: "04-payrail-sovereign-kit/" },
      ],
      paymentMethods: {
        cryptoUsdc: {
          chains: ["base", "polygon", "ethereum"],
          payTo: PAY_TO_ADDRESS,
          minUsdc: PRICING.bundleUsd,
          instantVerifyEndpoint: `${baseUrl}/api/verify-bundle-tx`,
        },
        paypal: PAYPAL_BUNDLE_URL,
        wechatAndAlipay: PAYMENT_PORTAL,
      },
    },
    services: LIVE_SUITE,
  };
}

const CORE_FLAGSHIP_IDS = [
  "schemapulse-x402",
  "cloudpulse-x402",
  "shipguard-x402",
  "mcp-shield-x402",
  "tokenmargin-radar",
  "payrail-radar",
];

/**
 * Build copy-pasteable MCP client configurations (Cursor / Claude Desktop / Claude Code CLI)
 * for selected tools or the entire 30-server Sovereign AI Hub suite.
 */
export function buildMcpClientConfig({ baseUrl, tools = "core", client = "cursor" } = {}) {
  const normalizedTools = String(tools || "core").trim().toLowerCase();
  const normalizedClient = String(client || "cursor").trim().toLowerCase();

  let selected = [];
  if (normalizedTools === "all") {
    selected = LIVE_SUITE;
  } else if (normalizedTools === "core" || !normalizedTools) {
    selected = LIVE_SUITE.filter((s) => CORE_FLAGSHIP_IDS.includes(s.id));
  } else {
    const requested = new Set(
      normalizedTools
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean)
    );
    selected = LIVE_SUITE.filter((s) => requested.has(s.id));
    if (selected.length === 0) {
      selected = LIVE_SUITE.filter((s) => CORE_FLAGSHIP_IDS.includes(s.id));
    }
  }

  const mcpServers = {
    "sovereign-ai-hub": { url: `${baseUrl}/mcp` },
    ...Object.fromEntries(selected.map((s) => [s.id, { url: s.mcpUrl }])),
  };

  const claudeCodeCommands = Object.entries(mcpServers).map(
    ([name, cfg]) => `claude mcp add --transport http ${name} ${cfg.url}`
  );

  return {
    ok: true,
    client: normalizedClient,
    serverCount: Object.keys(mcpServers).length,
    configFile:
      normalizedClient === "claude_desktop"
        ? "~/Library/Application Support/Claude/claude_desktop_config.json"
        : ".cursor/mcp.json",
    mcpServers,
    claudeCodeCommands,
    stdioCommand: "npx -y github:gewenbo01-debug/sovereign-ai-hub --stdio",
  };
}

export const TOOL_TO_KIT_FOLDER = {
  "steampulse-x402": "36-steampulse-indie-intel-kit/",
  "marketpulse-x402": "35-marketpulse-quant-kit/",
  "promptgate-x402": "34-promptgate-firewall-kit/",
  "routerpulse-x402": "33-routerpulse-kit/",
  "triagepulse-x402": "32-triagepulse-kit/",
  "errorpulse-x402": "31-errorpulse-kit/",
  "asc-config-x402": "30-asc-config-kit/",
  "perppulse-x402": "29-perppulse-quant-kit/",
  "schemapulse-x402": "28-schemapulse-extraction-kit/",
  "cloudpulse-x402": "27-cloudpulse-infra-kit/",
  "offerpulse-x402": "26-offerpulse-economics-kit/",
  "nichepulse-x402": "25-nichepulse-validation-kit/",
  "oddspulse-x402": "24-oddspulse-quant-kit/",
  "tokenrisk-x402": "23-tokenrisk-bot-guard-kit/",
  "rivalwatch-x402": "22-rivalwatch-battlecard-kit/",
  "leadpulse-x402": "21-leadpulse-enrichment-kit/",
  "taxnexus-x402": "20-taxnexus-compliance-kit/",
  "chargeback-shield-x402": "19-chargeback-defense-kit/",
  "filingpulse-x402": "18-filingpulse-edgar-kyb-kit/",
  "pricecraft-x402": "17-pricecraft-monetization-kit/",
  "invoicemint-x402": "16-invoicemint-billing-kit/",
  "launchatlas-x402": "15-launchatlas-distribution-kit/",
  "mailpulse-x402": "14-mailpulse-deliverability-kit/",
  "saasstack-radar": "13-saasstack-pseo-kit/",
  "yieldpulse-x402": "12-yieldpulse-treasury-kit/",
  "clauseradar-x402": "11-clauseradar-contract-vault/",
  "depguard-x402": "10-depguard-supplychain-kit/",
  "namescope-x402": "09-namescope-brand-kit/",
  "skillguard-x402": "08-skillguard-hardening-kit/",
  "policypulse-x402": "07-policypulse-merchant-kit/",
  "geopulse-x402": "06-geopulse-citation-kit/",
  "shipguard-x402": "05-shipguard-hardening-kit/",
  "payrail-radar": "04-payrail-sovereign-kit/",
  "tokenmargin-radar": "03-tokenmargin-router-kit/",
  "mcp-shield-x402": "02-mcp-security-hardening-kit/",
  "x402-launch-kit": "01-x402-mcp-launch-kit/",
  "agentread-x402": "01-x402-mcp-launch-kit/",
  "chainpulse-x402": "01-x402-mcp-launch-kit/",
};

export function findToolById(id) {
  const clean = String(id || "").trim().toLowerCase();
  return LIVE_SUITE.find((t) => t.id === clean) || null;
}

export function getAdjacentTools(id) {
  const idx = LIVE_SUITE.findIndex((t) => t.id === id);
  if (idx === -1) return { prev: null, next: null, related: LIVE_SUITE.slice(0, 4) };
  const prev = LIVE_SUITE[(idx - 1 + LIVE_SUITE.length) % LIVE_SUITE.length];
  const next = LIVE_SUITE[(idx + 1) % LIVE_SUITE.length];
  const related = LIVE_SUITE.filter((t) => t.id !== id).slice(0, 4);
  return { prev, next, related };
}
