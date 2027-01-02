import { LIVE_SUITE } from "./catalog.js";
import {
  BASE_USDC_ADDRESS,
  GUIDE_PAGES,
  PAYMENT_PORTAL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_NAME,
  SERVICE_VERSION,
} from "./config.js";
import { buildPaymentRequiredBody } from "./x402.js";

export function buildX402Discovery(baseUrl) {
  const routeUrl = `${baseUrl}/api/portfolio-route`;
  const briefUrl = `${baseUrl}/api/stack-brief`;
  const dossierUrl = `${baseUrl}/api/full-dossier`;
  const packUrl = `${baseUrl}/api/starter-pack`;
  return {
    version: 2,
    service: SERVICE_NAME,
    description:
      `Unified Sovereign AI Builder Hub: ${LIVE_SUITE.length} account-free x402 v2 / MCP tools, portfolio router ($0.002), composite production dossier ($0.05), AI stack fee & token leakage calculator, $0.50 MCP starter pack & $${PRICING.bundleUsd} All-${LIVE_SUITE.filter((s) => Number(s.kitPriceUsd) > 0).length}-Kit Bundle ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value).`,
    wallet: PAY_TO_ADDRESS,
    ens: "gewenbo.eth",
    human_payment_portal: PAYMENT_PORTAL,
    mcp_endpoint: `${baseUrl}/mcp`,
    mcp_discovery: `${baseUrl}/.well-known/mcp.json`,
    openapi: `${baseUrl}/openapi.json`,
    resources: [
      {
        url: routeUrl,
        method: "GET",
        priceUsd: PRICING.portfolioRouteUsd,
        network: "eip155:8453",
        asset: BASE_USDC_ADDRESS,
        payTo: PAY_TO_ADDRESS,
        description: `Query and route across all ${LIVE_SUITE.length} account-free x402 v2 APIs & MCP tools ($0.002 Base USDC).`,
        paymentRequiredSample: buildPaymentRequiredBody({
          amountAtomic: PRICING.portfolioRouteAtomic,
          resourceUrl: routeUrl,
          description: `Query and route across all ${LIVE_SUITE.length} account-free x402 v2 APIs & MCP tools ($0.002 Base USDC).`,
          queryParams: { q: "base usdc", maxPriceUsd: "0.01", limit: "5" },
          exampleOutput: { ok: true, totalLiveApis: LIVE_SUITE.length, matchedCount: 4, returnedCount: 4 },
        }),
      },
      {
        url: briefUrl,
        method: "GET",
        priceUsd: PRICING.stackBriefUsd,
        network: "eip155:8453",
        asset: BASE_USDC_ADDRESS,
        payTo: PAY_TO_ADDRESS,
        description: "Sovereign AI Stack ROI & rollout blueprint ($0.01 Base USDC).",
        paymentRequiredSample: buildPaymentRequiredBody({
          amountAtomic: PRICING.stackBriefAtomic,
          resourceUrl: briefUrl,
          description: "Sovereign AI Stack ROI & rollout blueprint ($0.01 Base USDC).",
        }),
      },
      {
        url: dossierUrl,
        method: "GET",
        priceUsd: PRICING.fullDossierUsd,
        network: "eip155:8453",
        asset: BASE_USDC_ADDRESS,
        payTo: PAY_TO_ADDRESS,
        description:
          "Composite 4-probe production readiness & counterparty risk dossier: live DNS/SPF/DMARC, TLS expiry, /.env & /.git exposure, AI llms.txt/JSON-LD, and Stripe/Paddle compliance ($0.05 Base USDC).",
        paymentRequiredSample: buildPaymentRequiredBody({
          amountAtomic: PRICING.fullDossierAtomic,
          resourceUrl: dossierUrl,
          description:
            "Composite 4-probe production readiness & counterparty risk dossier ($0.05 Base USDC).",
          queryParams: { url: "https://example.com" },
          exampleOutput: { ok: true, overallScore: 92, grade: "A", riskLevel: "LOW", findingsCount: 1 },
        }),
      },
      {
        url: packUrl,
        method: "GET",
        priceUsd: PRICING.starterPackUsd,
        network: "eip155:8453",
        asset: BASE_USDC_ADDRESS,
        payTo: PAY_TO_ADDRESS,
        description: `All-${LIVE_SUITE.length} MCP Client Config + Sovereign AI Stack Starter Pack ($0.50 Base USDC).`,
        paymentRequiredSample: buildPaymentRequiredBody({
          amountAtomic: PRICING.starterPackAtomic,
          resourceUrl: packUrl,
          description: `All-${LIVE_SUITE.length} MCP Client Config + Sovereign AI Stack Starter Pack ($0.50 Base USDC).`,
        }),
      },
    ],
  };
}

