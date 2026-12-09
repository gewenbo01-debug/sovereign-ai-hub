import { PAYPAL_BUNDLE_URL, PAYMENT_PORTAL, PAY_TO_ADDRESS, PRICING } from "./config.js";

export const LIVE_SUITE = [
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
      name: "Sovereign AI Builder All-15-Kit Bundle",
      priceUsd: PRICING.bundleUsd,
      individualTotalUsd: PRICING.individualTotalUsd,
      savingsUsd: PRICING.bundleSavingsUsd,
      includedKits: [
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
