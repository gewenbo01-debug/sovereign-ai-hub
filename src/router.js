import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LIVE_SUITE, buildFullCatalog, buildMcpClientConfig, calculateStackRoi, findToolById, routePortfolioApis } from "./catalog.js";
import { GUIDE_PAGES, PRICING, SERVICE_ID, SERVICE_VERSION } from "./config.js";
import {
  buildAgentCard,
  buildApiCatalog,
  buildLlmsTxt,
  buildMcpDiscovery,
  buildOpenApiSpec,
  buildRobotsTxt,
  buildSitemapXml,
  buildSkillMd,
  buildX402Discovery,
} from "./discovery.js";
import { assertSafePublicUrl, buildSampleDossier, runProductionDossier } from "./dossier.js";
import { handleMcpRequest } from "./mcp.js";
import { renderGuidePage, renderHomePage, renderToolPage } from "./pages.js";
import {
  buildSampleZipBuffer,
  buildSingleKitZipBuffer,
  buildStarterTop5ZipBuffer,
  buildZipBuffer,
  getBundleManifest,
  verifyBundleToken,
  verifyKitToken,
  verifyOnChainBundleOrder,
  verifyStarterToken,
} from "./txVerifier.js";
import {
  buildPaymentRequiredBody,
  encodeBase64Json,
  extractPaymentHeader,
  verifyAndSettleX402,
} from "./x402.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ICON_PATH = path.resolve(__dirname, "../public/icon.svg");
const OG_IMAGE_PATH = path.resolve(__dirname, "../public/og.png");

function getBaseUrl(req) {
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "sovereign-ai.psyverse.fun";
  return `${proto}://${host}`;
}

function send(res, status, contentType, body, extraHeaders = {}, isHead = false) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS, HEAD",
    "Access-Control-Allow-Headers": "Content-Type, PAYMENT-SIGNATURE, X-PAYMENT, Authorization",
    "Access-Control-Expose-Headers": "PAYMENT-REQUIRED, PAYMENT-RESPONSE, X-PAYMENT-RESPONSE",
    ...extraHeaders,
  });
  res.end(isHead ? "" : body);
}