export function buildOpenApiSpec(baseUrl) {
  return {
    openapi: "3.1.0",
    info: {
      title: `${SERVICE_NAME} API`,
      version: SERVICE_VERSION,
      description:
        "Catalog of 132 live x402/MCP tools, free AI stack fee & token leakage calculator, $0.50 agent MCP starter pack, and 5-chain USDC/USDT checkout for the $59 All-130-Kit Bundle.",
      "x-guidance":
        "Use FREE GET /api/catalog and POST /api/roi-calc first. Use PAID GET /api/stack-brief ($0.01 Base USDC) or GET /api/starter-pack ($0.50 Base USDC via x402).",
      contact: {
        name: "GeWenbo (gewenbo.eth)",
        url: PAYMENT_PORTAL,
      },
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: {
          operationId: "healthCheck",
          summary: "Service health check",
          security: [],
          responses: { "200": { description: "Healthy JSON payload" } },
        },
      },
      "/api/catalog": {
        get: {
          operationId: "getSovereignCatalog",
          summary: "Full catalog of 132 live x402/MCP tools and the $59 All-130-Kit Bundle",
          security: [],
          responses: { "200": { description: "Catalog JSON" } },
        },
      },
      "/api/roi-calc": {
        post: {
          operationId: "calculateStackRoi",
          summary: "Calculate monthly payment fee & LLM token leakage",
          security: [],
          responses: { "200": { description: "ROI calculation result" } },
        },
      },
      "/api/mcp-config": {
        get: {
          operationId: "getMcpClientConfig",
          summary: `Generate ready-to-paste Cursor / Claude Desktop / Claude Code MCP config for core or all ${LIVE_SUITE.length} servers`,
          security: [],
          parameters: [
            { name: "tools", in: "query", required: false, schema: { type: "string", default: "core" } },
            { name: "client", in: "query", required: false, schema: { type: "string", default: "cursor" } },
          ],
          responses: { "200": { description: "MCP client configuration JSON" } },
        },
      },
      "/api/download-sample": {
        get: {
          operationId: "downloadStarterSampleZip",
          summary: "Free runnable 6-file Sovereign AI Builder starter sample ZIP (0 external deps)",
          security: [],
          responses: { "200": { description: "ZIP archive (sovereign-ai-starter-sample-v1.0.zip)" } },
        },
      },
      "/api/sample/portfolio-route": {
        get: {
          operationId: "samplePortfolioRoute",
          summary: `Free preview of the ${LIVE_SUITE.length}-API account-free x402 v2 & MCP portfolio router`,
          security: [],
          parameters: [
            { name: "q", in: "query", required: false, schema: { type: "string", default: "base usdc" } },
            { name: "maxPriceUsd", in: "query", required: false, schema: { type: "number", default: 0.05 } },
            { name: "limit", in: "query", required: false, schema: { type: "integer", default: 3 } },
          ],
          responses: { "200": { description: "Sample matched x402/MCP routes JSON" } },
        },
      },
      "/api/portfolio-route": {
        get: {
          operationId: "routeSovereignPortfolioApis",
          summary: `Paid x402 router across all ${LIVE_SUITE.length} account-free x402 v2 APIs ($0.002 Base USDC)`,
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: String(PRICING.portfolioRouteUsd), currency: "USD" },
          },
          parameters: [
            { name: "q", in: "query", required: false, schema: { type: "string", default: "base usdc" } },
            { name: "maxPriceUsd", in: "query", required: false, schema: { type: "number", default: 0.05 } },
            { name: "limit", in: "query", required: false, schema: { type: "integer", default: 8 } },
          ],
          responses: {
            "200": { description: "Matched x402 v2 endpoints, OpenAPI, MCP URLs, and kit metadata JSON" },
            "402": { description: "x402 Payment Required challenge" },
          },
        },
      },
      "/api/stack-brief": {
        get: {
          operationId: "getPaidStackBrief",
          summary: "Paid x402 Sovereign AI Stack rollout blueprint ($0.01 Base USDC)",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: String(PRICING.stackBriefUsd), currency: "USD" },
          },
          parameters: [
            { name: "monthlyGmvUsd", in: "query", required: false, schema: { type: "number" } },
            { name: "monthlyInputTokensM", in: "query", required: false, schema: { type: "number" } },
            { name: "monthlyOutputTokensM", in: "query", required: false, schema: { type: "number" } },
            { name: "currentRail", in: "query", required: false, schema: { type: "string" } },
          ],
          responses: {
            "200": { description: "Rollout blueprint JSON" },
            "402": { description: "x402 Payment Required challenge" },
          },
        },
      },
      "/api/sample/full-dossier": {
        get: {
          operationId: "sampleProductionDossier",
          summary: "Free preview of the 4-probe composite production readiness & counterparty risk dossier",
          security: [],
          parameters: [
            { name: "url", in: "query", required: false, schema: { type: "string", default: "https://sovereign-ai.psyverse.fun" } },
          ],
          responses: { "200": { description: "Sample composite dossier JSON" } },
        },
      },
      "/api/full-dossier": {
        get: {
          operationId: "getCompositeProductionDossier",
          summary: "Paid x402 4-probe composite production readiness & counterparty risk dossier ($0.05 Base USDC)",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: String(PRICING.fullDossierUsd), currency: "USD" },
          },
          parameters: [
            { name: "url", in: "query", required: true, schema: { type: "string", format: "uri", example: "https://example.com" } },
          ],
          responses: {
            "200": { description: "Composite DNS/TLS/Security/AI/Compliance dossier JSON" },
            "400": { description: "Invalid or SSRF-blocked URL" },
            "402": { description: "x402 Payment Required challenge" },
          },
        },
      },
      "/api/starter-pack": {
        get: {
          operationId: "getPaidStarterPack",
          summary: "Paid x402 All-132 MCP Client Config + Starter Code Pack ($0.50 Base USDC)",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: String(PRICING.starterPackUsd), currency: "USD" },
          },
          parameters: [
            { name: "client", in: "query", required: false, schema: { type: "string", default: "cursor" } },
            { name: "tools", in: "query", required: false, schema: { type: "string", default: "all" } },
          ],
          responses: {
            "200": { description: `All-${LIVE_SUITE.length} MCP config & starter code pack JSON` },
            "402": { description: "x402 Payment Required challenge" },
          },
        },
      },
      "/api/verify-bundle-tx": {
        post: {
          operationId: "verifyBundleUsdcOrder",
          summary: "Verify 5-chain >= $59 USDC/USDT TX hash (or pass kitId for single $19/$29 kit) and issue instant ZIP download token",
          security: [],
          responses: { "200": { description: "Signed download token and ZIP URL" } },
        },
      },
      "/api/verify-kit-tx": {
        post: {
          operationId: "verifySingleKitUsdcOrder",
          summary: "Verify 5-chain >= $19/$29 USDC/USDT TX hash for one kitId and issue instant single-kit ZIP token",
          security: [],
          responses: { "200": { description: "Signed single-kit download token and ZIP URL" } },
        },
      },
      "/mcp": {
        post: {
          operationId: "mcpStreamableHttp",
          summary: "Streamable HTTP MCP JSON-RPC 2.0 endpoint",
          security: [],
          responses: { "200": { description: "JSON-RPC 2.0 response" } },
        },
      },
    },
  };
}

