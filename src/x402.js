/**
 * x402 Payment Required (v2 + v1) verification and settlement via PayAI Facilitator on Base Mainnet.
 */

import { BASE_USDC_ADDRESS, FACILITATOR_URL, PAYMENT_PORTAL, PAY_TO_ADDRESS, PRICING } from "./config.js";

export function buildPaymentRequirements({ amountAtomic, resourceUrl, description }) {
  return {
    scheme: "exact",
    network: "eip155:8453",
    amount: String(amountAtomic),
    asset: BASE_USDC_ADDRESS,
    payTo: PAY_TO_ADDRESS,
    maxTimeoutSeconds: 120,
    extra: {
      name: "USD Coin",
      version: "2",
      resource: resourceUrl,
      description,
    },
  };
}

export function buildPaymentRequiredBody({
  amountAtomic,
  resourceUrl,
  description,
  queryParams,
  exampleOutput,
}) {
  const requirements = buildPaymentRequirements({ amountAtomic, resourceUrl, description });
  const priceUsd = (Number(amountAtomic) / 1e6).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  const defaultQueryParams = queryParams || {
    monthlyGmvUsd: "3000",
    monthlyInputTokensM: "50",
    monthlyOutputTokensM: "10",
    currentRail: "gumroad",
  };
  const defaultExample = exampleOutput || {
    totalMonthlySavedUsd: 641.2,
    annualSavedUsd: 7694.4,
    paybackDays: 2.8,
  };

  return {
    x402Version: 2,
    error: "Payment Required",
    message: `This endpoint requires $${priceUsd} USDC on Base (eip155:8453) via x402.`,
    resource: {
      url: resourceUrl,
      description,
      mimeType: "application/json",
    },
    accepts: [requirements],
    extensions: {
      bazaar: {
        name: "Sovereign AI Builder Hub",
        discoverable: true,
        category: "developer-tools",
        tags: ["x402", "mcp", "llm-cost", "payment-rails", "base-usdc", "ai-stack"],
        info: {
          input: {
            type: "http",
            method: "GET",
            queryParams: defaultQueryParams,
            headers: {
              "PAYMENT-SIGNATURE": "x402 EIP-3009 USDC payment signature (Base mainnet)",
            },
          },
          output: {
            type: "json",
            example: defaultExample,
          },
        },
        schema: {
          $schema: "https://json-schema.org/draft/2020-12/schema",
          type: "object",
          properties: {
            input: {
              type: "object",
              properties: {
                method: { type: "string", const: "GET" },
                queryParams: {
                  type: "object",
                  additionalProperties: { type: "string" },
                },
              },
              required: ["method"],
            },
            output: {
              type: "object",
              properties: {
                type: { type: "string", const: "json" },
                example: { type: "object" },
              },
            },
          },
        },
      },
    },
    human_fallback: {
      payment_portal: PAYMENT_PORTAL,
      ens: "gewenbo.eth",
      wallet: PAY_TO_ADDRESS,
      note: `For the $${PRICING.bundleUsd} Sovereign AI Builder Bundle ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value, save $${PRICING.bundleSavingsUsd.toLocaleString("en-US")}), pay via Base/Arbitrum/Polygon/Ethereum/Optimism USDC/USDT or PayPal.`,
    },
  };
}

export function encodeBase64Json(obj) {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64");
}

export function extractPaymentHeader(headers, meta = null) {
  const rawV2 = headers["payment-signature"] || headers["PAYMENT-SIGNATURE"];
  const rawV1 = headers["x-payment"] || headers["X-PAYMENT"];
  const metaPay = meta?.["x402/payment"];
  const raw = rawV2 || rawV1 || (typeof metaPay === "string" ? metaPay : null);
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(String(raw).trim(), "base64").toString("utf8"));
  } catch {
    try {
      return JSON.parse(String(raw));
    } catch {
      return null;
    }
  }
}

export async function verifyAndSettleX402({ paymentPayload, amountAtomic, resourceUrl, description }) {
  const v2Requirements = buildPaymentRequirements({ amountAtomic, resourceUrl, description });
  const version = Number(paymentPayload?.x402Version || (paymentPayload?.network === "base" ? 1 : 2));
  const paymentRequirements =
    version === 1
      ? {
          scheme: "exact",
          network: "base",
          maxAmountRequired: String(amountAtomic),
          resource: resourceUrl,
          description,
          mimeType: "application/json",
          payTo: PAY_TO_ADDRESS,
          maxTimeoutSeconds: 120,
          asset: BASE_USDC_ADDRESS,
          extra: { name: "USD Coin", version: "2" },
        }
      : v2Requirements;
  const normalizedPayload =
    version === 1
      ? { ...paymentPayload, x402Version: 1 }
      : {
          ...paymentPayload,
          x402Version: 2,
          accepted: {
            ...v2Requirements,
            ...(paymentPayload?.accepted || {}),
            amount: String(paymentPayload?.accepted?.amount || v2Requirements.amount),
          },
        };
  const body = {
    x402Version: version,
    paymentPayload: normalizedPayload,
    paymentRequirements,
  };

  try {
    const verifyRes = await fetch(`${FACILITATOR_URL}/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const verifyJson = await verifyRes.json().catch(() => ({}));
    if (!verifyRes.ok || !verifyJson.isValid) {
      return { ok: false, reason: verifyJson.invalidReason || "verify_failed", detail: verifyJson };
    }

    const settleRes = await fetch(`${FACILITATOR_URL}/settle`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const settleJson = await settleRes.json().catch(() => ({}));
    if (!settleRes.ok || !settleJson.success) {
      return { ok: false, reason: settleJson.errorReason || "settle_failed", detail: settleJson };
    }

    return {
      ok: true,
      payer: verifyJson.payer || settleJson.payer || null,
      settlement: settleJson,
    };
  } catch (err) {
    return { ok: false, reason: "facilitator_unreachable", detail: err.message };
  }
}
