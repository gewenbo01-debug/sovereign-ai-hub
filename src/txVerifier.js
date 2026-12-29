/**
 * Real On-Chain EVM USDC/USDT Transfer Receipt Verifier + HMAC-SHA256 Bundle License Issuer
 * + Zero-Dependency Pure-Node ZIP Builder for Sovereign AI Builder All-4-Kit Bundle ($59).
 */

import crypto from "node:crypto";
import { findToolById, TOOL_TO_KIT_FOLDER } from "./catalog.js";
import { EVM_PAYMENT_CHAINS, LICENSE_SIGNING_SECRET, PAY_TO_ADDRESS, PRICING } from "./config.js";
import { buildAll4BundleFiles, buildSingleKitFiles, buildStarterSampleFiles, buildStarterTop5Files } from "./bundleFiles.js";

const TRANSFER_TOPIC = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function buildZipBuffer(files = buildAll4BundleFiles(), rootDir = "sovereign-ai-builder-bundle/") {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const nameBuf = Buffer.from(`${rootDir}${file.name}`, "utf8");
    const dataBuf = Buffer.from(file.content, "utf8");
    const crc = crc32(dataBuf);

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0x5421, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(dataBuf.length, 18);
    local.writeUInt32LE(dataBuf.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0x5421, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(dataBuf.length, 20);
    central.writeUInt32LE(dataBuf.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    localParts.push(local, dataBuf);
    centralParts.push(central);
    offset += local.length + dataBuf.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

export function buildSampleZipBuffer() {
  return buildZipBuffer(buildStarterSampleFiles(), "sovereign-ai-starter-sample/");
}

export function buildStarterTop5ZipBuffer() {
  return buildZipBuffer(buildStarterTop5Files(), "sovereign-ai-top5-starter/");
}

export function buildSingleKitZipBuffer(kitId) {
  const folder = TOOL_TO_KIT_FOLDER[String(kitId || "").trim().toLowerCase()] || "01-x402-mcp-launch-kit/";
  const slug = String(kitId || "sovereign-kit").trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
  return buildZipBuffer(buildSingleKitFiles(folder), `${slug}-kit/`);
}

export function getBundleManifest() {
  const files = buildAll4BundleFiles();
  return {
    sku: "SOVEREIGN-BUNDLE-V1",
    priceUsd: PRICING.bundleUsd,
    individualTotalUsd: PRICING.individualTotalUsd,
    totalFiles: files.length,
    totalBytes: files.reduce((acc, f) => acc + Buffer.byteLength(f.content, "utf8"), 0),
    totalLines: files.reduce((acc, f) => acc + f.content.split("\n").length, 0),
    files: files.map((f) => ({
      path: f.name,
      bytes: Buffer.byteLength(f.content, "utf8"),
      lines: f.content.split("\n").length,
    })),
  };
}

export function isValidTxHash(hash) {
  return typeof hash === "string" && /^0x[0-9a-fA-F]{64}$/.test(hash.trim());
}

function signLicenseToken(prefix, payload) {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", LICENSE_SIGNING_SECRET)
    .update(`${prefix}.${encoded}`)
    .digest("base64url");
  return `${prefix}.${encoded}.${sig}`;
}

function verifyLicenseToken(prefix, token, allowLegacyUnprefixedSig = false) {
  if (!token || typeof token !== "string" || !token.startsWith(`${prefix}.`)) {
    return { valid: false, reason: "invalid_format" };
  }
  const parts = token.trim().split(".");
  if (parts.length !== 3) return { valid: false, reason: "invalid_segments" };
  const [, encoded, sig] = parts;
  const sigBuf = Buffer.from(sig);
  const candidates = [
    crypto.createHmac("sha256", LICENSE_SIGNING_SECRET).update(`${prefix}.${encoded}`).digest("base64url"),
  ];
  if (allowLegacyUnprefixedSig) {
    candidates.push(crypto.createHmac("sha256", LICENSE_SIGNING_SECRET).update(encoded).digest("base64url"));
  }
  const matched = candidates.some((exp) => {
    const expBuf = Buffer.from(exp);
    return sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
  });
  if (!matched) {
    return { valid: false, reason: "bad_signature" };
  }
  try {
    return { valid: true, payload: JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) };
  } catch {
    return { valid: false, reason: "corrupt_payload" };
  }
}

export function issueBundleToken({ payer, chain, txHash, amountUsdc }) {
  return signLicenseToken("SOVEREIGN-BUNDLE", {
    sku: "SOVEREIGN-BUNDLE-V1",
    payer: String(payer || "").toLowerCase(),
    chain,
    txHash: String(txHash || "").toLowerCase(),
    amountUsdc,
    issuedAt: new Date().toISOString(),
  });
}

export function verifyBundleToken(token) {
  return verifyLicenseToken("SOVEREIGN-BUNDLE", token, true);
}

export function issueStarterToken({ payer, chain, txHash, amountUsdc }) {
  return signLicenseToken("SOVEREIGN-STARTER", {
    sku: "SOVEREIGN-STARTER-V1",
    payer: String(payer || "").toLowerCase(),
    chain,
    txHash: String(txHash || "").toLowerCase(),
    amountUsdc,
    issuedAt: new Date().toISOString(),
  });
}

export function verifyStarterToken(token) {
  return verifyLicenseToken("SOVEREIGN-STARTER", token, false);
}

export function issueKitToken({ payer, chain, txHash, amountUsdc, kitId }) {
  return signLicenseToken("SOVEREIGN-KIT", {
    sku: `SOVEREIGN-KIT-${String(kitId || "").toUpperCase()}`,
    kitId: String(kitId || "").toLowerCase(),
    payer: String(payer || "").toLowerCase(),
    chain,
    txHash: String(txHash || "").toLowerCase(),
    amountUsdc,
    issuedAt: new Date().toISOString(),
  });
}

export function verifyKitToken(token, expectedKitId = null) {
  const res = verifyLicenseToken("SOVEREIGN-KIT", token, false);
  if (!res.valid) return res;
  if (expectedKitId && res.payload?.kitId !== String(expectedKitId).trim().toLowerCase()) {
    return { valid: false, reason: "kit_id_mismatch" };
  }
  return res;
}

export function extractStablecoinTransferToRecipient(receipt, tokensMap, recipient, decimals = 6) {
  if (!receipt || receipt.status !== "0x1" || !Array.isArray(receipt.logs)) {
    return { matched: false, reason: "tx_not_confirmed_or_reverted" };
  }
  const normalizedMap =
    typeof tokensMap === "string"
      ? { USDC: tokensMap.toLowerCase() }
      : Object.fromEntries(Object.entries(tokensMap || {}).map(([sym, addr]) => [sym, String(addr).toLowerCase()]));
  const addrToSymbol = Object.fromEntries(Object.entries(normalizedMap).map(([sym, addr]) => [addr, sym]));
  const targetTo = "0x" + recipient.toLowerCase().replace(/^0x/, "").padStart(64, "0");

  const totalsByToken = {};
  let sender = null;
  for (const log of receipt.logs) {
    const logAddr = String(log?.address || "").toLowerCase();
    const sym = addrToSymbol[logAddr];
    if (!sym) continue;
    const topics = log.topics || [];
    if (topics.length < 3) continue;
    if (String(topics[0]).toLowerCase() !== TRANSFER_TOPIC) continue;
    if (String(topics[2]).toLowerCase() !== targetTo) continue;

    const val = BigInt(log.data || "0x0");
    if (val > 0n) {
      totalsByToken[sym] = (totalsByToken[sym] || 0n) + val;
      sender = "0x" + String(topics[1]).slice(-40);
    }
  }

  let bestSymbol = null;
  let bestRaw = 0n;
  for (const [sym, raw] of Object.entries(totalsByToken)) {
    if (raw > bestRaw) {
      bestRaw = raw;
      bestSymbol = sym;
    }
  }

  if (bestRaw === 0n) {
    return { matched: false, reason: "no_matching_stablecoin_transfer_to_sovereign_wallet" };
  }
  const amountUsd = Number(bestRaw) / 10 ** decimals;
  return {
    matched: true,
    tokenSymbol: bestSymbol,
    sender,
    amountUsd,
    amountUsdc: amountUsd,
    rawAtomic: bestRaw.toString(),
  };
}

export function extractUsdcTransferToRecipient(receipt, usdcContract, recipient, decimals = 6) {
  return extractStablecoinTransferToRecipient(receipt, usdcContract, recipient, decimals);
}

async function defaultRpcGetReceipt(rpcUrl, txHash) {
  const res = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", "User-Agent": "Sovereign-AI-Hub/1.0" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getTransactionReceipt", params: [txHash] }),
  });
  if (!res.ok) throw new Error(`RPC HTTP ${res.status}`);
  const data = await res.json();
  return data.result || null;
}

