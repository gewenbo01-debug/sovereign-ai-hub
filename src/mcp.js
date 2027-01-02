/**
 * Streamable HTTP MCP Server (JSON-RPC 2.0) for Sovereign AI Builder Hub.
 */

import { LIVE_SUITE, buildFullCatalog, calculateStackRoi, routePortfolioApis } from "./catalog.js";
import { PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import { assertSafePublicUrl, runProductionDossier } from "./dossier.js";
import { buildPaymentRequiredBody, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const _CATALOG_SUMMARY = buildFullCatalog("https://sovereign-ai.psyverse.fun");

export const MCP_TOOLS = [
  {
    name: "list_sovereign_tools",
    description:
      `FREE. List all ${LIVE_SUITE.length} live Sovereign AI Builder tools, MCP endpoints, x402 paid routes, and the $${PRICING.bundleUsd} ${_CATALOG_SUMMARY.bundle.name} ($${PRICING.individualTotalUsd} value).`,
    annotations: {
      title: "List Sovereign AI Builder Suite",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "route_sovereign_apis",
    description:
      `FREE. Search and rank across all ${LIVE_SUITE.length} account-free x402 v2 APIs & MCP servers by capability query, maxPriceUsd, and limit.`,
    annotations: {
      title: `Route Across ${LIVE_SUITE.length} Account-Free x402 APIs`,
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Capability keywords e.g. 'base usdc', 'receipt', 'weather', 'mcp security', 'tariff'" },
        maxPriceUsd: { type: "number", description: "Maximum per-call USDC price filter (default 1)" },
        limit: { type: "number", description: "Maximum results to return (1-25, default 10)" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "calculate_stack_leakage",
    description:
      "FREE. Compute monthly payment fee leakage (Gumroad/Stripe/Paddle vs Base USDC) and uncached LLM burn vs tiered routing.",
    annotations: {
      title: "Calculate AI Stack Fee & Token Leakage",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        monthlyGmvUsd: { type: "number", description: "Monthly sales volume in USD" },
        avgTicketUsd: { type: "number", description: "Average order ticket in USD" },
        monthlyInputTokensM: { type: "number", description: "Monthly LLM input tokens in millions" },
        monthlyOutputTokensM: { type: "number", description: "Monthly LLM output tokens in millions" },
        cacheHitRatio: { type: "number", description: "Prompt cache hit ratio (0 to 0.95)" },
        currentRail: { type: "string", description: "gumroad | stripe | paddle | lemonsqueezy | paypal" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "audit_stack_brief",
    description:
      "PAID ($0.01 USDC on Base via x402). Generate an executive Sovereign AI Stack ROI & rollout blueprint.",
    annotations: {
      title: "Paid Sovereign Stack Rollout Blueprint",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        monthlyGmvUsd: { type: "number", description: "Monthly sales volume in USD" },
        monthlyInputTokensM: { type: "number", description: "Monthly LLM input tokens in millions" },
        monthlyOutputTokensM: { type: "number", description: "Monthly LLM output tokens in millions" },
        currentRail: { type: "string", description: "Current payment rail: gumroad | stripe | paddle | lemonsqueezy | paypal" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_production_dossier",
    description:
      "PAID ($0.05 USDC on Base via x402). Run a live 4-probe composite production readiness & counterparty risk dossier (DNS/SPF/DMARC, TLS expiry, public secret-file & repo-metadata exposure, AI llms.txt/JSON-LD, and Stripe/Paddle compliance).",
    annotations: {
      title: "Composite Production Readiness Dossier",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", format: "uri", description: "Public http/https URL to audit (e.g. https://example.com)" },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
];

const SUPPORTED_PROTOCOL_VERSIONS = ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER_INSTRUCTIONS =
  "Use FREE read-only tools list_sovereign_tools, route_sovereign_apis, and calculate_stack_leakage first to discover live Psyverse x402/MCP services and quantify payment-rail or LLM token leakage. audit_stack_brief ($0.01) and get_production_dossier ($0.05) require an x402 Base USDC payment signature.";

function okJsonRpc(id, result) {
  return { status: 200, body: { jsonrpc: "2.0", id: id ?? null, result } };
}

function errJsonRpc(id, code, message, data = undefined, httpStatus = 200) {
  return {
    status: httpStatus,
    body: {
      jsonrpc: "2.0",
      id: id ?? null,
      error: { code, message, ...(data !== undefined ? { data } : {}) },
    },
  };
}

export async function handleMcpRequest({ body, headers, baseUrl }) {
  if (!body || typeof body !== "object" || body.jsonrpc !== "2.0" || !body.method) {
    return errJsonRpc(body?.id, -32600, "Invalid JSON-RPC 2.0 Request", undefined, 400);
  }

  const { id, method, params } = body;

  if (method === "initialize") {
    const requested = typeof params?.protocolVersion === "string" ? params.protocolVersion.trim() : "";
    const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0];
    return okJsonRpc(id, {
      protocolVersion: negotiated,
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: SERVICE_ID, title: SERVICE_NAME, version: SERVICE_VERSION },
      instructions: SERVER_INSTRUCTIONS,
    });
  }

  if (method === "notifications/initialized" || method === "ping") {
    return okJsonRpc(id, {});
  }

  if (method === "tools/list") {
    return okJsonRpc(id, { tools: MCP_TOOLS });
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};
    const meta = params?._meta || null;

    if (toolName === "list_sovereign_tools") {
      const data = buildFullCatalog(baseUrl);
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    if (toolName === "route_sovereign_apis") {
      const data = routePortfolioApis({
        q: args.q,
        maxPriceUsd: args.maxPriceUsd,
        limit: args.limit,
        baseUrl,
      });
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    if (toolName === "calculate_stack_leakage") {
      const data = calculateStackRoi(args);
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    if (toolName === "audit_stack_brief") {
      const resourceUrl = `${baseUrl}/api/stack-brief`;
      const paymentPayload = extractPaymentHeader(headers, meta);
      if (!paymentPayload) {
        const reqBody = buildPaymentRequiredBody({
          amountAtomic: PRICING.stackBriefAtomic,
          resourceUrl,
          description: "Sovereign AI Stack ROI & rollout blueprint ($0.01 Base USDC).",
        });
        return errJsonRpc(id, 402, "Payment Required ($0.01 USDC on Base via x402)", reqBody, 200);
      }

      const settled = await verifyAndSettleX402({
        paymentPayload,
        amountAtomic: PRICING.stackBriefAtomic,
        resourceUrl,
        description: "Sovereign AI Stack ROI & rollout blueprint ($0.01 Base USDC).",
      });

      if (!settled.ok) {
        return errJsonRpc(id, 402, `Payment settlement failed: ${settled.reason}`, settled.detail, 200);
      }

      const roi = calculateStackRoi(args);
      const data = {
        ...roi,
        rolloutSequence: [
          "1. Run MCP Shield & x402 LaunchKit audit on public endpoints.",
          "2. Switch routine LLM tasks to Flash/DeepSeek + enable prompt caching.",
          "3. Add Base USDC direct checkout alongside PayPal to eliminate 10% platform tax.",
        ],
        x402_settlement: settled.settlement,
      };
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    if (toolName === "get_production_dossier") {
      try {
        await assertSafePublicUrl(args.url);
      } catch (err) {
        return errJsonRpc(id, -32602, err.message, { code: err.code || "INVALID_URL" }, 200);
      }
      const resourceUrl = `${baseUrl}/api/full-dossier`;
      const paymentPayload = extractPaymentHeader(headers, meta);
      if (!paymentPayload) {
        const reqBody = buildPaymentRequiredBody({
          amountAtomic: PRICING.fullDossierAtomic,
          resourceUrl,
          description: "Composite 4-probe production readiness & counterparty risk dossier ($0.05 Base USDC).",
          queryParams: { url: "https://example.com" },
          exampleOutput: { ok: true, overallScore: 92, grade: "A", riskLevel: "LOW", findingsCount: 1 },
        });
        return errJsonRpc(id, 402, "Payment Required ($0.05 USDC on Base via x402)", reqBody, 200);
      }

      const settled = await verifyAndSettleX402({
        paymentPayload,
        amountAtomic: PRICING.fullDossierAtomic,
        resourceUrl,
        description: "Composite 4-probe production readiness & counterparty risk dossier ($0.05 Base USDC).",
      });

      if (!settled.ok) {
        return errJsonRpc(id, 402, `Payment settlement failed: ${settled.reason}`, settled.detail, 200);
      }

      const dossier = await runProductionDossier(args.url);
      const data = { ...dossier, x402_settlement: settled.settlement };
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    return errJsonRpc(id, -32601, `Unknown tool: ${toolName}`);
  }

  return errJsonRpc(id, -32601, `Method not found: ${method}`);
}
