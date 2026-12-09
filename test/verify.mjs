import assert from "node:assert/strict";
import http from "node:http";
import { buildFullCatalog, calculateStackRoi } from "../src/catalog.js";
import { BASE_USDC_ADDRESS, PAY_TO_ADDRESS, PRICING } from "../src/config.js";
import { routeRequest } from "../src/router.js";
import {
  buildZipBuffer,
  extractUsdcTransferToRecipient,
  issueBundleToken,
  verifyBundleToken,
  verifyOnChainBundleOrder,
} from "../src/txVerifier.js";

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

  const cat = buildFullCatalog("https://sovereign-ai-hub.vercel.app");
  assert.equal(cat.services.length, 6);
  assert.equal(cat.bundle.priceUsd, 59);

  // 2. ZIP builder starts with PK header and includes all 4 kit folders
  const zip = buildZipBuffer();
  assert.equal(zip.subarray(0, 2).toString("utf8"), "PK");
  const zipText = zip.toString("utf8");
  assert.ok(zipText.includes("01-x402-mcp-launch-kit/x402-middleware.mjs"));
  assert.ok(zipText.includes("02-mcp-security-hardening-kit/mcp-sanitizer.mjs"));
  assert.ok(zipText.includes("03-tokenmargin-router-kit/cost-guard.mjs"));
  assert.ok(zipText.includes("04-payrail-sovereign-kit/usdc-tx-verifier.mjs"));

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

  // 5. Full HTTP router tests
  const server = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const home = await fetch(`${baseUrl}/`);
    assert.equal(home.status, 200);
    const homeHtml = await home.text();
    assert.ok(homeHtml.includes("Sovereign AI Builder All-4-Kit Bundle"));

    const headHome = await fetch(`${baseUrl}/`, { method: "HEAD" });
    assert.equal(headHome.status, 200);

    const headSitemap = await fetch(`${baseUrl}/sitemap.xml`, { method: "HEAD" });
    assert.equal(headSitemap.status, 200);

    const brief402 = await fetch(`${baseUrl}/api/stack-brief`);
    assert.equal(brief402.status, 402);
    assert.ok(brief402.headers.get("payment-required"));
    const body402 = await brief402.json();
    assert.equal(body402.x402Version, 2);
    assert.equal(body402.accepts[0].payTo, PAY_TO_ADDRESS);

    const dlBlocked = await fetch(`${baseUrl}/api/download-bundle?token=bad`);
    assert.equal(dlBlocked.status, 403);

    const dlOk = await fetch(`${baseUrl}/api/download-bundle?token=${encodeURIComponent(tok)}`);
    assert.equal(dlOk.status, 200);
    const dlBuf = Buffer.from(await dlOk.arrayBuffer());
    assert.equal(dlBuf.subarray(0, 2).toString("utf8"), "PK");

    const mcpList = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });
    assert.equal(mcpList.status, 200);
    const mcpJson = await mcpList.json();
    assert.equal(mcpJson.result.tools.length, 3);
    assert.equal(mcpJson.result.tools[0].annotations.readOnlyHint, true);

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
  } finally {
    server.close();
  }

  console.log("ALL SOVEREIGN AI HUB TESTS PASSED");
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