function sendJson(res, status, data, extraHeaders = {}, isHead = false) {
  send(res, status, "application/json; charset=utf-8", JSON.stringify(data, null, 2), extraHeaders, isHead);
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

export async function routeRequest(req, res) {
  const rawMethod = (req.method || "GET").toUpperCase();
  const isHead = rawMethod === "HEAD";
  const method = isHead ? "GET" : rawMethod;

  if (rawMethod === "OPTIONS") {
    return send(res, 204, "text/plain", "");
  }

  const baseUrl = getBaseUrl(req);
  const parsedUrl = new URL(req.url || "/", baseUrl);
  const pathname = parsedUrl.pathname;
  const query = Object.fromEntries(parsedUrl.searchParams.entries());

  if (pathname === "/" && method === "GET") {
    return send(res, 200, "text/html; charset=utf-8", renderHomePage(baseUrl), {}, isHead);
  }

  if (pathname === "/icon.svg" && method === "GET") {
    const svg = fs.existsSync(ICON_PATH)
      ? fs.readFileSync(ICON_PATH, "utf8")
      : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#38bdf8"/></svg>';
    return send(res, 200, "image/svg+xml; charset=utf-8", svg, {}, isHead);
  }

  if (pathname === "/og.png" && method === "GET" && fs.existsSync(OG_IMAGE_PATH)) {
    return send(res, 200, "image/png", fs.readFileSync(OG_IMAGE_PATH), {}, isHead);
  }

  if (pathname.startsWith("/tools/") && method === "GET") {
    const slug = pathname.replace("/tools/", "").replace(/\/+$/, "");
    const tool = findToolById(slug);
    if (!tool) {
      return sendJson(res, 404, { error: "Tool not found" }, {}, isHead);
    }
    return send(res, 200, "text/html; charset=utf-8", renderToolPage(tool, baseUrl), {}, isHead);
  }

  if (pathname.startsWith("/guides/") && method === "GET") {
    const slug = pathname.replace("/guides/", "").replace(/\/+$/, "");
    const guide = GUIDE_PAGES.find((g) => g.slug === slug);
    if (!guide) {
      return sendJson(res, 404, { error: "Guide not found" }, {}, isHead);
    }
    return send(res, 200, "text/html; charset=utf-8", renderGuidePage(guide, baseUrl), {}, isHead);
  }

  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, service: SERVICE_ID, version: SERVICE_VERSION }, {}, isHead);
  }

  if (pathname === "/api/catalog" && method === "GET") {
    return sendJson(res, 200, buildFullCatalog(baseUrl), {}, isHead);
  }

  if (pathname === "/api/bundle-manifest" && method === "GET") {
    return sendJson(res, 200, getBundleManifest(), {}, isHead);
  }

  if (pathname === "/api/mcp-config" && method === "GET") {
    return sendJson(
      res,
      200,
      buildMcpClientConfig({ baseUrl, tools: query.tools, client: query.client }),
      {},
      isHead
    );
  }

  if (pathname === "/api/roi-calc" && rawMethod === "POST") {
    let body = {};
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { error: "invalid_json_body" });
    }
    return sendJson(res, 200, calculateStackRoi(body));
  }

  if (pathname === "/api/roi-calc" && method === "GET") {
    return sendJson(res, 200, calculateStackRoi(query), {}, isHead);
  }

  if (pathname === "/api/sample/portfolio-route" && method === "GET") {
    return sendJson(
      res,
      200,
      {
        sample: true,
        ...routePortfolioApis({
          q: query.q || "base usdc",
          maxPriceUsd: query.maxPriceUsd || 0.05,
          limit: Math.min(3, Number(query.limit) || 3),
          baseUrl,
        }),
      },
      {},
      isHead
    );
  }

  if (pathname === "/api/portfolio-route" && (method === "GET" || rawMethod === "POST")) {
    const resourceUrl = `${baseUrl}/api/portfolio-route`;
    const description = `Query and route across all ${LIVE_SUITE.length} account-free x402 v2 APIs & MCP tools ($0.002 Base USDC).`;
    let bodyParams = {};
    if (rawMethod === "POST") {
      try {
        bodyParams = await readJsonBody(req);
      } catch {
        bodyParams = {};
      }
    }
    const routeOpts = { ...query, ...bodyParams, baseUrl };
    const routeQueryParams = { q: "base usdc", maxPriceUsd: "0.01", limit: "5" };
    const routeExampleOutput = {
      ok: true,
      totalLiveApis: LIVE_SUITE.length,
      matchedCount: 4,
      returnedCount: 4,
      routes: [
        {
          id: "basesignal-x402",
          paidEndpoint: "https://basesignal.psyverse.fun/api/base/signals",
          paidPriceUsd: 0.002,
          mcpUrl: "https://basesignal.psyverse.fun/mcp",
        },
      ],
    };
    const paymentPayload = extractPaymentHeader(req.headers);

    if (!paymentPayload) {
      const body402 = buildPaymentRequiredBody({
        amountAtomic: PRICING.portfolioRouteAtomic,
        resourceUrl,
        description,
        queryParams: routeQueryParams,
        exampleOutput: routeExampleOutput,
      });
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const settled = await verifyAndSettleX402({
      paymentPayload,
      amountAtomic: PRICING.portfolioRouteAtomic,
      resourceUrl,
      description,
    });

    if (!settled.ok) {
      const body402 = {
        ...buildPaymentRequiredBody({
          amountAtomic: PRICING.portfolioRouteAtomic,
          resourceUrl,
          description,
          queryParams: routeQueryParams,
          exampleOutput: routeExampleOutput,
        }),
        verificationFailedReason: settled.reason,
        verificationDetail: settled.detail || null,
      };
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const routed = routePortfolioApis(routeOpts);
    const receiptHeader = encodeBase64Json({ success: true, payer: settled.payer, settlement: settled.settlement });
    return sendJson(
      res,
      200,
      { ...routed, x402_settlement: settled.settlement },
      { "PAYMENT-RESPONSE": receiptHeader, "X-PAYMENT-RESPONSE": receiptHeader },
      isHead
    );
  }

  if ((pathname === "/.well-known/x402.json" || pathname === "/.well-known/x402") && method === "GET") {
    return sendJson(res, 200, buildX402Discovery(baseUrl), {}, isHead);
  }

  if ((pathname === "/.well-known/mcp.json" || pathname === "/.well-known/mcp/server-card.json") && method === "GET") {
    return sendJson(res, 200, buildMcpDiscovery(baseUrl), {}, isHead);
  }

  if (pathname === "/.well-known/api-catalog" && method === "GET") {
    return sendJson(res, 200, buildApiCatalog(baseUrl), { "Content-Type": "application/linkset+json; charset=utf-8" }, isHead);
  }

  if ((pathname === "/.well-known/agent.json" || pathname === "/.well-known/agent-card.json") && method === "GET") {
    return sendJson(res, 200, buildAgentCard(baseUrl), {}, isHead);
  }

  if (pathname === "/openapi.json" && method === "GET") {
    return sendJson(res, 200, buildOpenApiSpec(baseUrl), {}, isHead);
  }

  if (pathname === "/llms.txt" && method === "GET") {
    return send(res, 200, "text/plain; charset=utf-8", buildLlmsTxt(baseUrl), {}, isHead);
  }

  if (pathname === "/skill.md" && method === "GET") {
    return send(res, 200, "text/markdown; charset=utf-8", buildSkillMd(baseUrl), {}, isHead);
  }

  if (pathname === "/robots.txt" && method === "GET") {
    return send(res, 200, "text/plain; charset=utf-8", buildRobotsTxt(baseUrl), {}, isHead);
  }

  if (pathname === "/sitemap.xml" && method === "GET") {
    return send(res, 200, "application/xml; charset=utf-8", buildSitemapXml(baseUrl), {}, isHead);
  }

  if (pathname === "/api/stack-brief" && (method === "GET" || rawMethod === "POST")) {
    const resourceUrl = `${baseUrl}/api/stack-brief`;
    const description = "Sovereign AI Stack ROI & rollout blueprint ($0.01 Base USDC).";
    let bodyParams = {};
    if (rawMethod === "POST") {
      try {
        bodyParams = await readJsonBody(req);
      } catch {
        bodyParams = {};
      }
    }
    const paymentPayload = extractPaymentHeader(req.headers);

    if (!paymentPayload) {
      const body402 = buildPaymentRequiredBody({
        amountAtomic: PRICING.stackBriefAtomic,
        resourceUrl,
        description,
      });
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const settled = await verifyAndSettleX402({
      paymentPayload,
      amountAtomic: PRICING.stackBriefAtomic,
      resourceUrl,
      description,
    });

    if (!settled.ok) {
      const body402 = {
        ...buildPaymentRequiredBody({
          amountAtomic: PRICING.stackBriefAtomic,
          resourceUrl,
          description,
        }),
        verificationFailedReason: settled.reason,
        verificationDetail: settled.detail || null,
      };
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const roi = calculateStackRoi({ ...query, ...bodyParams });
    const receiptHeader = encodeBase64Json({ success: true, payer: settled.payer, settlement: settled.settlement });
    return sendJson(
      res,
      200,
      {
        ...roi,
        rolloutSequence: [
          "1. Audit public MCP/x402 surface with MCP Shield & x402 LaunchKit.",
          "2. Route routine LLM workloads to Flash/DeepSeek with prompt caching.",
          "3. Accept direct Base USDC alongside PayPal to eliminate 10% platform tax.",
        ],
        x402_settlement: settled.settlement,
      },
      { "PAYMENT-RESPONSE": receiptHeader, "X-PAYMENT-RESPONSE": receiptHeader },
      isHead
    );
  }

  if (pathname === "/api/sample/full-dossier" && method === "GET") {
    return sendJson(res, 200, buildSampleDossier(query.url), {}, isHead);
  }

  if (pathname === "/api/full-dossier" && (method === "GET" || rawMethod === "POST")) {
    const resourceUrl = `${baseUrl}/api/full-dossier`;
    const description =
      "Composite 4-probe production readiness & counterparty risk dossier: DNS/SPF/DMARC, TLS expiry, /.env & /.git exposure, AI llms.txt/JSON-LD, and Stripe/Paddle compliance ($0.05 Base USDC).";
    let bodyParams = {};
    if (rawMethod === "POST") {
      try {
        bodyParams = await readJsonBody(req);
      } catch {
        return sendJson(res, 400, { ok: false, error: "invalid_json_body" });
      }
    }
    const rawTargetUrl = query.url || bodyParams.url || "";
    const dossierQueryParams = { url: "https://example.com" };
    const dossierExampleOutput = {
      ok: true,
      targetUrl: "https://example.com/",
      overallScore: 92,
      grade: "A",
      riskLevel: "LOW",
      findingsCount: 1,
    };

    if (rawTargetUrl) {
      try {
        await assertSafePublicUrl(rawTargetUrl);
      } catch (err) {
        return sendJson(
          res,
          400,
          { ok: false, error: err.code || "invalid_target_url", message: err.message },
          {},
          isHead
        );
      }
    }

    const paymentPayload = extractPaymentHeader(req.headers);
    if (!paymentPayload) {
      const body402 = buildPaymentRequiredBody({
        amountAtomic: PRICING.fullDossierAtomic,
        resourceUrl,
        description,
        queryParams: dossierQueryParams,
        exampleOutput: dossierExampleOutput,
      });
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    let parsedTarget;
    try {
      parsedTarget = await assertSafePublicUrl(rawTargetUrl);
    } catch (err) {
      return sendJson(
        res,
        400,
        { ok: false, error: err.code || "invalid_target_url", message: err.message },
        {},
        isHead
      );
    }

    const settled = await verifyAndSettleX402({
      paymentPayload,
      amountAtomic: PRICING.fullDossierAtomic,
      resourceUrl,
      description,
    });

    if (!settled.ok) {
      const body402 = {
        ...buildPaymentRequiredBody({
          amountAtomic: PRICING.fullDossierAtomic,
          resourceUrl,
          description,
          queryParams: dossierQueryParams,
          exampleOutput: dossierExampleOutput,
        }),
        verificationFailedReason: settled.reason,
        verificationDetail: settled.detail || null,
      };
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const dossier = await runProductionDossier(parsedTarget.toString());
    const receiptHeader = encodeBase64Json({ success: true, payer: settled.payer, settlement: settled.settlement });
    return sendJson(
      res,
      200,
      { ...dossier, x402_settlement: settled.settlement },
      { "PAYMENT-RESPONSE": receiptHeader, "X-PAYMENT-RESPONSE": receiptHeader },
      isHead
    );
  }

  if (pathname === "/api/starter-pack" && (method === "GET" || rawMethod === "POST")) {
    const resourceUrl = `${baseUrl}/api/starter-pack`;
    const description = `All-${LIVE_SUITE.length} MCP Client Config + Sovereign AI Stack Starter Pack ($0.50 Base USDC).`;
    const paymentPayload = extractPaymentHeader(req.headers);

    if (!paymentPayload) {
      const body402 = buildPaymentRequiredBody({
        amountAtomic: PRICING.starterPackAtomic,
        resourceUrl,
        description,
      });
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const settled = await verifyAndSettleX402({
      paymentPayload,
      amountAtomic: PRICING.starterPackAtomic,
      resourceUrl,
      description,
    });

    if (!settled.ok) {
      const body402 = {
        ...buildPaymentRequiredBody({
          amountAtomic: PRICING.starterPackAtomic,
          resourceUrl,
          description,
        }),
        verificationFailedReason: settled.reason,
        verificationDetail: settled.detail || null,
      };
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const catalog = buildFullCatalog(baseUrl);
    const { mcpServers } = buildMcpClientConfig({ baseUrl, tools: "all", client: "cursor" });
    const receiptHeader = encodeBase64Json({ success: true, payer: settled.payer, settlement: settled.settlement });
    return sendJson(
      res,
      200,
      {
        ok: true,
        packVersion: "2.0.0",
        serviceCount: catalog.services.length,
        claudeDesktopOrCursorConfig: { mcpServers },
        x402Services: catalog.services.map((s) => ({
          id: s.id,
          paidEndpoint: `${s.liveUrl}${s.paidEndpoint}`,
          priceUsd: s.paidPriceUsd,
          mcpUrl: s.mcpUrl,
        })),
        fullBundlePortal: `${baseUrl}/#bundle-checkout`,
        x402_settlement: settled.settlement,
      },
      { "PAYMENT-RESPONSE": receiptHeader, "X-PAYMENT-RESPONSE": receiptHeader },
      isHead
    );
  }

  if (
    (pathname === "/api/verify-bundle-tx" || pathname === "/api/verify-kit-tx" || pathname === "/api/verify-starter-tx") &&
    rawMethod === "POST"
  ) {
    let body = {};
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { ok: false, reason: "invalid_json_body" });
    }
    if (pathname === "/api/verify-kit-tx" && !body.kitId) {
      return sendJson(res, 400, { ok: false, reason: "missing_kit_id" });
    }
    const isStarter = pathname === "/api/verify-starter-tx";
    const result = await verifyOnChainBundleOrder({
      chain: body.chain || "base",
      txHash: body.txHash,
      minUsdc: isStarter ? PRICING.starterBundleUsd : PRICING.bundleUsd,
      kitId: isStarter ? null : body.kitId || null,
      starterPack: isStarter,
    });
    return sendJson(res, result.status || 400, result);
  }

  if (pathname === "/api/verify-license" && rawMethod === "POST") {
    let body = {};
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { valid: false, reason: "invalid_json_body" });
    }
    const tok = body.token || body.licenseKey;
    const rawTok = String(tok || "");
    const verified = rawTok.startsWith("SOVEREIGN-KIT.")
      ? verifyKitToken(tok, body.kitId || null)
      : rawTok.startsWith("SOVEREIGN-STARTER.")
      ? verifyStarterToken(tok)
      : verifyBundleToken(tok);
    return sendJson(res, verified.valid ? 200 : 400, verified);
  }

  if (pathname === "/api/download-starter" && method === "GET") {
    const verified = verifyStarterToken(query.token);
    if (!verified.valid) {
      return sendJson(res, 403, { error: "unauthorized_download", reason: verified.reason }, {}, isHead);
    }
    const zipBuf = buildStarterTop5ZipBuffer();
    return send(
      res,
      200,
      "application/zip",
      zipBuf,
      { "Content-Disposition": 'attachment; filename="sovereign-ai-top5-starter-v1.0.zip"' },
      isHead
    );
  }

  if (pathname === "/api/download-kit" && method === "GET") {
    const kitId = String(query.kit || "").trim().toLowerCase();
    const verified = verifyKitToken(query.token, kitId || null);
    if (!verified.valid) {
      return sendJson(res, 403, { error: "unauthorized_download", reason: verified.reason }, {}, isHead);
    }
    const targetId = verified.payload?.kitId || kitId || "x402-launch-kit";
    const zipBuf = buildSingleKitZipBuffer(targetId);
    return send(
      res,
      200,
      "application/zip",
      zipBuf,
      { "Content-Disposition": `attachment; filename="${targetId}-kit-v1.0.zip"` },
      isHead
    );
  }

  if (pathname === "/api/download-bundle" && method === "GET") {
    const verified = verifyBundleToken(query.token);
    if (!verified.valid) {
      return sendJson(res, 403, { error: "unauthorized_download", reason: verified.reason }, {}, isHead);
    }
    const zipBuf = buildZipBuffer();
    return send(
      res,
      200,
      "application/zip",
      zipBuf,
      { "Content-Disposition": 'attachment; filename="sovereign-ai-builder-bundle-v1.0.zip"' },
      isHead
    );
  }

  if ((pathname === "/api/download-sample" || pathname === "/sample") && method === "GET") {
    const zipBuf = buildSampleZipBuffer();
    return send(
      res,
      200,
      "application/zip",
      zipBuf,
      {
        "Content-Disposition": 'attachment; filename="sovereign-ai-starter-sample-v1.0.zip"',
        "Cache-Control": "public, max-age=300",
      },
      isHead
    );
  }

  if (pathname === "/api/toku/webhook" && method === "GET") {
    return sendJson(
      res,
      200,
      {
        ok: true,
        service: SERVICE_ID,
        webhook: "toku",
        events: ["job.created", "job.updated", "dm.received"],
        signatureHeader: "x-toku-signature",
      },
      {},
      isHead
    );
  }

  if (pathname === "/api/toku/webhook" && rawMethod === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const rawBody = Buffer.concat(chunks).toString("utf8").trim();
    let payload = null;
    try {
      payload = rawBody ? JSON.parse(rawBody) : null;
    } catch {
      return sendJson(res, 400, { ok: false, error: "invalid_json_body" });
    }
    const secret = process.env.TOKU_WEBHOOK_SECRET || "";
    const sigHeader = String(req.headers["x-toku-signature"] || req.headers["x-webhook-signature"] || "").trim();
    let signatureVerified = false;
    if (secret) {
      const expectedHex = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
      const providedHex = sigHeader.replace(/^sha256=/i, "");
      if (
        !providedHex ||
        providedHex.length !== expectedHex.length ||
        !crypto.timingSafeEqual(Buffer.from(providedHex, "utf8"), Buffer.from(expectedHex, "utf8"))
      ) {
        return sendJson(res, 401, { ok: false, error: "invalid_webhook_signature" });
      }
      signatureVerified = true;
    }
    if (!payload || typeof payload !== "object" || typeof payload.event !== "string" || !payload.event.trim()) {
      return sendJson(res, 400, { ok: false, error: "missing_event_field" });
    }
    return sendJson(res, 200, {
      ok: true,
      received: true,
      event: payload.event.trim(),
      jobId: payload.job?.id || payload.jobId || null,
      signatureVerified,
      timestamp: new Date().toISOString(),
    });
  }

  if (pathname === "/mcp" && rawMethod === "POST") {
    let body = null;
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    }
    const out = await handleMcpRequest({ body, headers: req.headers, baseUrl });
    return sendJson(res, out.status, out.body, out.extraHeaders || {});
  }

  return sendJson(res, 404, { error: "not_found", path: pathname }, {}, isHead);
}
