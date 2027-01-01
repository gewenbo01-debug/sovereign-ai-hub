#!/usr/bin/env node
/**
 * Local stdio MCP server & zero-dependency CLI for Sovereign AI Builder Hub.
 */
import readline from "node:readline";
import { calculateStackRoi, routePortfolioApis } from "../src/catalog.js";
import { runProductionDossier } from "../src/dossier.js";
import { handleMcpRequest } from "../src/mcp.js";
import { getBundleManifest } from "../src/txVerifier.js";

const DEFAULT_BASE_URL = "https://sovereign-ai.psyverse.fun";

function runStdioMcp() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let body;
    try {
      body = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n"
      );
      return;
    }
    if (body && typeof body.method === "string" && body.method.startsWith("notifications/") && body.id === undefined) {
      return;
    }
    const out = await handleMcpRequest({ body, headers: {}, baseUrl: DEFAULT_BASE_URL });
    if (body && body.id !== undefined) {
      process.stdout.write(JSON.stringify(out.body) + "\n");
    }
  });
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--stdio") || args.length === 0) {
    if (args.includes("--stdio") || !process.stdin.isTTY) {
      runStdioMcp();
      return;
    }
  }

  if (args.includes("--manifest")) {
    console.log(JSON.stringify(getBundleManifest(), null, 2));
    return;
  }

  if (args.includes("--route")) {
    const idx = args.indexOf("--route");
    const q = args[idx + 1] || "base usdc";
    const maxPriceUsd = Number(args[idx + 2] ?? 1);
    console.log(JSON.stringify(routePortfolioApis({ q, maxPriceUsd, baseUrl: DEFAULT_BASE_URL }), null, 2));
    return;
  }

  if (args.includes("--roi")) {
    const idx = args.indexOf("--roi");
    const monthlyGmvUsd = Number(args[idx + 1] ?? 3000);
    const currentRail = args[idx + 2] || "gumroad";
    const monthlyInputTokensM = Number(args[idx + 3] ?? 50);
    const monthlyOutputTokensM = Number(args[idx + 4] ?? 10);
    console.log(
      JSON.stringify(
        calculateStackRoi({ monthlyGmvUsd, currentRail, monthlyInputTokensM, monthlyOutputTokensM, cacheHitRatio: 0.7 }),
        null,
        2
      )
    );
    return;
  }

  if (args.includes("--dossier")) {
    const idx = args.indexOf("--dossier");
    const targetUrl = args[idx + 1] || DEFAULT_BASE_URL;
    const report = await runProductionDossier(targetUrl);
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(
    `Sovereign AI Builder Hub CLI\n` +
      `Usage:\n` +
      `  npx -y github:gewenbo01-debug/sovereign-ai-hub --stdio\n` +
      `  npx -y github:gewenbo01-debug/sovereign-ai-hub --dossier https://example.com\n` +
      `  npx -y github:gewenbo01-debug/sovereign-ai-hub --roi 3000 gumroad 50 10\n` +
      `  npx -y github:gewenbo01-debug/sovereign-ai-hub --manifest\n` +
      `Live Hub: ${DEFAULT_BASE_URL}\n`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