export async function verifyOnChainBundleOrder({
  chain = "base",
  txHash,
  minUsdc = PRICING.bundleUsd,
  kitId = null,
  starterPack = false,
  rpcGetReceipt = defaultRpcGetReceipt,
}) {
  let targetTool = null;
  let requiredUsd = starterPack ? PRICING.starterBundleUsd : minUsdc;
  if (kitId) {
    targetTool = findToolById(kitId);
    if (!targetTool) {
      return { ok: false, status: 400, reason: "unknown_kit_id", kitId };
    }
    requiredUsd = Number(targetTool.kitPriceUsd || 19);
  }
  const chainKey = String(chain || "base").toLowerCase();
  const cfg = EVM_PAYMENT_CHAINS[chainKey];
  if (!cfg) {
    return { ok: false, status: 400, reason: "unsupported_chain", supported: Object.keys(EVM_PAYMENT_CHAINS) };
  }
  if (!isValidTxHash(txHash)) {
    return { ok: false, status: 400, reason: "invalid_tx_hash_format" };
  }

  try {
    const receipt = await rpcGetReceipt(cfg.rpc, txHash.trim());
    if (!receipt) {
      return { ok: false, status: 404, reason: "tx_not_found_on_chain", chain: cfg.name };
    }
    const parsed = extractStablecoinTransferToRecipient(receipt, cfg.tokens, PAY_TO_ADDRESS, cfg.decimals);
    if (!parsed.matched) {
      return { ok: false, status: 400, reason: parsed.reason, chain: cfg.name };
    }
    if (parsed.amountUsd < requiredUsd) {
      return {
        ok: false,
        status: 402,
        reason: "insufficient_usdc_amount",
        tokenSymbol: parsed.tokenSymbol,
        paidUsdc: parsed.amountUsd,
        requiredUsdc: requiredUsd,
        chain: cfg.name,
      };
    }

    if (targetTool) {
      const token = issueKitToken({
        payer: parsed.sender,
        chain: chainKey,
        txHash: txHash.trim(),
        amountUsdc: parsed.amountUsd,
        kitId: targetTool.id,
      });
      return {
        ok: true,
        status: 200,
        sku: `SOVEREIGN-KIT-${targetTool.id.toUpperCase()}`,
        kitId: targetTool.id,
        chain: cfg.name,
        tokenSymbol: parsed.tokenSymbol,
        txHash: txHash.trim(),
        explorerUrl: `${cfg.explorer}${txHash.trim()}`,
        payer: parsed.sender,
        paidUsdc: parsed.amountUsd,
        token,
        downloadUrl: `/api/download-kit?kit=${encodeURIComponent(targetTool.id)}&token=${encodeURIComponent(token)}`,
      };
    }

    if (starterPack) {
      const token = issueStarterToken({
        payer: parsed.sender,
        chain: chainKey,
        txHash: txHash.trim(),
        amountUsdc: parsed.amountUsd,
      });
      return {
        ok: true,
        status: 200,
        sku: "SOVEREIGN-STARTER-V1",
        chain: cfg.name,
        tokenSymbol: parsed.tokenSymbol,
        txHash: txHash.trim(),
        explorerUrl: `${cfg.explorer}${txHash.trim()}`,
        payer: parsed.sender,
        paidUsdc: parsed.amountUsd,
        token,
        downloadUrl: `/api/download-starter?token=${encodeURIComponent(token)}`,
      };
    }

    const token = issueBundleToken({
      payer: parsed.sender,
      chain: chainKey,
      txHash: txHash.trim(),
      amountUsdc: parsed.amountUsd,
    });

    return {
      ok: true,
      status: 200,
      sku: "SOVEREIGN-BUNDLE-V1",
      chain: cfg.name,
      tokenSymbol: parsed.tokenSymbol,
      txHash: txHash.trim(),
      explorerUrl: `${cfg.explorer}${txHash.trim()}`,
      payer: parsed.sender,
      paidUsdc: parsed.amountUsd,
      token,
      downloadUrl: `/api/download-bundle?token=${encodeURIComponent(token)}`,
    };
  } catch (err) {
    return { ok: false, status: 502, reason: "rpc_verification_error", detail: err.message };
  }
}