export function buildMcpDiscovery(baseUrl) {
  return {
    mcpVersion: "2024-11-05",
    name: SERVICE_NAME,
    serverId: "io.github.gewenbo01-debug/sovereign-ai-hub",
    version: SERVICE_VERSION,
    transport: "streamable-http",
    endpoint: `${baseUrl}/mcp`,
    openapi: `${baseUrl}/openapi.json`,
    x402: `${baseUrl}/.well-known/x402.json`,
    tools: ["list_sovereign_tools", "route_sovereign_apis", "calculate_stack_leakage", "audit_stack_brief", "get_production_dossier"],
  };
}

export function buildLlmsTxt(baseUrl) {
  const kitCount = LIVE_SUITE.filter((s) => Number(s.kitPriceUsd) > 0).length;
  return `# ${SERVICE_NAME}
> Unified storefront, ${LIVE_SUITE.length} interactive tool sandboxes (/tools/{id}), account-free x402 v2 portfolio router ($0.002), AI stack fee/token leakage calculator, $0.50 agent MCP starter pack, and $${PRICING.bundleUsd} All-${kitCount}-Kit Bundle checkout ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value) for indie AI builders.

## Key Links
- Storefront & Calculator: ${baseUrl}/
- Agent Onboarding Skill (Markdown): ${baseUrl}/skill.md
- API Catalog (RFC 9727): ${baseUrl}/.well-known/api-catalog
- Full Tool Catalog (JSON): ${baseUrl}/api/catalog
- Free Portfolio Router Sample (GET): ${baseUrl}/api/sample/portfolio-route?q=base+usdc
- Paid x402 ${LIVE_SUITE.length}-API Portfolio Router ($0.002 Base USDC): ${baseUrl}/api/portfolio-route
- Programmatic Tool Pages (${LIVE_SUITE.length} live sandboxes): ${baseUrl}/tools/schemapulse-x402 (see ${baseUrl}/sitemap.xml)
- 1-Click MCP Config Generator (GET): ${baseUrl}/api/mcp-config?tools=core&client=cursor
- Free Runnable 6-File Sample ZIP (GET): ${baseUrl}/api/download-sample
- Free ROI Calculator (POST): ${baseUrl}/api/roi-calc
- Paid x402 Stack Brief ($0.01 Base USDC): ${baseUrl}/api/stack-brief
- Free Composite Dossier Preview (GET): ${baseUrl}/api/sample/full-dossier
- Paid x402 Composite Production Dossier ($0.05 Base USDC): ${baseUrl}/api/full-dossier?url=https://example.com
- Paid x402 MCP Starter Pack ($0.50 Base USDC): ${baseUrl}/api/starter-pack
- A2A Agent Card: ${baseUrl}/.well-known/agent.json
- MCP Streamable HTTP: ${baseUrl}/mcp
- MCP Discovery: ${baseUrl}/.well-known/mcp.json
- MCP Server Card: ${baseUrl}/.well-known/mcp/server-card.json
- OpenAPI 3.1 Spec: ${baseUrl}/openapi.json
- x402 Discovery: ${baseUrl}/.well-known/x402.json
- Sitemap XML: ${baseUrl}/sitemap.xml
- Sovereign Payment Portal: ${PAYMENT_PORTAL}
`;
}

