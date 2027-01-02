import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildFullCatalog, calculateStackRoi, routePortfolioApis } from "../src/catalog.js";
import { BASE_USDC_ADDRESS, EVM_PAYMENT_CHAINS, PAY_TO_ADDRESS, PRICING } from "../src/config.js";
import { assertSafePublicUrl, isPrivateOrReservedIp, runProductionDossier } from "../src/dossier.js";
import { routeRequest } from "../src/router.js";
import {
  buildSampleZipBuffer,
  buildSingleKitZipBuffer,
  buildStarterTop5ZipBuffer,
  buildZipBuffer,
  extractUsdcTransferToRecipient,
  issueBundleToken,
  issueKitToken,
  issueStarterToken,
  verifyBundleToken,
  verifyKitToken,
  verifyOnChainBundleOrder,
  verifyStarterToken,
} from "../src/txVerifier.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const TRANSFER_TOPIC = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";

function encodeAddrTopic(addr) {
  return "0x" + addr.toLowerCase().replace(/^0x/, "").padStart(64, "0");
}

function encodeUint256Hex(val) {
  return "0x" + BigInt(val).toString(16).padStart(64, "0");
}

async function runTests() {
  // 1. ROI calculator & catalog sanity
  const roi = calculateStackRoi({
    monthlyGmvUsd: 3000,
    avgTicketUsd: 29,
    monthlyInputTokensM: 50,
    monthlyOutputTokensM: 10,
    cacheHitRatio: 0.7,
    currentRail: "gumroad",
  });
  assert.ok(roi.paymentSavings.monthlySavedUsd > 300);
  assert.ok(roi.llmSavings.monthlySavedUsd > 150);
  assert.ok(roi.summary.paybackDays > 0 && roi.summary.paybackDays < 10);

  const cat = buildFullCatalog("https://sovereign-ai.psyverse.fun");
  assert.equal(cat.services.length, 136);
  assert.equal(cat.bundle.includedKits.length, 134);
  assert.equal(cat.bundle.priceUsd, 59);

  // 2. ZIP builder starts with PK header and includes all 8 kit folders
  const zip = buildZipBuffer();
  assert.equal(zip.subarray(0, 2).toString("utf8"), "PK");
  const zipText = zip.toString("utf8");
  assert.ok(zipText.includes("01-x402-mcp-launch-kit/x402-middleware.mjs"));
  assert.ok(zipText.includes("02-mcp-security-hardening-kit/mcp-sanitizer.mjs"));
  assert.ok(zipText.includes("03-tokenmargin-router-kit/cost-guard.mjs"));
  assert.ok(zipText.includes("04-payrail-sovereign-kit/usdc-tx-verifier.mjs"));
  assert.ok(zipText.includes("05-shipguard-hardening-kit/next-security-headers.mjs"));
  assert.ok(zipText.includes("06-geopulse-citation-kit/ci-geo-gate.mjs"));
  assert.ok(zipText.includes("07-policypulse-merchant-kit/compliance-gate-ci.mjs"));
  assert.ok(zipText.includes("08-skillguard-hardening-kit/skillguard-gate-ci.mjs"));
  assert.ok(zipText.includes("09-namescope-brand-kit/rdap-watch.mjs"));
  assert.ok(zipText.includes("10-depguard-supplychain-kit/depguard-audit.mjs"));
  assert.ok(zipText.includes("11-clauseradar-contract-vault/ci-contract-lint.mjs"));
  assert.ok(zipText.includes("13-saasstack-pseo-kit/pseo-router.mjs"));
  assert.ok(zipText.includes("14-mailpulse-deliverability-kit/spf-lookup-gate.mjs"));
  assert.ok(zipText.includes("16-invoicemint-billing-kit/pdf-writer.mjs"));
  assert.ok(zipText.includes("17-pricecraft-monetization-kit/ppp-middleware.mjs"));
  assert.ok(zipText.includes("18-filingpulse-edgar-kyb-kit/edgar-gleif-client.mjs"));
  assert.ok(zipText.includes("19-chargeback-defense-kit/ce3-dispute-check.mjs"));
  assert.ok(zipText.includes("20-taxnexus-compliance-kit/taxnexus-guard.mjs"));
  assert.ok(zipText.includes("21-leadpulse-enrichment-kit/leadpulse-probe.mjs"));
  assert.ok(zipText.includes("25-nichepulse-validation-kit/niche-opportunity-scorer.mjs"));
  assert.ok(zipText.includes("26-offerpulse-economics-kit/offerpulse-roas-guard.mjs"));
  assert.ok(zipText.includes("27-cloudpulse-infra-kit/cloudpulse-egress-guard.mjs"));
  assert.ok(zipText.includes("28-schemapulse-extraction-kit/schemapulse-table-jsonld.mjs"));
  assert.ok(zipText.includes("29-perppulse-quant-kit/funding-arb-scanner.mjs"));
  assert.ok(zipText.includes("32-triagepulse-kit/triage-clusterer.mjs"));
  assert.ok(zipText.includes("33-routerpulse-kit/openai-failover-guard.mjs"));
  assert.ok(zipText.includes("34-promptgate-firewall-kit/promptgate-sanitizer.mjs"));
  assert.ok(zipText.includes("35-marketpulse-quant-kit/marketpulse-feed.mjs"));
  assert.ok(zipText.includes("36-steampulse-indie-intel-kit/steampulse-client.mjs"));
  assert.ok(zipText.includes("37-bountypulse-hunter-kit/bountypulse-filter.mjs"));
  assert.ok(zipText.includes("38-receiptproof-verifier-kit/receiptproof-verifier.mjs"));
  assert.ok(zipText.includes("39-consentpulse-gdpr-kit/consent-gate.mjs"));
  assert.ok(zipText.includes("40-arxivpulse-rag-kit/arxiv-rag-compiler.mjs"));
  assert.ok(zipText.includes("41-contextdiet-compressor-kit/contextdiet-compressor.mjs"));
  assert.ok(zipText.includes("42-canaryhook-trust-webhook-kit/canaryhook-guard.mjs"));
  assert.ok(zipText.includes("43-gaspulse-rpc-guard-kit/gaspulse-guard.mjs"));
  assert.ok(zipText.includes("44-solpulse-rpc-guard-kit/solpulse-guard.mjs"));
  assert.ok(zipText.includes("45-entitypulse-kyb-guard-kit/entitypulse-guard.mjs"));
  assert.ok(zipText.includes("46-ippulse-fraud-shield-kit/ippulse-cidr-guard.mjs"));
  assert.ok(zipText.includes("47-placepulse-geo-kit/placepulse-haversine.mjs"));
  assert.ok(zipText.includes("48-coinchart-quant-kit/coinchart-quant.mjs"));
  assert.ok(zipText.includes("49-swappulse-dex-kit/swappulse-dex.mjs"));
  assert.ok(zipText.includes("50-quantpulse-signal-kit/quantpulse-signal.mjs"));
  assert.ok(zipText.includes("51-bridgepulse-router-kit/bridgepulse-router.mjs"));
  assert.ok(zipText.includes("52-sanctionpulse-compliance-kit/sanctionpulse-gate.mjs"));
  assert.ok(zipText.includes("53-modelpulse-ops-kit/modelpulse-vram-audit.mjs"));
  assert.ok(zipText.includes("54-solswap-jupiter-kit/solswap-jupiter-guard.mjs"));
  assert.ok(zipText.includes("55-a2apulse-preflight-kit/a2apulse-guard.mjs"));
  assert.ok(zipText.includes("56-appstorepulse-aso-kit/appstore-pain-miner.mjs"));
  assert.ok(zipText.includes("57-tonpulse-ton-guard-kit/tonpulse-guard.mjs"));
  assert.ok(zipText.includes("58-searchpulse-agent-search-kit/searchpulse-web.mjs"));
  assert.ok(zipText.includes("59-whalepulse-smart-money-kit/whalepulse-v2.mjs"));
  assert.ok(zipText.includes("60-fundpulse-13f-kit/fundpulse-13f.mjs"));
  assert.ok(zipText.includes("61-hazardpulse-geo-kit/hazardpulse-geo.mjs"));
  assert.ok(zipText.includes("62-weatherpulse-climate-kit/weatherpulse-ops.mjs"));
  assert.ok(zipText.includes("63-calendarpulse-settlement-kit/calendarpulse-ops.mjs"));
  assert.ok(zipText.includes("64-fxpulse-treasury-kit/fxpulse-treasury.mjs"));
  assert.ok(zipText.includes("65-brasilpulse-kyb-kit/brasilpulse-kyb.mjs"));
  assert.ok(zipText.includes("66-chinapulse-data-kit/chinapulse-kyb.mjs"));
  assert.ok(zipText.includes("67-medpulse-data-kit/medpulse-npi.mjs"));
  assert.ok(zipText.includes("68-govpulse-govcon-kit/govpulse-contracts.mjs"));
  assert.ok(zipText.includes("69-kalshipulse-quant-kit/kalshipulse-orderbook.mjs"));
  assert.ok(zipText.includes("70-vatpulse-compliance-kit/vatpulse-vies-iban.mjs"));
  assert.ok(zipText.includes("71-cvepulse-secops-kit/cvepulse-kev-epss.mjs"));
  assert.ok(zipText.includes("72-tariffpulse-customs-kit/tariffpulse-hts-duty.mjs"));
  assert.ok(zipText.includes("73-docpulse-document-kit/docpulse-ooxml-pdf.mjs"));
  assert.ok(zipText.includes("74-sprintpulse-ops-kit/sprintpulse-ops.mjs"));
  assert.ok(zipText.includes("75-statementpulse-ledger-kit/statementpulse-ledger.mjs"));
  assert.ok(zipText.includes("76-basesignal-defi-kit/basesignal-defi.mjs"));
  assert.ok(zipText.includes("77-replaypulse-idempotency-kit/replaypulse-auditor.mjs"));
  assert.ok(zipText.includes("80-tlsguard-hardening-kit/tlsguard-auditor.mjs"));
  assert.ok(zipText.includes("81-bashguard-policy-kit/bashguard-firewall.mjs"));
  assert.ok(zipText.includes("82-sqlguard-hardening-kit/sqlguard-firewall.mjs"));
  assert.ok(zipText.includes("83-actionguard-ci-hardening-kit/actionguard-auditor.mjs"));
  assert.ok(zipText.includes("84-dockerguard-container-kit/dockerguard-auditor.mjs"));
  assert.ok(zipText.includes("85-kubeguard-k8s-kit/kubeguard-auditor.mjs"));
  assert.ok(zipText.includes("86-terraguard-iac-kit/terraguard-auditor.mjs"));
  assert.ok(zipText.includes("87-authguard-auth-kit/authguard-auditor.mjs"));
  assert.ok(zipText.includes("88-openapiguard-openapi-kit/openapiguard-auditor.mjs"));
  assert.ok(zipText.includes("89-edgeguard-proxy-kit/edgeguard-auditor.mjs"));
  assert.ok(zipText.includes("90-spendguard-wallet-kit/spendguard-auditor.mjs"));
  assert.ok(zipText.includes("91-graphguard-graphql-kit/graphguard-auditor.mjs"));
  assert.ok(zipText.includes("92-ragguard-rag-kit/ragguard-auditor.mjs"));
  assert.ok(zipText.includes("93-webhookguard-webhook-kit/webhookguard-auditor.mjs"));
  assert.ok(zipText.includes("94-browserguard-browser-kit/browserguard-auditor.mjs"));
  assert.ok(zipText.includes("95-memoryguard-memory-kit/memoryguard-auditor.mjs"));
  assert.ok(zipText.includes("96-sandboxguard-sandbox-kit/sandboxguard-auditor.mjs"));
  assert.ok(zipText.includes("97-logguard-telemetry-kit/logguard-redactor.mjs"));
  assert.ok(zipText.includes("98-uploadguard-upload-kit/uploadguard-firewall.mjs"));
  assert.ok(zipText.includes("100-evalgate-regression-kit/evalgate-firewall.mjs"));
  assert.ok(zipText.includes("101-envguard-secret-kit/envguard-firewall.mjs"));
  assert.ok(zipText.includes("102-licensemint-licensing-kit/licensemint-ed25519.mjs"));
  assert.ok(zipText.includes("103-flagmint-rollout-kit/flagmint-core.mjs"));
  assert.ok(zipText.includes("78-truncguard-ci-kit/truncguard-auditor.mjs"));

  // 2b. Free starter sample ZIP contains 6 runnable files
  const sampleZip = buildSampleZipBuffer();
  assert.equal(sampleZip.subarray(0, 2).toString("utf8"), "PK");
  const sampleText = sampleZip.toString("utf8");
  assert.ok(sampleText.includes("README-SAMPLE.md"));
  assert.ok(sampleText.includes(".cursor/mcp.json"));
  assert.ok(sampleText.includes("verify-sample.mjs"));
  assert.ok(sampleText.includes("01-x402-mcp-launch-kit/x402-middleware.mjs"));
  assert.ok(sampleText.includes("02-mcp-security-hardening-kit/mcp-sanitizer.mjs"));
  assert.ok(sampleText.includes("03-tokenmargin-router-kit/cost-guard.mjs"));

  // 3. HMAC token verify & tamper check
  const tok = issueBundleToken({
    payer: "0x1111111111111111111111111111111111111111",
    chain: "base",
    txHash: "0x" + "a".repeat(64),
    amountUsdc: 59,
  });
  assert.equal(verifyBundleToken(tok).valid, true);
  assert.equal(verifyBundleToken(tok + "tamper").valid, false);

  // 4. ERC-20 USDC Transfer log verification (pass >= $59, reject < $59)
  const goodReceipt = {
    status: "0x1",
    logs: [
      {
        address: BASE_USDC_ADDRESS,
        topics: [
          TRANSFER_TOPIC,
          encodeAddrTopic("0x1111111111111111111111111111111111111111"),
          encodeAddrTopic(PAY_TO_ADDRESS),
        ],
        data: encodeUint256Hex(59_000_000n),
      },
    ],
  };
  const parsedOk = extractUsdcTransferToRecipient(goodReceipt, BASE_USDC_ADDRESS, PAY_TO_ADDRESS);
  assert.equal(parsedOk.matched, true);
  assert.equal(parsedOk.amountUsdc, 59);

  const mockOrderOk = await verifyOnChainBundleOrder({
    chain: "base",
    txHash: "0x" + "b".repeat(64),
    minUsdc: PRICING.bundleUsd,
    rpcGetReceipt: async () => goodReceipt,
  });
  assert.equal(mockOrderOk.ok, true);
  assert.ok(mockOrderOk.downloadUrl.includes("token=SOVEREIGN-BUNDLE."));

  const lowReceipt = {
    status: "0x1",
    logs: [
      {
        address: BASE_USDC_ADDRESS,
        topics: [
          TRANSFER_TOPIC,
          encodeAddrTopic("0x1111111111111111111111111111111111111111"),
          encodeAddrTopic(PAY_TO_ADDRESS),
        ],
        data: encodeUint256Hex(29_000_000n),
      },
    ],
  };
  const mockOrderLow = await verifyOnChainBundleOrder({
    chain: "base",
    txHash: "0x" + "c".repeat(64),
    minUsdc: PRICING.bundleUsd,
    rpcGetReceipt: async () => lowReceipt,
  });
  assert.equal(mockOrderLow.ok, false);
  assert.equal(mockOrderLow.reason, "insufficient_usdc_amount");

  // 4b. Multi-chain Arbitrum USDT & Optimism USDC verification
  const arbUsdtReceipt = {
    status: "0x1",
    logs: [
      {
        address: EVM_PAYMENT_CHAINS.arbitrum.tokens.USDT,
        topics: [
          TRANSFER_TOPIC,
          encodeAddrTopic("0x2222222222222222222222222222222222222222"),
          encodeAddrTopic(PAY_TO_ADDRESS),
        ],
        data: encodeUint256Hex(59_000_000n),
      },
    ],
  };
  const arbOrder = await verifyOnChainBundleOrder({
    chain: "arbitrum",
    txHash: "0x" + "d".repeat(64),
    minUsdc: PRICING.bundleUsd,
    rpcGetReceipt: async () => arbUsdtReceipt,
  });
  assert.equal(arbOrder.ok, true);
  assert.equal(arbOrder.tokenSymbol, "USDT");
  assert.equal(arbOrder.chain, "Arbitrum One");

  // 5. Full HTTP router tests
  const server = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const home = await fetch(`${baseUrl}/`);
    assert.equal(home.status, 200);
    const homeHtml = await home.text();
    assert.ok(homeHtml.includes("Sovereign AI Builder All-134-Kit Bundle"));
    assert.ok(homeHtml.includes("/skill.md"));
    assert.ok(homeHtml.includes("/.well-known/api-catalog"));
    assert.ok(homeHtml.includes("mcpConfigOut"));
    assert.ok(homeHtml.includes("1v1 Architecture Setup"));
    assert.ok(homeHtml.includes("/api/download-sample"));

    const skillRes = await fetch(`${baseUrl}/skill.md`);
    assert.equal(skillRes.status, 200);
    assert.ok(skillRes.headers.get("content-type").includes("text/markdown"));
    const skillText = await skillRes.text();
    assert.ok(skillText.includes("/api/portfolio-route"));
    assert.ok(skillText.includes("136"));

    const apiCatRes = await fetch(`${baseUrl}/.well-known/api-catalog`);
    assert.equal(apiCatRes.status, 200);
    assert.ok(apiCatRes.headers.get("content-type").includes("application/linkset+json"));
    const apiCatJson = await apiCatRes.json();
    assert.ok(Array.isArray(apiCatJson.linkset) && apiCatJson.linkset.length === 1);

    const mcpCardRes = await fetch(`${baseUrl}/.well-known/mcp/server-card.json`);
    assert.equal(mcpCardRes.status, 200);

    const mcpDiscovery = await fetch(`${baseUrl}/.well-known/mcp.json`);
    assert.equal(mcpDiscovery.status, 200);
    const mcpDoc = await mcpDiscovery.json();
    assert.equal(mcpDoc.transport, "streamable-http");

    const agentCardRes = await fetch(`${baseUrl}/.well-known/agent.json`);
    assert.equal(agentCardRes.status, 200);
    const agentCard = await agentCardRes.json();
    assert.equal(agentCard.payment.protocol, "x402");
    assert.ok(agentCard.capabilities.extensions[0].uri.includes("a2a-x402"));

    const agentCardAlias = await fetch(`${baseUrl}/.well-known/agent-card.json`);
    assert.equal(agentCardAlias.status, 200);

    const mcpCfgCore = await fetch(`${baseUrl}/api/mcp-config?tools=core&client=cursor`);
    assert.equal(mcpCfgCore.status, 200);
    const mcpCfgCoreJson = await mcpCfgCore.json();
    assert.equal(mcpCfgCoreJson.serverCount, 7);

    const mcpCfgAll = await fetch(`${baseUrl}/api/mcp-config?tools=all&client=claude_code`);
    assert.equal(mcpCfgAll.status, 200);
    const mcpCfgAllJson = await mcpCfgAll.json();
    assert.equal(mcpCfgAllJson.serverCount, 137);

    const headHome = await fetch(`${baseUrl}/`, { method: "HEAD" });
    assert.equal(headHome.status, 200);

    const headSitemap = await fetch(`${baseUrl}/sitemap.xml`, { method: "HEAD" });
    assert.equal(headSitemap.status, 200);

    const manifestRes = await fetch(`${baseUrl}/api/bundle-manifest`);
    assert.equal(manifestRes.status, 200);
    const manifestJson = await manifestRes.json();
    assert.ok(manifestJson.totalFiles >= 8);
    assert.ok(manifestJson.totalLines > 50);

    const brief402 = await fetch(`${baseUrl}/api/stack-brief`);
    assert.equal(brief402.status, 402);

    const briefPost402 = await fetch(`${baseUrl}/api/stack-brief`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ monthlyGmvUsd: 3000 }),
    });
    assert.equal(briefPost402.status, 402);
    assert.ok(brief402.headers.get("payment-required"));
    assert.ok((brief402.headers.get("access-control-expose-headers") || "").includes("PAYMENT-RESPONSE"));
    const body402 = await brief402.json();
    assert.equal(body402.x402Version, 2);
    assert.equal(body402.accepts[0].payTo, PAY_TO_ADDRESS);
    assert.ok(body402.human_fallback.note.includes("$2,746 value, save $2,687"));

    // Portfolio router (API Acre style aggregate discovery)
    const routedLocal = routePortfolioApis({ q: "base usdc", maxPriceUsd: 0.01, limit: 5 });
    assert.equal(routedLocal.totalLiveApis, 136);
    assert.ok(routedLocal.matchedCount >= 3);
    assert.ok(routedLocal.routes.every((r) => r.paidPriceUsd <= 0.01));

    const sampleRouteRes = await fetch(`${baseUrl}/api/sample/portfolio-route?q=receipt`);
    assert.equal(sampleRouteRes.status, 200);
    const sampleRouteJson = await sampleRouteRes.json();
    assert.equal(sampleRouteJson.sample, true);
    assert.ok(sampleRouteJson.routes.some((r) => r.id === "receiptproof-x402"));

    const route402 = await fetch(`${baseUrl}/api/portfolio-route?q=base+usdc`);
    assert.equal(route402.status, 402);
    assert.ok(route402.headers.get("payment-required"));
    const route402Json = await route402.json();
    assert.equal(route402Json.accepts[0].amount, "2000");

    const routePost402 = await fetch(`${baseUrl}/api/portfolio-route`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: "weather", limit: 3 }),
    });
    assert.equal(routePost402.status, 402);

    // Programmatic SEO tool sandbox pages & sitemap
    const toolPageRes = await fetch(`${baseUrl}/tools/mcp-shield-x402`);
    assert.equal(toolPageRes.status, 200);
    const toolPageHtml = await toolPageRes.text();
    assert.ok(toolPageHtml.includes("SoftwareApplication"));
    assert.ok(toolPageHtml.includes("FAQPage"));
    assert.ok(toolPageHtml.includes("02-mcp-security-hardening-kit/mcp-sanitizer.mjs"));
    assert.ok(toolPageHtml.includes("dashboard.psyverse.fun/tracker.js"));
    assert.ok(toolPageHtml.includes("/api/download-sample"));

    const toolHeadRes = await fetch(`${baseUrl}/tools/schemapulse-x402`, { method: "HEAD" });
    assert.equal(toolHeadRes.status, 200);

    const toolMissingRes = await fetch(`${baseUrl}/tools/nonexistent-tool`);
    assert.equal(toolMissingRes.status, 404);

    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    const sitemapXml = await sitemapRes.text();
    assert.ok(sitemapXml.includes("/tools/schemapulse-x402"));
    assert.ok(sitemapXml.includes("/tools/chainpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/errorpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/asc-config-x402"));
    assert.ok(sitemapXml.includes("/tools/triagepulse-x402"));
    assert.ok(sitemapXml.includes("/tools/routerpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/promptgate-x402"));
    assert.ok(sitemapXml.includes("/tools/marketpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/steampulse-x402"));
    assert.ok(sitemapXml.includes("/tools/receiptproof-x402"));
    assert.ok(sitemapXml.includes("/tools/consentpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/arxivpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/contextdiet-x402"));
    assert.ok(sitemapXml.includes("/tools/canaryhook-x402"));
    assert.ok(sitemapXml.includes("/tools/gaspulse-x402"));
    assert.ok(sitemapXml.includes("/tools/solpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/entitypulse-x402"));
    assert.ok(sitemapXml.includes("/tools/ippulse-x402"));
    assert.ok(sitemapXml.includes("/tools/placepulse-x402"));
    assert.ok(sitemapXml.includes("/tools/coinchart-x402"));
    assert.ok(sitemapXml.includes("/tools/swappulse-x402"));
    assert.ok(sitemapXml.includes("/tools/quantpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/bridgepulse-x402"));
    assert.ok(sitemapXml.includes("/tools/sanctionpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/modelpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/solswap-x402"));
    assert.ok(sitemapXml.includes("/tools/a2apulse-x402"));
    assert.ok(sitemapXml.includes("/tools/appstorepulse-x402"));
    assert.ok(sitemapXml.includes("/tools/tonpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/searchpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/whalepulse-x402"));
    assert.ok(sitemapXml.includes("/tools/fundpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/hazardpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/weatherpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/calendarpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/fxpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/brasilpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/chinapulse-x402"));
    assert.ok(sitemapXml.includes("/tools/medpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/govpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/kalshipulse-x402"));
    assert.ok(sitemapXml.includes("/tools/vatpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/cvepulse-x402"));
    assert.ok(sitemapXml.includes("/tools/tariffpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/docpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/sprintpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/statementpulse-x402"));
    assert.ok(sitemapXml.includes("/tools/basesignal-x402"));
    assert.ok(sitemapXml.includes("/tools/replaypulse-x402"));
    assert.ok(sitemapXml.includes("/tools/truncguard-x402"));
    assert.ok(sitemapXml.includes("/tools/cronguard-x402"));
    assert.ok(sitemapXml.includes("/tools/tlsguard-x402"));
    assert.ok(sitemapXml.includes("/tools/bashguard-x402"));
    assert.ok(sitemapXml.includes("/tools/sqlguard-x402"));
    assert.ok(sitemapXml.includes("/tools/actionguard-x402"));
    assert.ok(sitemapXml.includes("/tools/dockerguard-x402"));
    assert.ok(sitemapXml.includes("/tools/kubeguard-x402"));
    assert.ok(sitemapXml.includes("/tools/terraguard-x402"));
    assert.ok(sitemapXml.includes("/tools/authguard-x402"));
    assert.ok(sitemapXml.includes("/tools/openapiguard-x402"));
    assert.ok(sitemapXml.includes("/tools/edgeguard-x402"));
    assert.ok(sitemapXml.includes("/tools/spendguard-x402"));
    assert.ok(sitemapXml.includes("/tools/graphguard-x402"));
    assert.ok(sitemapXml.includes("/tools/ragguard-x402"));
    assert.ok(sitemapXml.includes("/tools/webhookguard-x402"));
    assert.ok(sitemapXml.includes("/tools/browserguard-x402"));
    assert.ok(sitemapXml.includes("/tools/memoryguard-x402"));
    assert.ok(sitemapXml.includes("/tools/sandboxguard-x402"));
    assert.ok(sitemapXml.includes("/tools/logguard-x402"));
    assert.ok(sitemapXml.includes("/tools/uploadguard-x402"));
    assert.ok(sitemapXml.includes("/tools/evalgate-x402"));
    assert.ok(sitemapXml.includes("/tools/envguard-x402"));
    assert.ok(sitemapXml.includes("/tools/licensemint-x402"));
    assert.ok(sitemapXml.includes("/tools/flagmint-x402"));
    assert.ok(sitemapXml.includes("/tools/auditmint-x402"));
    assert.ok(sitemapXml.includes("/tools/cachemint-x402"));
    assert.ok(sitemapXml.includes("/tools/quotamint-x402"));
    assert.ok(sitemapXml.includes("/tools/kernelguard-x402"));
    assert.ok(sitemapXml.includes("/tools/rlsguard-x402"));
    assert.ok(sitemapXml.includes("/tools/planmint-x402"));
    assert.ok(sitemapXml.includes("/tools/tccguard-x402"));
    assert.ok(sitemapXml.includes("/tools/deskmint-x402"));
    assert.ok(sitemapXml.includes("/tools/turnguard-x402"));
    assert.ok(sitemapXml.includes("/tools/probeguard-x402"));
    assert.ok(sitemapXml.includes("/tools/repoguard-x402"));
    assert.ok(sitemapXml.includes("/tools/perfguard-x402"));
    assert.ok(sitemapXml.includes("/tools/modeguard-x402"));
    assert.ok(sitemapXml.includes("/tools/localguard-x402"));
    assert.ok(sitemapXml.includes("/tools/travismint-x402"));
    assert.ok(sitemapXml.includes("/tools/macinfer-x402"));
    assert.ok(sitemapXml.includes("/tools/beaconguard-x402"));
    assert.ok(sitemapXml.includes("/tools/tagguard-x402"));
    assert.ok(sitemapXml.includes("/tools/pqcguard-x402"));
    assert.ok(sitemapXml.includes("/tools/linkguard-x402"));
    assert.ok(sitemapXml.includes("/tools/zoneguard-x402"));
    assert.ok(sitemapXml.includes("/tools/termguard-x402"));
    assert.ok(sitemapXml.includes("/tools/streamguard-x402"));
    assert.ok(sitemapXml.includes("/tools/rscguard-x402"));
    assert.ok(sitemapXml.includes("/tools/migratemint-x402"));
    assert.ok(sitemapXml.includes("/tools/scopemint-x402"));
    assert.ok(sitemapXml.includes("/tools/stageguard-x402"));
    assert.ok(sitemapXml.includes("/tools/polycluster-x402"));
    assert.ok(sitemapXml.includes("/tools/meshguard-x402"));
    assert.equal((sitemapXml.match(/<url>/g) || []).length, 142);
    assert.ok(sitemapXml.includes("/guides/sentry-alternative-2kb-error-collector"));
    assert.ok(sitemapXml.includes("/guides/app-store-connect-iap-automation"));

    const sentryGuideRes = await fetch(`${baseUrl}/guides/sentry-alternative-2kb-error-collector`);
    assert.equal(sentryGuideRes.status, 200);
    const ascGuideRes = await fetch(`${baseUrl}/guides/app-store-connect-iap-automation`);
    assert.equal(ascGuideRes.status, 200);

    const starter402 = await fetch(`${baseUrl}/api/starter-pack`);
    assert.equal(starter402.status, 402);
    assert.ok(starter402.headers.get("payment-required"));

    const dlBlocked = await fetch(`${baseUrl}/api/download-bundle?token=bad`);
    assert.equal(dlBlocked.status, 403);

    const dlOk = await fetch(`${baseUrl}/api/download-bundle?token=${encodeURIComponent(tok)}`);
    assert.equal(dlOk.status, 200);
    const dlBuf = Buffer.from(await dlOk.arrayBuffer());
    assert.equal(dlBuf.subarray(0, 2).toString("utf8"), "PK");

    const sampleRes = await fetch(`${baseUrl}/api/download-sample`);
    assert.equal(sampleRes.status, 200);
    assert.equal(sampleRes.headers.get("content-type"), "application/zip");
    const sampleBuf = Buffer.from(await sampleRes.arrayBuffer());
    assert.equal(sampleBuf.subarray(0, 2).toString("utf8"), "PK");

    const sampleHead = await fetch(`${baseUrl}/api/download-sample`, { method: "HEAD" });
    assert.equal(sampleHead.status, 200);

    const sampleAlias = await fetch(`${baseUrl}/sample`);
    assert.equal(sampleAlias.status, 200);

    // Single-kit $19/$29 verification & isolated ZIP download
    const kitZip = buildSingleKitZipBuffer("mcp-shield-x402");
    assert.equal(kitZip.subarray(0, 2).toString("utf8"), "PK");
    assert.ok(kitZip.toString("utf8").includes("02-mcp-security-hardening-kit/mcp-sanitizer.mjs"));
    assert.ok(!kitZip.toString("utf8").includes("28-schemapulse-extraction-kit/schemapulse-table-jsonld.mjs"));

    const kitTok = issueKitToken({
      payer: "0x1111111111111111111111111111111111111111",
      chain: "base",
      txHash: "0x" + "e".repeat(64),
      amountUsdc: 29,
      kitId: "mcp-shield-x402",
    });
    assert.equal(verifyKitToken(kitTok, "mcp-shield-x402").valid, true);
    assert.equal(verifyKitToken(kitTok, "schemapulse-x402").valid, false);

    const kitOrderOk = await verifyOnChainBundleOrder({
      chain: "base",
      txHash: "0x" + "f".repeat(64),
      kitId: "mcp-shield-x402",
      rpcGetReceipt: async () => lowReceipt, // $29 USDC matches mcp-shield-x402 ($29 kit)
    });
    assert.equal(kitOrderOk.ok, true);
    assert.ok(kitOrderOk.downloadUrl.includes("/api/download-kit?kit=mcp-shield-x402"));

    const kitDlBlocked = await fetch(`${baseUrl}/api/download-kit?kit=schemapulse-x402&token=${encodeURIComponent(kitTok)}`);
    assert.equal(kitDlBlocked.status, 403);
    const kitDlOk = await fetch(`${baseUrl}/api/download-kit?kit=mcp-shield-x402&token=${encodeURIComponent(kitTok)}`);
    assert.equal(kitDlOk.status, 200);
    const kitDlBuf = Buffer.from(await kitDlOk.arrayBuffer());
    assert.equal(kitDlBuf.subarray(0, 2).toString("utf8"), "PK");
    assert.ok(toolPageHtml.includes("/api/verify-kit-tx"));
    assert.ok(homeHtml.includes("toggleLang()"));
    assert.ok(homeHtml.includes("Top-5 Starter Pack ($9"));
    assert.ok(homeHtml.includes("/api/verify-starter-tx"));

    // $9 Top-5 Starter Pack verification & ZIP download
    const top5Zip = buildStarterTop5ZipBuffer();
    assert.equal(top5Zip.subarray(0, 2).toString("utf8"), "PK");
    const top5Text = top5Zip.toString("utf8");
    assert.ok(top5Text.includes("STARTER-TOP5-README.md"));
    assert.ok(top5Text.includes("106-cachemint-prefix-kit/cachemint-core.mjs"));
    assert.ok(top5Text.includes("03-tokenmargin-router-kit/cost-guard.mjs"));
    assert.ok(top5Text.includes("04-payrail-sovereign-kit/usdc-tx-verifier.mjs"));
    assert.ok(top5Text.includes("05-shipguard-hardening-kit/next-security-headers.mjs"));
    assert.ok(top5Text.includes("08-skillguard-hardening-kit/skillguard-gate-ci.mjs"));
    assert.ok(!top5Text.includes("28-schemapulse-extraction-kit/schemapulse-table-jsonld.mjs"));

    const starterTok = issueStarterToken({
      payer: "0x1111111111111111111111111111111111111111",
      chain: "base",
      txHash: "0x" + "7".repeat(64),
      amountUsdc: 9,
    });
    assert.equal(verifyStarterToken(starterTok).valid, true);
    assert.equal(verifyBundleToken(starterTok).valid, false);

    const starterReceipt9 = {
      status: "0x1",
      logs: [
        {
          address: BASE_USDC_ADDRESS,
          topics: [
            TRANSFER_TOPIC,
            encodeAddrTopic("0x1111111111111111111111111111111111111111"),
            encodeAddrTopic(PAY_TO_ADDRESS),
          ],
          data: encodeUint256Hex(9_000_000n),
        },
      ],
    };
    const starterOrderOk = await verifyOnChainBundleOrder({
      chain: "base",
      txHash: "0x" + "8".repeat(64),
      starterPack: true,
      rpcGetReceipt: async () => starterReceipt9,
    });
    assert.equal(starterOrderOk.ok, true);
    assert.equal(starterOrderOk.sku, "SOVEREIGN-STARTER-V1");
    assert.ok(starterOrderOk.downloadUrl.includes("/api/download-starter?token=SOVEREIGN-STARTER."));

    const starterDlBlocked = await fetch(`${baseUrl}/api/download-starter?token=bad`);
    assert.equal(starterDlBlocked.status, 403);
    const starterDlOk = await fetch(`${baseUrl}/api/download-starter?token=${encodeURIComponent(starterTok)}`);
    assert.equal(starterDlOk.status, 200);
    const starterDlBuf = Buffer.from(await starterDlOk.arrayBuffer());
    assert.equal(starterDlBuf.subarray(0, 2).toString("utf8"), "PK");

    const licenseVerifyStarter = await fetch(`${baseUrl}/api/verify-license`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: starterTok }),
    });
    assert.equal(licenseVerifyStarter.status, 200);
    const licenseVerifyJson = await licenseVerifyStarter.json();
    assert.equal(licenseVerifyJson.valid, true);
    assert.equal(licenseVerifyJson.payload.sku, "SOVEREIGN-STARTER-V1");

    const mcpInit = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 100,
        method: "initialize",
        params: { protocolVersion: "2026-07-28" },
      }),
    });
    assert.equal(mcpInit.status, 200);
    const mcpInitJson = await mcpInit.json();
    assert.equal(mcpInitJson.result.protocolVersion, "2026-07-28");
    assert.equal(mcpInitJson.result.serverInfo.title, "Sovereign AI Builder Hub");
    assert.ok(mcpInitJson.result.instructions.length > 20);

    const mcpList = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });
    assert.equal(mcpList.status, 200);
    const mcpJson = await mcpList.json();
    assert.equal(mcpJson.result.tools.length, 5);
    assert.equal(mcpJson.result.tools[0].annotations.readOnlyHint, true);
    assert.equal(mcpJson.result.tools[1].name, "route_sovereign_apis");
    assert.equal(mcpJson.result.tools[1].annotations.readOnlyHint, true);
    assert.equal(mcpJson.result.tools[4].name, "get_production_dossier");
    assert.equal(mcpJson.result.tools[4].annotations.readOnlyHint, true);
    assert.equal(mcpJson.result.tools[4].annotations.openWorldHint, true);
    assert.ok(mcpJson.result.tools[0].description.includes("136 live Sovereign AI Builder tools"));
    assert.ok(mcpJson.result.tools[0].description.includes("All-134-Kit Bundle"));
    assert.ok(!mcpJson.result.tools[0].description.includes("All-5-Kit"));

    // Composite Production Dossier ($0.05 Base USDC) tests: sample, 402-first, SSRF block, MCP 402/SSRF
    const sampleDossierRes = await fetch(`${baseUrl}/api/sample/full-dossier?url=https://example.com`);
    assert.equal(sampleDossierRes.status, 200);
    const sampleDossierJson = await sampleDossierRes.json();
    assert.equal(sampleDossierJson.sample, true);
    assert.equal(sampleDossierJson.paidPriceUsd, 0.05);

    const dossier402Res = await fetch(`${baseUrl}/api/full-dossier`);
    assert.equal(dossier402Res.status, 402);
    assert.ok(dossier402Res.headers.get("payment-required"));
    const dossier402Json = await dossier402Res.json();
    assert.equal(dossier402Json.accepts[0].amount, "50000");

    const dossierSsrfRes = await fetch(`${baseUrl}/api/full-dossier?url=http://127.0.0.1:8080/admin`);
    assert.equal(dossierSsrfRes.status, 400);
    const dossierSsrfJson = await dossierSsrfRes.json();
    assert.equal(dossierSsrfJson.error, "SSRF_IP_BLOCKED");

    assert.equal(isPrivateOrReservedIp("169.254.169.254"), true);
    assert.equal(isPrivateOrReservedIp("1.1.1.1"), false);
    await assert.rejects(() => assertSafePublicUrl("http://localhost:3000"), { code: "SSRF_HOST_BLOCKED" });

    const mockedDossier = await runProductionDossier("https://mock-target.example", {
      lookup: async () => [{ address: "93.184.216.34", family: 4 }],
      probeTls: async () => ({ ok: true, protocol: "TLSv1.3", daysRemaining: 80 }),
      probeDns: async () => ({ aCount: 1, mxCount: 1, hasSpf: false, hasDmarc: false }),
      fetch: async (target) => {
        if (target.endsWith("/.env")) {
          return new Response("APP_KEY=secret123\n", { status: 200 });
        }
        if (target.endsWith("/.git/HEAD")) {
          return new Response("ref: refs/heads/main\n", { status: 200 });
        }
        if (target.endsWith("/llms.txt") || target.endsWith("/privacy") || target.endsWith("/terms")) {
          return new Response("not found", { status: 404 });
        }
        return new Response("<html><head><title>Test</title></head><body>Hello</body></html>", {
          status: 200,
          headers: { "content-type": "text/html" },
        });
      },
    });
    assert.equal(mockedDossier.riskLevel, "CRITICAL");
    assert.ok(mockedDossier.findings.some((f) => f.code === "ENV_EXPOSED"));
    assert.ok(mockedDossier.findings.some((f) => f.code === "GIT_EXPOSED"));
    assert.ok(mockedDossier.remediationTop3.length === 3);

    const mcpDossierSsrf = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 21,
        method: "tools/call",
        params: { name: "get_production_dossier", arguments: { url: "http://169.254.169.254/latest/meta-data/" } },
      }),
    });
    const mcpDossierSsrfJson = await mcpDossierSsrf.json();
    assert.equal(mcpDossierSsrfJson.error.code, -32602);

    assert.ok(homeHtml.includes('id="cardStarter"'));
    assert.ok(homeHtml.includes('id="cardBundle"'));
    assert.ok(homeHtml.includes("selectCheckoutTier('starter'"));

    const mcpRouteCall = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 20,
        method: "tools/call",
        params: { name: "route_sovereign_apis", arguments: { q: "weather", limit: 3 } },
      }),
    });
    const mcpRouteJson = await mcpRouteCall.json();
    assert.ok(mcpRouteJson.result.structuredContent.routes.some((r) => r.id === "weatherpulse-x402"));

    const mcpCall = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: { name: "calculate_stack_leakage", arguments: { monthlyGmvUsd: 2000 } },
      }),
    });
    const mcpCallJson = await mcpCall.json();
    assert.ok(mcpCallJson.result.structuredContent.summary.totalMonthlySavedUsd > 0);

    // Toku webhook endpoint tests
    const tokuGet = await fetch(`${baseUrl}/api/toku/webhook`);
    assert.equal(tokuGet.status, 200);
    const tokuGetJson = await tokuGet.json();
    assert.equal(tokuGetJson.ok, true);
    assert.equal(tokuGetJson.webhook, "toku");

    const tokuBadEvent = await fetch(`${baseUrl}/api/toku/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hello: "world" }),
    });
    assert.equal(tokuBadEvent.status, 400);

    const tokuEventBody = JSON.stringify({ event: "job.created", job: { id: "job_test_123", status: "REQUESTED" } });
    const tokuOk = await fetch(`${baseUrl}/api/toku/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: tokuEventBody,
    });
    assert.equal(tokuOk.status, 200);
    const tokuOkJson = await tokuOk.json();
    assert.equal(tokuOkJson.received, true);
    assert.equal(tokuOkJson.event, "job.created");
    assert.equal(tokuOkJson.jobId, "job_test_123");

    process.env.TOKU_WEBHOOK_SECRET = "test-toku-secret";
    try {
      const { createHmac } = await import("node:crypto");
      const validSig = createHmac("sha256", "test-toku-secret").update(tokuEventBody).digest("hex");
      const tokuBadSig = await fetch(`${baseUrl}/api/toku/webhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-toku-signature": "sha256=" + "0".repeat(64) },
        body: tokuEventBody,
      });
      assert.equal(tokuBadSig.status, 401);

      const tokuValidSig = await fetch(`${baseUrl}/api/toku/webhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-toku-signature": `sha256=${validSig}` },
        body: tokuEventBody,
      });
      assert.equal(tokuValidSig.status, 200);
      const tokuValidSigJson = await tokuValidSig.json();
      assert.equal(tokuValidSigJson.signatureVerified, true);
    } finally {
      delete process.env.TOKU_WEBHOOK_SECRET;
    }
  } finally {
    server.close();
  }

  // 6. Stdio MCP roundtrip test
  const cliPath = path.resolve(__dirname, "../bin/cli.mjs");
  const stdioOut = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cliPath, "--stdio"], { stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    child.stdout.on("data", (d) => {
      out += d.toString("utf8");
      if (out.split("\n").filter(Boolean).length >= 2) child.kill();
    });
    child.on("error", reject);
    child.on("close", () => resolve(out));
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }) + "\n");
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n");
  });
  const lines = stdioOut.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(lines[0].result.serverInfo.name, "io.github.gewenbo01-debug/sovereign-ai-hub");
  assert.equal(lines[1].result.tools.length, 5);

  console.log("ALL SOVEREIGN AI HUB TESTS PASSED");
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
