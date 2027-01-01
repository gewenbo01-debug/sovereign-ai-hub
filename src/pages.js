import { LIVE_SUITE, TOOL_TO_KIT_FOLDER, buildMcpClientConfig, getAdjacentTools } from "./catalog.js";
import { getBundleManifest } from "./txVerifier.js";
import {
  ENS_NAME,
  GUIDE_PAGES,
  PAYPAL_BUNDLE_URL,
  PAYPAL_STARTER_URL,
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
  const kitCount = LIVE_SUITE.filter((s) => Number(s.kitPriceUsd) > 0).length;
  const toolCards = LIVE_SUITE.map(
    (item) => `
      <article class="card">
        <div class="card-top">
          <h3><a href="${esc(item.liveUrl)}" target="_blank" rel="noopener">${esc(item.name)}</a></h3>
          <span class="pill">${item.kitPriceUsd ? `$${item.kitPriceUsd} Kit` : "Live API"}</span>
        </div>
        <p>${esc(item.tagline)}</p>
        <div class="meta-links">
          <a href="/tools/${esc(item.id)}">Sandbox &amp; Specs</a>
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
  <meta name="description" content="${LIVE_SUITE.length} production x402/MCP tools and the $${PRICING.bundleUsd} Sovereign AI Builder All-${kitCount}-Kit Bundle ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value). Cut Base L2 gas waste 62%, webhook failures, repo postinstall honeypots, JSON/RAG token bloat 74%, dead bounty guesswork, Steam catalog SaaS bloat, ArXiv XML parsing, GDPR pre-consent cookie leaks, GitLab/GitHub indirect prompt injections, CoinGecko 429 rate limits, raw HTML token bloat 97%, $80/mo Sentry bloat, App Store Connect IAP headaches, Vercel $0.15/GB egress, Hyperliquid perp slippage, Stripe chargebacks, and LLM token burn in 15 minutes." />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="https://sovereign-ai.psyverse.fun/" />
  <link rel="alternate" hreflang="en" href="https://sovereign-ai.psyverse.fun/" />
  <link rel="alternate" hreflang="zh-CN" href="https://sovereign-ai.psyverse.fun/" />
  <link rel="alternate" hreflang="x-default" href="https://sovereign-ai.psyverse.fun/" />
  <meta property="og:title" content="Sovereign AI Builder Hub — Cut 12% Fees &amp; LLM Burn" />
  <meta property="og:description" content="${LIVE_SUITE.length} production x402/MCP tools and the $${PRICING.bundleUsd} Sovereign AI Builder All-${kitCount}-Kit Bundle ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value)." />
  <meta property="og:url" content="https://sovereign-ai.psyverse.fun/" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sovereign AI Builder Hub" />
  <meta name="twitter:description" content="${LIVE_SUITE.length} production x402/MCP tools and the $${PRICING.bundleUsd} Sovereign AI Builder All-${kitCount}-Kit Bundle ($${PRICING.individualTotalUsd.toLocaleString("en-US")} value)." />
  <meta name="twitter:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta name="theme-color" content="#070b14" />
  <link rel="alternate" type="text/markdown" title="Agent Onboarding Skill" href="https://sovereign-ai.psyverse.fun/skill.md" />
  <link rel="api-catalog" type="application/linkset+json" href="https://sovereign-ai.psyverse.fun/.well-known/api-catalog" />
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
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <span class="badge" style="margin-bottom:0;" data-i18n="badge">131 Live x402 + MCP Tools · 129 Production Kits · Zero Monthly SaaS Tax</span>
        <button class="btn btn-secondary" type="button" id="langToggle" onclick="toggleLang()" style="padding:6px 12px;font-size:12px;">中文 / EN</button>
      </div>
      <h1 data-i18n="heroTitle">Stop Losing $400+/mo on 12% Platform Fees and Uncached AI Loops</h1>
      <p class="lead" data-i18n="heroLead">
        Most indie AI builders burn $380/mo feeding raw HTML into uncached Opus/Sonnet loops and lose 12.9% on Gumroad, <strong>costing $400–$900/mo in hidden margin leakage</strong>.
        After 180 live tests across 29 days and 131 production deployments verified end-to-end, we found the exact leakage points — <strong>so</strong> we open-sourced 131 diagnostic MCP/x402 tools and packaged all 129 zero-dependency Node/Python kits ($2,651 value) into one $59 bundle.
      </p>
      <div class="grid" style="margin:18px 0 6px;">
        <div class="card" style="padding:14px 16px;">
          <strong style="color:#38bdf8;" data-i18n="tier1Title">1. Free Live MCP &amp; CLI ($0)</strong>
          <p style="font-size:13px;margin:6px 0 0;" data-i18n="tier1Desc">Connect all 131 diagnostic tools in Cursor or Claude in 5 seconds — or run locally with <code>npx</code>.</p>
        </div>
        <div class="card" style="padding:14px 16px;">
          <strong style="color:#34d399;" data-i18n="tier2Title">2. $${PRICING.starterBundleUsd} Top-5 Starter or $${PRICING.bundleUsd} All-129 Bundle</strong>
          <p style="font-size:13px;margin:6px 0 0;" data-i18n="tier2Desc">Try our Top-5 core kits for $${PRICING.starterBundleUsd} ($${PRICING.starterBundleIndividualUsd} value) or all 129 kits for $${PRICING.bundleUsd} via 5-chain USDC/USDT or PayPal.</p>
        </div>
        <div class="card" style="padding:14px 16px;">
          <strong style="color:#fbbf24;" data-i18n="tier3Title">3. 1v1 Architecture Setup ($499 / 2hr)</strong>
          <p style="font-size:13px;margin:6px 0 0;" data-i18n="tier3Desc">Done-for-you x402 + MCP monetization deployment via <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener" style="color:#fbbf24;">psyverse.fun/payment</a>.</p>
        </div>
      </div>
      <div class="cta-row">
        <a class="btn btn-primary" href="#bundle-checkout">Unlock All 129 Kits ($59 — Save $2,592)</a>
        <a class="btn btn-secondary" href="${esc(PAYPAL_STARTER_URL)}" target="_blank" rel="noopener">Start Small: Top-5 Starter Pack ($9 · Save $86)</a>
        <a class="btn btn-secondary" href="/api/download-sample">Download Free Sample ZIP (6 Files)</a>
        <a class="btn btn-secondary" href="#mcp-config-builder">Copy Cursor / Claude MCP Config</a>
        <a class="btn btn-secondary" href="${esc(PAYPAL_BUNDLE_URL)}" target="_blank" rel="noopener">Pay $59 via PayPal</a>
      </div>
    </section>

    <section id="mcp-config-builder" class="panel">
      <h2>1-Click MCP Config Builder (Cursor · Claude Desktop · Claude Code)</h2>
      <p>Pick your client and preset to connect our live zero-auth Streamable HTTP MCP servers in 5 seconds (live API: <code>GET /api/mcp-config</code>):</p>
      <div class="cta-row" style="margin:0 0 12px;">
        <button class="btn btn-secondary" type="button" onclick="loadMcpConfig('core','cursor')">Top 7 Core (.cursor/mcp.json)</button>
        <button class="btn btn-secondary" type="button" onclick="loadMcpConfig('all','cursor')">All ${LIVE_SUITE.length} Servers (.cursor/mcp.json)</button>
        <button class="btn btn-secondary" type="button" onclick="loadMcpConfig('core','claude_code')">Claude Code CLI Commands</button>
        <button class="btn btn-primary" type="button" onclick="copyMcpConfig()">Copy Config</button>
      </div>
      <pre id="mcpConfigOut">${esc(JSON.stringify({ mcpServers: buildMcpClientConfig({ baseUrl, tools: "core", client: "cursor" }).mcpServers }, null, 2))}</pre>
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

    <h2>${LIVE_SUITE.length} Live Diagnostic Tools (Free Web + MCP + x402 API)</h2>
    <div class="grid">${toolCards}</div>

    <section id="bundle-checkout" class="panel price-box">
      <h2>Sovereign AI Builder All-129-Kit Bundle — $${PRICING.bundleUsd} (Individual Total $${PRICING.individualTotalUsd})</h2>
      <p>One ZIP file containing zero-dependency Node.js &amp; Python production modules from all 129 paid kits, including <code>LocalGuard *.localhost &amp; Loopback Isolation Kit ($19)</code>, <code>TravisMint CI Migration &amp; Hardening Kit ($19)</code>, <code>PerfGuard Performance Factory &amp; Amdahl Kit ($19)</code>, <code>RepoGuard Supply-Chain &amp; DEB822 Kit ($19)</code>, <code>MacInfer Apple Silicon Guard &amp; Hybrid Router Kit ($19)</code>, <code>ProbeGuard CLI/IDE Stripping Proxy &amp; Telemetry Kit ($19)</code>, <code>TurnGuard Turn-Diff &amp; Egress Kit ($19)</code>, <code>BeaconGuard CNAME &amp; Beacon Privacy Kit ($19)</code>, <code>DeskMint Helpdesk FinOps &amp; CeDesk Kit ($19)</code>, <code>TagGuard AB 853 Provenance &amp; Polyglot Kit ($19)</code>, <code>PQCGuard NIST IR 8547 &amp; CBOM Migration Kit ($19)</code>, <code>LinkGuard Affiliate &amp; Attribution Hardening Kit ($19)</code>, <code>ZoneGuard DNS &amp; Takeover Watchdog Kit ($19)</code>, <code>TermGuard Terminal, OSC &amp; SSH Privacy Kit ($19)</code>, <code>StreamGuard SSE &amp; WebSocket Resilience Kit ($19)</code>, <code>TccGuard macOS TCC &amp; Seatbelt Kit ($19)</code>, <code>RscGuard Next.js RSC &amp; Actions Kit ($19)</code>, <code>MigrateMint Zero-Downtime SQL Migration Kit ($19)</code>, <code>ScopeMint Anti-Sabotage &amp; Contract Kit ($19)</code>, <code>PlanMint Postgres EXPLAIN &amp; Index Kit ($19)</code>, <code>RLSGuard Postgres &amp; Supabase RLS Kit ($19)</code>, <code>KernelGuard Mitigation &amp; CI Hardening Kit ($19)</code>, <code>StageGuard Staging &amp; Anonymizer Kit ($19)</code>, <code>CacheMint Prefix &amp; Loop Breaker Kit ($19)</code>, <code>QuotaMint Stateless Metering Kit ($19)</code>, <code>AuditMint SOC2 Compliance Ledger Kit ($19)</code>, <code>FlagMint Rollout &amp; Signed Flag Kit ($19)</code>, <code>LicenseMint Ed25519 Licensing Kit ($19)</code>, <code>EnvGuard Secret &amp; Drift Kit ($19)</code>, <code>EvalGate AI Output &amp; Migration Kit ($19)</code>, <code>DiffGuard Git Diff &amp; PR Kit ($19)</code>, <code>UploadGuard Upload &amp; S3 Presign Kit ($19)</code>, <code>LogGuard Telemetry Redaction Kit ($19)</code>, <code>SandboxGuard Sandbox Escape Kit ($19)</code>, <code>MemoryGuard Memory &amp; Mem0 Security Kit ($19)</code>, <code>BrowserGuard Playwright &amp; CDP Security Kit ($19)</code>, <code>WebhookGuard Stripe &amp; Svix Security Kit ($19)</code>, <code>RAGGuard RAG &amp; Vector Isolation Kit ($19)</code>, <code>GraphGuard GraphQL &amp; BOLA Kit ($19)</code>, <code>SpendGuard Wallet &amp; x402 Policy Kit ($19)</code>, <code>EdgeGuard Proxy &amp; CORS/CSP Kit ($19)</code>, <code>OpenAPIGuard OpenAPI &amp; x402 Kit ($19)</code>, <code>AuthGuard JWT, OAuth2 &amp; CORS Kit ($19)</code>, <code>TerraGuard Terraform &amp; IAM Kit ($19)</code>, <code>KubeGuard Kubernetes &amp; RBAC Kit ($19)</code>, <code>DockerGuard Container Hardening Kit ($19)</code>, <code>ActionGuard CI Hardening Kit ($19)</code>, <code>SQLGuard Policy &amp; Migration Kit ($19)</code>, <code>BashGuard Policy &amp; Hook Kit ($19)</code>, <code>TLSGuard X.509 &amp; mTLS Hardening Kit ($19)</code>, <code>CronGuard Persistence &amp; Backdoor Hardening Kit ($19)</code>, <code>TruncGuard LLM Output Integrity &amp; CI Kit ($19)</code>, <code>ReplayPulse Workflow Idempotency &amp; Trace Kit ($19)</code>, <code>BaseSignal DeFi &amp; Pre-Pay Audit Kit ($19)</code>, <code>StatementPulse Ledger &amp; Reconciliation Kit ($19)</code>, <code>SprintPulse Ops &amp; DORA Kit ($19)</code>, <code>DocPulse Document &amp; PDF Kit ($19)</code>, <code>TariffPulse Customs &amp; Landed Cost Kit ($19)</code>, <code>CVEPulse SecOps Triage Kit ($19)</code>, <code>VatPulse EU Compliance Kit ($19)</code>, <code>KalshiPulse Quant Kit ($19)</code>, <code>GovPulse GovCon Data Kit ($19)</code>, <code>MedPulse Data Kit ($19)</code>, <code>ChinaPulse Data &amp; Compliance Kit ($19)</code>, <code>BrasilPulse KYB &amp; Settlement Kit ($19)</code>, <code>FxPulse Treasury &amp; FX Ops Kit ($19)</code>, <code>CalendarPulse Settlement Ops Kit ($19)</code>, <code>WeatherPulse Climate Ops Kit ($19)</code>, <code>HazardPulse Geo-Risk Guard Kit ($19)</code>, <code>FundPulse SEC 13F-HR Whale Kit ($19)</code>, <code>WhalePulse Smart-Money Kit ($19)</code>, <code>SearchPulse Agent Search Kit ($19)</code>, <code>TonPulse TON Guard Kit ($19)</code>, <code>AppStorePulse ASO Intel Kit ($19)</code>, <code>A2APulse Preflight Kit ($19)</code>, <code>SolSwap Jupiter Guard Kit ($19)</code>, <code>ModelPulse Ops Kit ($19)</code>, <code>SanctionPulse Compliance Gate Kit ($19)</code>, <code>BridgePulse Router Kit ($19)</code>, <code>QuantPulse Signal Kit ($19)</code>, <code>SwapPulse DEX Execution Kit ($19)</code>, <code>CoinChart Quant Kit ($19)</code>, <code>PlacePulse Geo &amp; Weather Kit ($19)</code>, <code>IpPulse Fraud Shield Kit ($19)</code>, <code>EntityPulse KYB Guard Kit ($19)</code>, <code>SolPulse RPC Guard Kit ($19)</code>, <code>GasPulse RPC Guard Kit ($19)</code>, <code>CanaryHook Trust &amp; Webhook Kit ($19)</code>, <code>ContextDiet Compressor Kit ($19)</code>, <code>ArxivPulse Research &amp; RAG Kit ($19)</code>, <code>ConsentPulse GDPR &amp; Consent Mode Kit ($19)</code>, <code>ReceiptProof 5-Chain Verifier Kit ($19)</code>, <code>BountyPulse Hunter Kit ($19)</code>, <code>SteamPulse Indie Intel Kit ($19)</code>, <code>PromptGate Firewall Kit ($19)</code>, <code>RouterPulse Failover Proxy Kit ($29)</code>, <code>TriagePulse Feedback Triage Kit ($29)</code>, <code>ErrorPulse 2KB Collector Kit ($29)</code>, <code>StoreKit &amp; ASC Automation Kit ($29)</code>, <code>PerpPulse Hyperliquid Quant &amp; Arb Kit ($29)</code>, <code>SchemaPulse Extraction Kit ($19)</code>, <code>CloudPulse Infra &amp; GPU Guard Kit ($19)</code>, <code>OfferPulse Unit Economics &amp; ROAS Kit ($19)</code>, <code>NichePulse Validation Kit ($29)</code>, <code>OddsPulse Quant &amp; Arb Kit ($29)</code>, <code>TokenRisk Bot Guard Kit ($29)</code>, <code>RivalWatch Battlecard Kit ($29)</code>, <code>LeadPulse B2B Enrichment Kit ($29)</code>, <code>TaxNexus Global Compliance Kit ($19)</code>, <code>ChargebackShield Defense Kit ($29)</code>, <code>FilingPulse EDGAR + KYB Kit ($29)</code>, <code>PriceCraft Monetization Kit ($19)</code>, <code>InvoiceMint Billing Kit ($19)</code>, <code>LaunchAtlas Distribution Kit ($29)</code>, <code>MailPulse Deliverability Ops ($19)</code>, <code>SaaSStack pSEO Kit ($29)</code>, <code>YieldPulse Treasury Kit ($29)</code>, <code>ClauseRadar Contract Vault ($29)</code>, <code>DepGuard Supply-Chain Kit ($19)</code>, <code>NameScope Brand Kit ($19)</code>, <code>SkillGuard Hardening Kit ($19)</code>, <code>PolicyPulse Merchant Kit ($19)</code>, <code>GeoPulse AI Citation Kit ($29)</code>, <code>ShipGuard App Hardening ($29)</code>, <code>x402 + MCP Launch Kit ($29)</code>, <code>MCP Security Hardening Kit ($29)</code>, <code>TokenMargin Pro Router ($19)</code>, and <code>PayRail USDC Verifier ($19)</code>.</p>
      <details style="margin:12px 0 16px;">
        <summary style="cursor:pointer;color:#38bdf8;font-weight:600;">Inspect included production files (${getBundleManifest().totalFiles} files · ${getBundleManifest().totalLines} lines · 0 external npm deps)</summary>
        <pre style="margin-top:10px;">${esc(getBundleManifest().files.map((f) => `${f.path} (${f.lines} lines, ${f.bytes} B)`).join("\n"))}</pre>
      </details>
      <div class="cta-row" style="margin-bottom:14px;">
        <a class="btn btn-primary" href="${esc(PAYPAL_BUNDLE_URL)}" target="_blank" rel="noopener">Pay $59 via PayPal (All 129 Kits)</a>
        <a class="btn btn-secondary" href="${esc(PAYPAL_STARTER_URL)}" target="_blank" rel="noopener">Pay $9 via PayPal (Top-5 Starter Pack: CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard)</a>
        <a class="btn btn-secondary" href="/api/download-sample">Test Free 6-File Sample ZIP First</a>
        <a class="btn btn-secondary" href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">WeChat / Alipay / Multi-Chain Portal</a>
      </div>
      <p style="font-size:13px;"><strong>Verified Live Proof:</strong> Official MCP Registry (${LIVE_SUITE.length} live servers) · PayAPI Market (Base USDC settlement-verified) · 0 external npm deps. PayPal / WeChat / Alipay buyers receive the ZIP link immediately via <code>gewenbo888@gmail.com</code> or <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">psyverse.fun/payment</a>.</p>
      <p><strong>Instant Crypto Self-Checkout (0% Fee):</strong> Send <code>$${PRICING.starterBundleUsd} USDC/USDT</code> (Top-5 Starter Pack) or <code>$${PRICING.bundleUsd} USDC/USDT</code> (All-129-Kit Bundle) on <strong>Base</strong>, <strong>Arbitrum</strong>, <strong>Polygon</strong>, <strong>Ethereum</strong>, or <strong>Optimism</strong> to <code>${esc(PAY_TO_ADDRESS)}</code> (<code>${esc(ENS_NAME)}</code>), then paste your TX hash below for immediate ZIP download:</p>
      <div class="form-grid">
        <div>
          <label for="checkoutTier">Package Tier</label>
          <select id="checkoutTier">
            <option value="bundle">$${PRICING.bundleUsd} All-129-Kit Bundle ($${PRICING.individualTotalUsd} value)</option>
            <option value="starter">$${PRICING.starterBundleUsd} Top-5 Starter Pack (CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard)</option>
          </select>
        </div>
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
      <p>Agent endpoints: <a href="/llms.txt">/llms.txt</a> · <a href="/openapi.json">/openapi.json</a> · <a href="/.well-known/agent.json">/.well-known/agent.json</a> · <a href="/.well-known/x402.json">/.well-known/x402.json</a> · <a href="/api/catalog">/api/catalog</a> · <a href="/api/sample/portfolio-route">/api/sample/portfolio-route</a> · <a href="/api/mcp-config">/api/mcp-config</a> · <code>POST /mcp</code> · <code>GET /api/portfolio-route</code> ($0.002 Base USDC) · <code>GET /api/stack-brief</code> ($0.01 Base USDC) · <code>GET /api/starter-pack</code> ($0.50 Base USDC)</p>
    </section>

    <footer>
      Built by <a href="https://github.com/gewenbo01-debug" target="_blank" rel="noopener">gewenbo.eth</a> · Payment &amp; Consulting Portal: <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">${esc(PAYMENT_PORTAL)}</a> · <a href="https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/sovereign-ai-hub" target="_blank" rel="noopener">Glama MCP Connector</a>
    </footer>
  </div>

  <script>
    async function loadMcpConfig(tools, client) {
      const el = document.getElementById('mcpConfigOut');
      el.textContent = 'Generating MCP config...';
      const res = await fetch('/api/mcp-config?tools=' + encodeURIComponent(tools) + '&client=' + encodeURIComponent(client));
      const data = await res.json();
      if (client === 'claude_code') {
        el.textContent = data.claudeCodeCommands.join('\n');
      } else {
        el.textContent = JSON.stringify({ mcpServers: data.mcpServers }, null, 2);
      }
    }

    async function copyMcpConfig() {
      const txt = document.getElementById('mcpConfigOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
      }
    }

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

    (function syncCheckoutTierFromUrl() {
      try {
        const tier = new URLSearchParams(window.location.search).get('tier');
        if (tier === 'starter') {
          const sel = document.getElementById('checkoutTier');
          if (sel) sel.value = 'starter';
        }
      } catch {}
    })();

    async function verifyBundleTx() {
      const el = document.getElementById('verifyResult');
      el.textContent = 'Checking transaction receipt on-chain...';
      const tierEl = document.getElementById('checkoutTier');
      const isStarter = tierEl && tierEl.value === 'starter';
      const endpoint = isStarter ? '/api/verify-starter-tx' : '/api/verify-bundle-tx';
      const zipLabel = isStarter ? 'sovereign-ai-top5-starter-v1.0.zip' : 'sovereign-ai-builder-bundle-v1.0.zip';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chain: document.getElementById('chain').value,
          txHash: document.getElementById('txHash').value.trim()
        })
      });
      const data = await res.json();
      if (data.ok && data.downloadUrl) {
        el.innerHTML = 'VERIFIED! Paid: $' + data.paidUsdc + ' ' + (data.tokenSymbol || 'USDC') + ' (' + data.chain + '). <a href="' + data.downloadUrl + '" style="color:#34d399;font-weight:bold;">Download ' + zipLabel + '</a>';
      } else {
        el.textContent = JSON.stringify(data, null, 2);
      }
    }

    let currentLang = 'en';
    const ZH_COPY = {
      badge: '${LIVE_SUITE.length} 款在线 x402 + MCP 工具 · ${kitCount} 套生产级零依赖源码 · 零月租平台抽成',
      heroTitle: '别再让 12% 平台抽成与无缓存 AI 死循环每月烧掉 $400+',
      heroLead: '多数独立 AI 开发者每月在无缓存大模型循环与 Gumroad/Stripe 高手续费上白白损失 $400–$900。经过 29 天 180 轮真实端到端压测，我们把全部 ${LIVE_SUITE.length} 款诊断工具免费开放 MCP/CLI，提供 $9 核心 5 件套体验包（CacheMint+TokenMargin+PayRail+ShipGuard+SkillGuard）及 $${PRICING.bundleUsd}（约 ¥399）${kitCount} 件套全家桶。',
      tier1Title: '1. 免费在线 MCP 与 CLI ($0)',
      tier1Desc: '5 秒一键接入 Cursor / Claude Code，或用 npx 零配置本地运行。',
      tier2Title: '2. $${PRICING.starterBundleUsd} 核心 5 件套 (¥65) 或 $${PRICING.bundleUsd} 全家桶 (${kitCount} 套)',
      tier2Desc: '5 条 EVM 链 USDC/USDT 自助验签秒发 ZIP，或通过 PayPal / 微信 / 支付宝直付。',
      tier3Title: '3. 1v1 硅基架构私享部署 ($499 / 2 小时)',
      tier3Desc: '为您部署全套 x402 + MCP 零抽成收款架构（微信/支付宝/PayPal/链上直结）。'
    };
    const EN_COPY = {};
    function toggleLang() {
      currentLang = currentLang === 'en' ? 'zh' : 'en';
      document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        if (!EN_COPY[key]) EN_COPY[key] = node.innerHTML;
        node.innerHTML = currentLang === 'zh' ? (ZH_COPY[key] || EN_COPY[key]) : EN_COPY[key];
      });
      document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'English / 中文' : '中文 / EN';
    }
  </script>
</body>
</html>`;
}

export function renderGuidePage(guide, baseUrl) {
  const kitCount = LIVE_SUITE.filter((s) => Number(s.kitPriceUsd) > 0).length;
  const canonicalUrl = `https://sovereign-ai.psyverse.fun/guides/${guide.slug}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: guide.title,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    url: canonicalUrl,
    description: guide.description,
    offers: [
      { "@type": "Offer", name: "Top-5 Starter Pack", price: String(PRICING.starterBundleUsd), priceCurrency: "USD" },
      { "@type": "Offer", name: `All-${kitCount}-Kit Bundle`, price: String(PRICING.bundleUsd), priceCurrency: "USD" },
    ],
  };

  const pitfallsHtml = (guide.pitfalls || []).map((p) => `<li>${esc(p)}</li>`).join("");
  const tableRowsHtml = (guide.comparisonRows || [])
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
    .join("");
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
  <meta name="keywords" content="${esc((guide.keywords || []).join(", "))}" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <script type="application/ld+json">${JSON.stringify(pageSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #070b14; color: #f8fafc; line-height: 1.65; }
    .wrap { max-width: 860px; margin: 0 auto; padding: 52px 20px 64px; }
    .panel { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 20px; margin: 16px 0; }
    a { color: #38bdf8; }
    .btn { display: inline-block; background: #34d399; color: #052e16; padding: 12px 18px; border-radius: 10px; text-decoration: none; font-weight: 700; margin-right: 8px; margin-top: 8px; border: none; cursor: pointer; }
    .btn-sec { background: #1e293b; color: #f8fafc; border: 1px solid #334155; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 14px; }
    th, td { border: 1px solid #1e293b; padding: 10px; text-align: left; }
    th { background: #0b1120; color: #38bdf8; }
    input { padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; background: #0b1120; color: #f8fafc; width: 220px; margin-right: 8px; }
  </style>
</head>
<body>
  <div class="wrap">
    <p><a href="/">← Back to ${esc(SERVICE_NAME)}</a></p>
    <h1>${esc(guide.title)}</h1>
    <p>${esc(guide.description)}</p>
    <div class="panel">
      <h2>Common Margin Leaks &amp; Production Pitfalls</h2>
      <ul>${pitfallsHtml}</ul>
    </div>
    <div class="panel">
      <h2>Side-by-Side Architecture &amp; Cost Comparison</h2>
      <table>
        <thead><tr><th>Approach / Tool</th><th>Cost / Overhead</th><th>Core Mechanism</th><th>Best Fit</th></tr></thead>
        <tbody>${tableRowsHtml}</tbody>
      </table>
      <p><strong>Honest Trade-Off:</strong> ${esc(guide.tradeoffNote || "")}</p>
    </div>
    <div class="panel">
      <h2>Interactive Monthly Savings Estimator</h2>
      <label for="guideInput">${esc(guide.calcLabel || "Monthly Volume")}</label>
      <div style="margin-top:8px;">
        <input id="guideInput" type="number" min="1" value="${Number(guide.calcDefault || 100)}" oninput="calcGuideSavings()" />
        <button class="btn" type="button" onclick="calcGuideSavings()">Calculate Savings</button>
      </div>
      <p id="guideOut" style="margin-top:10px;color:#34d399;font-weight:600;"></p>
    </div>
    ${faqHtml}
    <div class="panel">
      <h3>Ready to eliminate the leakage in 15 minutes?</h3>
      <p>Start with the <strong>$${PRICING.starterBundleUsd} Top-5 Starter Pack</strong> ($${PRICING.starterBundleIndividualUsd} value, saving $${PRICING.starterBundleSavingsUsd}) or unlock all ${kitCount} production kits across ${LIVE_SUITE.length} live x402 &amp; MCP services for <strong>$${PRICING.bundleUsd}</strong> (saving $${PRICING.bundleSavingsUsd.toLocaleString("en-US")}).</p>
      <a class="btn" href="${esc(PAYPAL_STARTER_URL)}" target="_blank" rel="noopener">Start Small: $${PRICING.starterBundleUsd} Top-5 Starter (PayPal)</a>
      <a class="btn btn-sec" href="/#bundle-checkout">Unlock All ${kitCount} Kits ($${PRICING.bundleUsd} USDC / PayPal)</a>
    </div>
  </div>
  <script>
    function calcGuideSavings() {
      var val = Math.max(1, Number(document.getElementById('guideInput').value || 0));
      var rate = ${Number(guide.calcRatePct || 10)};
      var monthly = Math.round(val * rate * 100) / 100;
      document.getElementById('guideOut').textContent = 'Estimated monthly savings / time recovered: $' + monthly.toLocaleString('en-US') + ' / mo (Payback on $9 Starter Pack: < 1 day).';
    }
    calcGuideSavings();
  </script>
</body>
</html>`;
}

export function renderToolPage(tool, baseUrl) {
  const kitCount = LIVE_SUITE.filter((s) => Number(s.kitPriceUsd) > 0).length;
  const canonicalUrl = `https://sovereign-ai.psyverse.fun/tools/${tool.id}`;
  const kitFolder = TOOL_TO_KIT_FOLDER[tool.id] || "01-x402-mcp-launch-kit/";
  const manifest = getBundleManifest();
  const kitFiles = manifest.files.filter((f) => f.path.startsWith(kitFolder));
  const kitFileList = kitFiles.length
    ? kitFiles.map((f) => `${f.path} (${f.lines} lines, ${f.bytes} B)`).join("\n")
    : `${kitFolder} (included in All-${kitCount}-Kit Bundle)`;

  const mcpSnippet = JSON.stringify({ mcpServers: { [tool.id]: { url: tool.mcpUrl } } }, null, 2);
  const claudeCmd = `claude mcp add --transport http ${tool.id} ${tool.mcpUrl}`;
  const npxCmd = `npx -y github:gewenbo01-debug/${tool.id}`;
  const freeLiveUrl = `${tool.liveUrl}${tool.freeEndpoint}`;
  const paidLiveUrl = `${tool.liveUrl}${tool.paidEndpoint}`;
  const { prev, next, related } = getAdjacentTools(tool.id);
  const kitPriceText = tool.kitPriceUsd ? `$${tool.kitPriceUsd}` : "$19-$29";

  const faqs = [
    {
      q: `How do I run ${tool.name} for free without an API key?`,
      a: `Call GET ${freeLiveUrl} directly over HTTPS, connect ${tool.mcpUrl} in Cursor or Claude Code, or run ${npxCmd} locally.`,
    },
    {
      q: `What does the paid x402 endpoint (${tool.paidEndpoint}) cost?`,
      a: `Each automated x402 call settles $${tool.paidPriceUsd} USDC on Base (eip155:8453) with zero API keys or subscriptions.`,
    },
    {
      q: `What is included in the ${tool.kitName || "production kit"} inside the $${PRICING.bundleUsd} Sovereign Bundle?`,
      a: `You get zero-dependency Node.js/Python source modules (${kitFiles.length || 1}+ files in ${kitFolder}) plus all ${kitCount} sibling kits (${manifest.totalFiles} files total, $${PRICING.individualTotalUsd} individual value) for $${PRICING.bundleUsd}, saving $${PRICING.bundleSavingsUsd}.`,
    },
  ];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (HTTP, MCP, Node.js)",
    url: canonicalUrl,
    sameAs: [tool.liveUrl, tool.repoUrl],
    description: tool.tagline,
    offers: [
      { "@type": "Offer", name: "Free Live Endpoint & MCP", price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: "x402 Per-Call Base USDC", price: String(tool.paidPriceUsd), priceCurrency: "USD" },
      { "@type": "Offer", name: `Sovereign AI Builder All-${kitCount}-Kit Bundle`, price: String(PRICING.bundleUsd), priceCurrency: "USD" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const relatedLinks = related
    .map((r) => `<a class="btn btn-secondary" href="/tools/${esc(r.id)}">${esc(r.name)}</a>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cut $400+/mo Leakage: ${esc(tool.name)} — Free Live Sandbox, MCP &amp; x402 API | ${esc(SERVICE_NAME)}</title>
  <meta name="description" content="${esc(tool.tagline)} Free web sandbox, 1-click Cursor/Claude MCP config, and ${esc(kitPriceText)} source kit included in the $${PRICING.bundleUsd} All-${kitCount}-Kit Bundle." />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(tool.name)} — Live Sandbox &amp; MCP" />
  <meta property="og:description" content="${esc(tool.tagline)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://sovereign-ai.psyverse.fun/og.png" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script type="application/ld+json">${JSON.stringify(softwareSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  <style>
    :root { --bg: #070b14; --card: #0f172a; --ink: #f8fafc; --muted: #94a3b8; --accent: #38bdf8; --green: #34d399; --amber: #fbbf24; --border: #1e293b; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.6; }
    .wrap { max-width: 960px; margin: 0 auto; padding: 52px 20px 64px; }
    .hero, .panel { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 24px; margin-bottom: 20px; }
    .price-box { border-color: #22c55e66; background: linear-gradient(135deg, #0b1914 0%, #0f172a 100%); }
    .badge { display: inline-block; background: rgba(56,189,248,0.14); color: var(--accent); padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; margin-bottom: 10px; }
    h1 { font-size: 30px; line-height: 1.25; margin: 0 0 10px; }
    h2 { font-size: 20px; margin: 0 0 10px; }
    h3 { font-size: 16px; margin: 0 0 8px; }
    p { color: var(--muted); margin: 0 0 12px; }
    .lead { color: #e2e8f0; }
    a { color: var(--accent); }
    .cta-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
    .btn { display: inline-block; padding: 10px 16px; border-radius: 10px; font-weight: 600; text-decoration: none; cursor: pointer; border: none; font-size: 14px; }
    .btn-primary { background: var(--green); color: #052e16; }
    .btn-secondary { background: #1e293b; color: var(--ink); border: 1px solid #334155; }
    input { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; background: #0b1120; color: var(--ink); font-size: 14px; margin-bottom: 10px; }
    pre { background: #0b1120; border: 1px solid var(--border); padding: 14px; border-radius: 10px; overflow-x: auto; font-size: 13px; color: #cbd5e1; margin: 10px 0 0; }
    code { color: var(--amber); }
  </style>
</head>
<body>
  <div class="wrap">
    <p><a href="/">← All ${LIVE_SUITE.length} Sovereign AI Tools</a> · <a href="${esc(tool.liveUrl)}" target="_blank" rel="noopener">Standalone App (${esc(tool.liveUrl)})</a></p>

    <section class="hero">
      <span class="badge">Free Live API + MCP + $${esc(tool.paidPriceUsd)} x402 · Included in $59 Bundle</span>
      <h1>${esc(tool.name)}</h1>
      <p class="lead">
        Blind manual checks cost indie builders $400+/mo in leaked SaaS/LLM margin and failed audits across 25 days and 31 live tests — <strong>so</strong> ${esc(tool.name)} delivers deterministic checks in one HTTP or MCP call: ${esc(tool.tagline)}.
      </p>
      <div class="cta-row">
        <a class="btn btn-primary" href="/#bundle-checkout">Unlock All ${kitCount} Kits ($${PRICING.bundleUsd} · Save $${PRICING.bundleSavingsUsd})</a>
        <a class="btn btn-secondary" href="/api/download-sample">Download Free Sample ZIP</a>
        <a class="btn btn-secondary" href="${esc(PAYPAL_BUNDLE_URL)}" target="_blank" rel="noopener">Pay $59 via PayPal</a>
        <a class="btn btn-secondary" href="${esc(tool.repoUrl)}" target="_blank" rel="noopener">GitHub Source</a>
      </div>
    </section>

    <section class="panel">
      <h2>Live Free Endpoint Sandbox (Zero Auth)</h2>
      <p>Test <code>${esc(tool.name)}</code> directly from your browser or inspect the paid x402 route (<code>${esc(paidLiveUrl)}</code>, $${esc(tool.paidPriceUsd)} Base USDC):</p>
      <input id="probeUrl" type="url" value="${esc(freeLiveUrl)}" />
      <div class="cta-row" style="margin-top:0;">
        <button class="btn btn-primary" type="button" onclick="runLiveProbe()">Run Live Free Check</button>
        <a class="btn btn-secondary" href="${esc(freeLiveUrl)}" target="_blank" rel="noopener">Open Raw JSON</a>
      </div>
      <pre id="probeOut">Click "Run Live Free Check" to fetch live output from ${esc(tool.liveUrl)}...</pre>
    </section>

    <section class="panel">
      <h2>5-Second Cursor, Claude Code &amp; CLI Setup</h2>
      <p>Paste into <code>.cursor/mcp.json</code> or run in your terminal:</p>
      <pre>${esc(mcpSnippet)}</pre>
      <pre>${esc(claudeCmd)}
${esc(npxCmd)} --help</pre>
    </section>

    <section class="panel price-box">
      <h2>Included Source Code: ${esc(tool.kitName || tool.name)} (${esc(kitPriceText)} Single Kit or $${PRICING.bundleUsd} All-${kitCount} Bundle)</h2>
      <p>Need only this module? Unlock <strong>${esc(tool.kitName || tool.name)}</strong> standalone for <strong>${esc(kitPriceText)}</strong> via PayPal or 5-chain USDC/USDT — or unlock all ${kitCount} production kits (${manifest.totalFiles} zero-dependency files, $${PRICING.individualTotalUsd} value) for <strong>$${PRICING.bundleUsd}</strong> (saving $${PRICING.bundleSavingsUsd}).</p>
      <pre>${esc(kitFileList)}</pre>
      <div class="cta-row">
        <a class="btn btn-primary" href="/#bundle-checkout">Unlock All ${kitCount} Kits ($${PRICING.bundleUsd} · Save $${PRICING.bundleSavingsUsd})</a>
        <a class="btn btn-secondary" href="https://paypal.me/gewenbo888/${esc(tool.kitPriceUsd || 19)}" target="_blank" rel="noopener">Buy This Kit (${esc(kitPriceText)}) via PayPal</a>
        <a class="btn btn-secondary" href="/api/download-sample">Test Free Sample ZIP</a>
        <a class="btn btn-secondary" href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">WeChat / Alipay / Multi-Chain Portal</a>
      </div>
      <div style="margin-top:16px;padding-top:14px;border-top:1px solid #1e293b;">
        <p style="font-size:13px;margin-bottom:8px;"><strong>Instant Single-Kit Crypto Self-Checkout (${esc(kitPriceText)} USDC / USDT):</strong> Send <code>${esc(kitPriceText)}</code> on Base, Arbitrum, Polygon, Ethereum, or Optimism to <code>${esc(PAY_TO_ADDRESS)}</code> (<code>${esc(ENS_NAME)}</code>), then paste your TX hash to download only this kit:</p>
        <div style="display:grid;grid-template-columns:180px 1fr auto;gap:8px;align-items:center;">
          <select id="kitChain" style="padding:10px 12px;border-radius:8px;border:1px solid #334155;background:#0b1120;color:#f8fafc;font-size:14px;">
            <option value="base">Base (USDC)</option>
            <option value="arbitrum">Arbitrum (USDC/USDT)</option>
            <option value="polygon">Polygon (USDC/USDT)</option>
            <option value="ethereum">Ethereum (USDC/USDT)</option>
            <option value="optimism">Optimism (USDC/USDT)</option>
          </select>
          <input id="kitTxHash" type="text" placeholder="0x... (${esc(kitPriceText)} TX hash)" style="margin-bottom:0;" />
          <button class="btn btn-primary" type="button" onclick="verifySingleKitTx()">Unlock ${esc(kitPriceText)} Kit ZIP</button>
        </div>
        <pre id="kitVerifyOut">Awaiting ${esc(kitPriceText)} TX hash for ${esc(tool.id)}...</pre>
      </div>
    </section>

    <section class="panel">
      <h2>Frequently Asked Questions</h2>
      ${faqs.map((f) => `<div style="margin-bottom:12px;"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join("")}
    </section>

    <section class="panel">
      <h2>Explore Neighboring Tools</h2>
      <div class="cta-row" style="margin-top:0;">
        ${prev ? `<a class="btn btn-secondary" href="/tools/${esc(prev.id)}">← ${esc(prev.name)}</a>` : ""}
        ${next ? `<a class="btn btn-secondary" href="/tools/${esc(next.id)}">${esc(next.name)} →</a>` : ""}
        ${relatedLinks}
      </div>
    </section>
  </div>

  <script>
    const ALLOWED_ORIGIN = ${JSON.stringify(tool.liveUrl)};
    const TOOL_KIT_ID = ${JSON.stringify(tool.id)};
    async function verifySingleKitTx() {
      const el = document.getElementById('kitVerifyOut');
      el.textContent = 'Checking transaction receipt on-chain...';
      try {
        const res = await fetch('/api/verify-kit-tx', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            kitId: TOOL_KIT_ID,
            chain: document.getElementById('kitChain').value,
            txHash: document.getElementById('kitTxHash').value.trim()
          })
        });
        const data = await res.json();
        if (data.ok && data.downloadUrl) {
          el.innerHTML = 'VERIFIED! Paid: $' + data.paidUsdc + ' ' + (data.tokenSymbol || 'USDC') + '. <a href="' + data.downloadUrl + '" style="color:#34d399;font-weight:bold;">Download ' + TOOL_KIT_ID + '-kit-v1.0.zip</a>';
        } else {
          el.textContent = JSON.stringify(data, null, 2);
        }
      } catch (err) {
        el.textContent = 'Verification failed: ' + err.message;
      }
    }
    async function runLiveProbe() {
      const el = document.getElementById('probeOut');
      const target = document.getElementById('probeUrl').value.trim();
      if (!target.startsWith(ALLOWED_ORIGIN)) {
        el.textContent = 'URL must stay on ' + ALLOWED_ORIGIN;
        return;
      }
      el.textContent = 'Querying ' + target + ' ...';
      try {
        const res = await fetch(target);
        const text = await res.text();
        try {
          el.textContent = JSON.stringify(JSON.parse(text), null, 2);
        } catch {
          el.textContent = text;
        }
      } catch (err) {
        el.textContent = 'Request failed: ' + err.message;
      }
    }
  </script>
</body>
</html>`;
}