export function buildSkillMd(baseUrl) {
  const kitCount = LIVE_SUITE.filter((s) => Number(s.kitPriceUsd) > 0).length;
  return `---
name: sovereign-ai-hub
description: Discover, sample, and call ${LIVE_SUITE.length} account-free x402 v2 & MCP developer/security/data APIs via one router, or unlock ${kitCount} self-hosted kits ($${PRICING.starterBundleUsd} Starter / $${PRICING.bundleUsd} Bundle).
---

# Sovereign AI Builder Hub — Agent Onboarding Skill

> Zero-signup, zero-KYC, account-free access to **${LIVE_SUITE.length} live x402 v2 + Streamable HTTP MCP services** across Security, FinOps, DeFi, Public Records, and DevTools.

## 1. Free Instant Discovery (No Payment Required)

- **Catalog JSON:** \`GET ${baseUrl}/api/catalog\`
- **Free Portfolio Router Sample:** \`GET ${baseUrl}/api/sample/portfolio-route?q=base+usdc&limit=5\`
- **Free Stack ROI Calculator:** \`POST ${baseUrl}/api/roi-calc\` (\`{"monthlyGmvUsd":3000,"monthlyInputTokensM":50,"currentRail":"gumroad"}\`)
- **Free 1-Click MCP Client Config:** \`GET ${baseUrl}/api/mcp-config?tools=core&client=cursor\`
- **RFC 9727 API Catalog:** \`GET ${baseUrl}/.well-known/api-catalog\`
- **OpenAPI 3.1 Spec:** \`GET ${baseUrl}/openapi.json\`

## 2. Paid x402 Endpoints (Base Mainnet \`eip155:8453\` USDC)

1. **Portfolio Router (\`$${PRICING.portfolioRouteUsd}\`):** \`GET ${baseUrl}/api/portfolio-route?q=security&maxPriceUsd=0.01&limit=10\`
2. **AI Stack ROI & Rollout Brief (\`$${PRICING.stackBriefUsd}\`):** \`GET ${baseUrl}/api/stack-brief\`
3. **Composite Production Readiness & Counterparty Dossier (\`$${PRICING.fullDossierUsd.toFixed(2)}\`):** \`GET ${baseUrl}/api/full-dossier?url=https://example.com\` (free preview: \`GET ${baseUrl}/api/sample/full-dossier\`)
4. **All-${LIVE_SUITE.length} MCP Client Config Pack (\`$${PRICING.starterPackUsd.toFixed(2)}\`):** \`GET ${baseUrl}/api/starter-pack\`

Pay via standard x402 \`PAYMENT-SIGNATURE\` / \`X-PAYMENT\` header against the \`PAYMENT-REQUIRED\` response.

## 3. Streamable HTTP MCP & Local CLI

\`\`\`json
{
  "mcpServers": {
    "sovereign-ai-hub": {
      "url": "${baseUrl}/mcp"
    }
  }
}
\`\`\`

Or run locally via zero-dependency \`stdio\`:

\`\`\`bash
npx -y github:gewenbo01-debug/sovereign-ai-hub --stdio
\`\`\`

## 4. Self-Hosted Source Bundles (5-Chain USDC/USDT or PayPal)

- **$${PRICING.starterBundleUsd} Top-5 Starter Pack** ($${PRICING.starterBundleIndividualUsd} value): \`${baseUrl}/?tier=starter#bundle-checkout\`
- **$${PRICING.bundleUsd} All-${kitCount}-Kit Bundle** ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value, save $${PRICING.bundleSavingsUsd.toLocaleString("en-US")}): \`${baseUrl}/#bundle-checkout\`
- **Sovereign Payment Portal:** ${PAYMENT_PORTAL}
`;
}

