import { LIVE_SUITE } from "./catalog.js";
import { getBundleManifest } from "./txVerifier.js";
import {
  ENS_NAME,
  GUIDE_PAGES,
  PAYPAL_BUNDLE_URL,
  PAYMENT_PORTAL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_NAME,
} from "./config.js";

function esc(s) {
  return String(s || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderHomePage(baseUrl) {
  const toolCards = LIVE_SUITE.map(
    (item) => `
      <article class="card">
        <div class="card-top">
          <h3><a href="${esc(item.liveUrl)}" target="_blank" rel="noopener">${esc(item.name)}</a></h3>
          <span class="pill">${item.kitPriceUsd ? `$${item.kitPriceUsd} Kit` : "Live API"}</span>
        </div>
        <p>${esc(item.tagline)}</p>
        <div class="meta-links">
          <a href="${esc(item.liveUrl)}" target="_blank" rel="noopener">Open Tool</a>
          <a href="${esc(item.liveUrl + item.freeEndpoint)}" target="_blank" rel="noopener">Free Endpoint</a>
          <a href="${esc(item.repoUrl)}" target="_blank" rel="noopener">GitHub</a>
        </div>
      </article>`
  ).join("");

  const guideLinks = GUIDE_PAGES.map(
    (g) => `<li><a href="${esc(baseUrl)}/guides/${esc(g.slug)}">${esc(g.title)}</a></li>`
  ).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Stop Losing $400+/mo on 12% Fees &amp; Uncached LLM Burn | ${esc(SERVICE_NAME)}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="30 production x402/MCP tools and the $59 Sovereign AI Builder All-28-Kit Bundle ($682 value). Cut raw HTML token bloat 97%, Vercel $0.15/GB egress, AWS NAT tax, H100 GPU idle burn, Simulate Break-Even ROAS & value bundles, validate market demand & saturation, cut Polymarket CLOB slippage, token honeypot losses, competitor CI $1,200/mo seats, Clearbit/Apollo $349/mo data seats, US/EU tax & MoR leakage, Stripe chargebacks, SEC/KYB SaaS fees, Gumroad cuts, paid directory traps, SPF spam traps, DeFi yield gas drag, security leaks, slopsquatted deps, contract traps, and LLM token burn in 15 minutes." />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="https://sovereign-ai.psyverse.fun/" />
  <link rel="alternate" hreflang="en" href="https://sovereign-ai.psyverse.fun/" />
  <link rel="alternate" hreflang="zh-CN" href="https://sovereign-ai.psyverse.fun/" />
  <link rel="alternate" hreflang="x-default" href="https://sovereign-ai.psyverse.fun/" />
  <meta property="og:title" content="Sovereign AI Builder Hub — Cut 12% Fees &amp; LLM Burn" />
  <meta property="og:description" content="30 production x402/MCP tools and the $59 Sovereign AI Builder All-28-Kit Bundle ($682 value)." />
  <meta property="og:url" content="https://sovereign-ai.psyverse.fun/" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sovereign AI Builder Hub" />
  <meta name="twitter:description" content="30 production x402/MCP tools and the $59 Sovereign AI Builder All-28-Kit Bundle ($682 value)." />
  <meta name="twitter:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta name="theme-color" content="#070b14" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","name":"Sovereign AI Builder Hub","url":"https://sovereign-ai.psyverse.fun/","publisher":{"@type":"Organization","name":"Psyverse","url":"https://psyverse.fun/"}}</script>
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  <style>
    :root { --bg: #070b14; --card: #0f172a; --ink: #f8fafc; --muted: #94a3b8; --accent: #38bdf8; --green: #34d399; --amber: #fbbf24; --border: #1e293b; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.6; }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 52px 20px 64px; }
    .hero { background: linear-gradient(135deg, #0f172a 0%, #111c33 100%); border: 1px solid var(--border); border-radius: 16px; padding: 32px; margin-bottom: 28px; }
    .badge { display: inline-block; background: rgba(56,189,248,0.14); color: var(--accent); padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; margin-bottom: 12px; }
    h1 { font-size: 32px; line-height: 1.25; margin: 0 0 12px; }
    h2 { font-size: 22px; margin: 32px 0 14px; }
    h3 { font-size: 17px; margin: 0; }
    p { color: var(--muted); margin: 0 0 14px; }
    .lead { color: #e2e8f0; font-size: 17px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
    .btn { display: inline-block; padding: 12px 20px; border-radius: 10px; font-weight: 600; text-decoration: none; cursor: pointer; border: none; font-size: 15px; }
    .btn-primary { background: var(--green); color: #052e16; }
    .btn-secondary { background: #1e293b; color: var(--ink); border: 1px solid #334155; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 16px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .card-top a { color: var(--ink); text-decoration: none; }
    .card-top a:hover { color: var(--accent); }
    .pill { background: rgba(52,211,153,0.15); color: var(--green); padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; white-space: nowrap; }
    .meta-links { display: flex; gap: 12px; font-size: 13px; margin-top: 10px; }
    .meta-links a { color: var(--accent); text-decoration: none; }
    .panel { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 24px; margin-top: 24px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px; }
    label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 4px; }
    input, select { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; background: #0b1120; color: var(--ink); font-size: 14px; }
    pre { background: #0b1120; border: 1px solid var(--border); padding: 14px; border-radius: 10px; overflow-x: auto; font-size: 13px; color: #cbd5e1; }
    code { color: var(--amber); }
    .price-box { border: 1px solid #22c55e55; background: linear-gradient(135deg, #0b1914 0%, #0f172a 100%); }
    footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--border); font-size: 13px; color: var(--muted); }
    footer a { color: var(--accent); }
  </style>
</head>
<body>
  <div class="wrap">
    <section class="hero">
      <span class="badge">30 Live x402 + MCP Tools · 28 Production Kits · Zero Monthly SaaS Tax</span>
      <h1>Stop Losing $400+/mo on 12% Platform Fees and Uncached AI Loops</h1>
      <p class="lead">
        Most indie AI builders burn 140 hours building zero-demand products, waste $380/mo feeding raw HTML into LLMs instead of typed JSON, overpay $629/mo on Vercel $0.15/GB egress &amp; AWS NAT Gateway taxes, waste $1,100+/mo on idle H100 GPUs, lose 12.9% on Gumroad, overpay 300+ bps on thin Polymarket CLOB midpoints, risk $500+ swaps on hidden honeypot tokens, pay $1,200/mo for Klue/Crayon CI, burn $349/mo on Clearbit/Apollo B2B data seats, miss EU €0/US state tax traps or overpay MoR cuts, bleed $15+Stripe chargebacks, pay $499/mo for stale KYB/SEC data, underprice Pro SaaS tiers by 40% without PPP, burn $300–$1,500 on dead paid directories, dump 40–70% of cold emails into SPF 10-lookup spam traps, chase fake DeFi farm APYs, sign uncapped MSA/AI-training contracts, ship leaked .env/Supabase keys or hallucinated npm packages, hit taken domain names, fail Stripe/Paddle merchant reviews, stay invisible to ChatGPT Search, and burn 74% extra on uncached Claude/GPT loops, costing $400–$900/mo in hidden margin leakage.
        After 110 live tests across 25 days and 30 production deployments verified end-to-end, we found the exact failure points—so we open-sourced 30 live diagnostic tools and packaged all 28 drop-in web-extraction, cloud/GPU FinOps, unit-economics, market-validation, prediction-market quant, token-risk, rival-watch, B2B-enrichment, tax-nexus, chargeback-defense, SEC/KYB, pricing-architect, deterministic-invoicing, launch-directory, deliverability, pSEO-directory, treasury, contract-vault, supply-chain, security, compliance, brand, GEO, defense, router, and USDC checkout kits into one $59 bundle ($682 separate value).
      </p>
      <div class="cta-row">
        <a class="btn btn-primary" href="#bundle-checkout">Unlock All 28 Kits ($59 — Save $623)</a>
        <a class="btn btn-secondary" href="#roi-calculator">Calculate Your Monthly Leakage</a>
        <a class="btn btn-secondary" href="${esc(PAYPAL_BUNDLE_URL)}" target="_blank" rel="noopener">Pay $59 via PayPal</a>
      </div>
    </section>

    <section id="roi-calculator" class="panel">
      <h2>Live Stack Fee &amp; LLM Token Leakage Calculator</h2>
      <p>Measure how many days it takes for the $59 bundle to pay for itself in your exact stack (live API: <code>POST /api/roi-calc</code>).</p>
      <div class="form-grid">
        <div>
          <label for="gmv">Monthly Sales GMV (USD)</label>
          <input id="gmv" type="number" value="3000" min="0" />
        </div>
        <div>
          <label for="rail">Current Payment Rail</label>
          <select id="rail">
            <option value="gumroad">Gumroad (12.9% + $0.30)</option>
            <option value="paddle">Paddle / Lemon Squeezy (5% + $0.50)</option>
            <option value="paypal">PayPal Cross-border (4.4% + $0.30)</option>
            <option value="stripe">Stripe (2.9% + $0.30)</option>
          </select>
        </div>
        <div>
          <label for="inTok">Monthly Input Tokens (Millions)</label>
          <input id="inTok" type="number" value="50" min="0" />
        </div>
        <div>
          <label for="outTok">Monthly Output Tokens (Millions)</label>
          <input id="outTok" type="number" value="10" min="0" />
        </div>
      </div>
      <button class="btn btn-primary" type="button" onclick="runCalc()">Compute Monthly Savings</button>
      <pre id="roiResult">Click "Compute Monthly Savings" to see payment + LLM token savings and payback days.</pre>
    </section>

    <h2>30 Live Diagnostic Tools (Free Web + MCP + x402 API)</h2>
    <div class="grid">${toolCards}</div>

    <section id="bundle-checkout" class="panel price-box">
      <h2>Sovereign AI Builder All-28-Kit Bundle — $${PRICING.bundleUsd} (Individual Total $${PRICING.individualTotalUsd})</h2>
      <p>One ZIP file containing zero-dependency Node.js &amp; Python production modules from all 28 paid kits, including <code>SchemaPulse Extraction Kit ($19)</code>, <code>CloudPulse Infra &amp; GPU Guard Kit ($19)</code>, <code>OfferPulse Unit Economics &amp; ROAS Kit ($19)</code>, <code>NichePulse Validation Kit ($29)</code>, <code>OddsPulse Quant &amp; Arb Kit ($29)</code>, <code>TokenRisk Bot Guard Kit ($29)</code>, <code>RivalWatch Battlecard Kit ($29)</code>, <code>LeadPulse B2B Enrichment Kit ($29)</code>, <code>TaxNexus Global Compliance Kit ($19)</code>, <code>ChargebackShield Defense Kit ($29)</code>, <code>FilingPulse EDGAR + KYB Kit ($29)</code>, <code>PriceCraft Monetization Kit ($19)</code>, <code>InvoiceMint Billing Kit ($19)</code>, <code>LaunchAtlas Distribution Kit ($29)</code>, <code>MailPulse Deliverability Ops ($19)</code>, <code>SaaSStack pSEO Kit ($29)</code>, <code>YieldPulse Treasury Kit ($29)</code>, <code>ClauseRadar Contract Vault ($29)</code>, <code>DepGuard Supply-Chain Kit ($19)</code>, <code>NameScope Brand Kit ($19)</code>, <code>SkillGuard Hardening Kit ($19)</code>, <code>PolicyPulse Merchant Kit ($19)</code>, <code>GeoPulse AI Citation Kit ($29)</code>, <code>ShipGuard App Hardening ($29)</code>, <code>x402 + MCP Launch Kit ($29)</code>, <code>MCP Security Hardening Kit ($29)</code>, <code>TokenMargin Pro Router ($19)</code>, and <code>PayRail USDC Verifier ($19)</code>.</p>
      <details style="margin:12px 0 16px;">
        <summary style="cursor:pointer;color:#38bdf8;font-weight:600;">Inspect included production files (${getBundleManifest().totalFiles} files · ${getBundleManifest().totalLines} lines · 0 external npm deps)</summary>
        <pre style="margin-top:10px;">${esc(getBundleManifest().files.map((f) => `${f.path} (${f.lines} lines, ${f.bytes} B)`).join("\n"))}</pre>
      </details>
      <div class="cta-row" style="margin-bottom:18px;">
        <a class="btn btn-primary" href="${esc(PAYPAL_BUNDLE_URL)}" target="_blank" rel="noopener">Pay $59 via PayPal</a>
        <a class="btn btn-secondary" href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">WeChat / Alipay / Multi-Chain Portal</a>
      </div>
      <p><strong>Instant Crypto Self-Checkout (0% Fee):</strong> Send <code>$${PRICING.bundleUsd} USDC or USDT</code> on <strong>Base</strong>, <strong>Arbitrum</strong>, <strong>Polygon</strong>, <strong>Ethereum</strong>, or <strong>Optimism</strong> to <code>${esc(PAY_TO_ADDRESS)}</code> (<code>${esc(ENS_NAME)}</code>), then paste your TX hash below for immediate ZIP download:</p>
      <div class="form-grid">
        <div>
          <label for="chain">Network (USDC / USDT)</label>
          <select id="chain">
            <option value="base">Base Mainnet (USDC)</option>
            <option value="arbitrum">Arbitrum One (USDC / USDT)</option>
            <option value="polygon">Polygon PoS (USDC / USDT)</option>
            <option value="ethereum">Ethereum Mainnet (USDC / USDT)</option>
            <option value="optimism">Optimism (USDC / USDT)</option>
          </select>
        </div>
        <div>
          <label for="txHash">Transaction Hash (0x...)</label>
          <input id="txHash" type="text" placeholder="0x..." />
        </div>
      </div>
      <button class="btn btn-primary" type="button" onclick="verifyBundleTx()">Verify On-Chain &amp; Unlock ZIP</button>
      <pre id="verifyResult">Awaiting transaction hash verification via public 5-chain EVM RPC...</pre>
    </section>

    <section class="panel">
      <h2>Engineering Playbooks &amp; Machine Endpoints</h2>
      <ul>${guideLinks}</ul>
      <p>Agent endpoints: <a href="/llms.txt">/llms.txt</a> · <a href="/openapi.json">/openapi.json</a> · <a href="/.well-known/x402.json">/.well-known/x402.json</a> · <a href="/api/catalog">/api/catalog</a> · <code>POST /mcp</code> · <code>GET /api/stack-brief</code> ($0.01 Base USDC)</p>
    </section>

    <footer>
      Built by <a href="https://github.com/gewenbo01-debug" target="_blank" rel="noopener">gewenbo.eth</a> · Payment &amp; Consulting Portal: <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">${esc(PAYMENT_PORTAL)}</a> · <a href="https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/sovereign-ai-hub" target="_blank" rel="noopener">Glama MCP Connector</a>
    </footer>
  </div>

  <script>
    async function runCalc() {
      const res = await fetch('/api/roi-calc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          monthlyGmvUsd: Number(document.getElementById('gmv').value),
          currentRail: document.getElementById('rail').value,
          monthlyInputTokensM: Number(document.getElementById('inTok').value),
          monthlyOutputTokensM: Number(document.getElementById('outTok').value),
          cacheHitRatio: 0.7
        })
      });
      const data = await res.json();
      document.getElementById('roiResult').textContent = JSON.stringify(data, null, 2);
    }

    async function verifyBundleTx() {
      const el = document.getElementById('verifyResult');
      el.textContent = 'Checking transaction receipt on-chain...';
      const res = await fetch('/api/verify-bundle-tx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chain: document.getElementById('chain').value,
          txHash: document.getElementById('txHash').value.trim()
        })
      });
      const data = await res.json();
      if (data.ok && data.downloadUrl) {
        el.innerHTML = 'VERIFIED! Paid: $' + data.paidUsdc + ' ' + (data.tokenSymbol || 'USDC') + ' (' + data.chain + '). <a href="' + data.downloadUrl + '" style="color:#34d399;font-weight:bold;">Download sovereign-ai-builder-bundle-v1.0.zip</a>';
      } else {
        el.textContent = JSON.stringify(data, null, 2);
      }
    }
  </script>
</body>
</html>`;
}

export function renderGuidePage(guide, baseUrl) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const faqHtml = guide.faqs
    .map((f) => `<div class="panel"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(guide.title)} | ${esc(SERVICE_NAME)}</title>
  <meta name="description" content="${esc(guide.description)}" />
  <link rel="canonical" href="https://sovereign-ai.psyverse.fun/guides/${esc(guide.slug)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #070b14; color: #f8fafc; line-height: 1.65; }
    .wrap { max-width: 820px; margin: 0 auto; padding: 52px 20px 64px; }
    .panel { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 20px; margin: 16px 0; }
    a { color: #38bdf8; }
    .btn { display: inline-block; background: #34d399; color: #052e16; padding: 12px 18px; border-radius: 10px; text-decoration: none; font-weight: 700; }
  </style>
</head>
<body>
  <div class="wrap">
    <p><a href="/">← Back to ${esc(SERVICE_NAME)}</a></p>
    <h1>${esc(guide.title)}</h1>
    <p>${esc(guide.description)}</p>
    ${faqHtml}
    <div class="panel">
      <h3>Ready to eliminate the leakage in 15 minutes?</h3>
      <p>Get all 28 production kits (SchemaPulse Web-to-JSON, CloudPulse FinOps, OfferPulse ROAS, NichePulse, OddsPulse, TokenRisk, RivalWatch, LeadPulse, TaxNexus, ChargebackShield, FilingPulse, PriceCraft, InvoiceMint, LaunchAtlas, MailPulse, SaaSStack, YieldPulse, ClauseRadar, DepGuard, NameScope, SkillGuard, PolicyPulse, GeoPulse, ShipGuard, x402 + MCP Launch, MCP Security, TokenMargin Router, PayRail USDC Verifier) for $59 (saving $623).</p>
      <a class="btn" href="/#bundle-checkout">Get the $59 All-28-Kit Bundle</a>
    </div>
  </div>
</body>
</html>`;
}