export function buildApiCatalog(baseUrl) {
  return {
    linkset: [
      {
        anchor: `${baseUrl}/`,
        "service-desc": [{ href: `${baseUrl}/openapi.json`, type: "application/openapi+json" }],
        "service-doc": [{ href: `${baseUrl}/llms.txt`, type: "text/plain" }],
        "service-meta": [{ href: `${baseUrl}/.well-known/x402.json`, type: "application/json" }],
        "status": [{ href: `${baseUrl}/api/health`, type: "application/json" }],
        "describedby": [
          { href: `${baseUrl}/skill.md`, type: "text/markdown" },
          { href: `${baseUrl}/.well-known/mcp/server-card.json`, type: "application/json" },
          { href: `${baseUrl}/.well-known/agent-card.json`, type: "application/json" },
        ],
      },
    ],
  };
}

export function buildAgentCard(baseUrl) {
  return {
    name: SERVICE_NAME,
    description:
      "Unified Sovereign AI Builder Hub: 132 live x402/MCP diagnostic tools, free stack leakage & ROI calculator, $0.50 All-132 MCP starter pack, and $59 All-130-Kit Builder Bundle.",
    url: `${baseUrl}/api/stack-brief`,
    version: SERVICE_VERSION,
    provider: {
      organization: "Psyverse",
      url: "https://psyverse.fun",
    },
    documentationUrl: `${baseUrl}/llms.txt`,
    capabilities: {
      streaming: false,
      pushNotifications: false,
      extensions: [
        {
          uri: "https://github.com/google-agentic-commerce/a2a-x402/blob/main/spec/v0.1",
          description: "x402 v2 Base USDC micropayments",
          required: false,
        },
      ],
    },
    defaultInputModes: ["application/json", "text/plain"],
    defaultOutputModes: ["application/json"],
    skills: [
      {
        id: "calculate-stack-leakage",
        name: "AI Stack Fee & LLM Token Leakage Blueprint",
        description: "Compute monthly payment-rail fee drag, LLM token burn, and prioritized rollout blueprint via Base USDC x402.",
        tags: ["finops", "llm-routing", "x402", "payment-rails", "roi"],
        examples: ["monthlyGmvUsd=3000&monthlyInputTokensM=50&currentRail=gumroad"],
      },
      {
        id: "get-mcp-starter-pack",
        name: `All-${LIVE_SUITE.length} MCP Client Config Starter Pack`,
        description: `Retrieve a complete Cursor / Claude Desktop configuration bundle for all ${LIVE_SUITE.length} live Sovereign AI x402 MCP endpoints.`,
        tags: ["mcp", "cursor", "claude", "starter-pack"],
        examples: ["GET /api/starter-pack"],
      },
    ],
    payment: {
      protocol: "x402",
      priceUsd: PRICING.stackBriefUsd,
      network: "eip155:8453",
      asset: BASE_USDC_ADDRESS,
      payTo: PAY_TO_ADDRESS,
    },
  };
}

export function buildRobotsTxt(baseUrl) {
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}

export function buildSitemapXml(baseUrl) {
  const urls = [
    "/",
    ...GUIDE_PAGES.map((g) => `/guides/${g.slug}`),
    ...LIVE_SUITE.map((t) => `/tools/${t.id}`),
  ];
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${baseUrl}${u}</loc>
    <changefreq>weekly</changefreq>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}
