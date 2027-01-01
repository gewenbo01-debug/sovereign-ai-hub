/**
 * Zero-dependency, SSRF-hardened Live Production Readiness & Counterparty Dossier engine.
 * Combines DNS/SPF/DMARC, TLS cert expiry, security headers & secret leaks, AI/GEO readiness,
 * and Stripe/Paddle merchant compliance into one deterministic dossier.
 */

import dns from "node:dns/promises";
import net from "node:net";
import tls from "node:tls";

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "ip6-localhost",
  "ip6-loopback",
  "metadata.google.internal",
  "metadata",
]);

function ipv4ToInt(ip) {
  const parts = ip.split(".").map((x) => Number(x));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + (parts[3] >>> 0);
}

export function isPrivateOrReservedIp(rawIp) {
  let ip = String(rawIp || "").trim().toLowerCase();
  if (!ip) return true;
  if (ip.includes("%")) ip = ip.split("%")[0];
  if (ip.startsWith("::ffff:")) ip = ip.slice(7);

  if (net.isIPv4(ip)) {
    const n = ipv4ToInt(ip);
    if (n === null) return true;
    const ranges = [
      [0x00000000, 0x00ffffff], // 0.0.0.0/8
      [0x0a000000, 0x0affffff], // 10.0.0.0/8
      [0x64400000, 0x647fffff], // 100.64.0.0/10 (CGNAT)
      [0x7f000000, 0x7fffffff], // 127.0.0.0/8
      [0xa9fe0000, 0xa9feffff], // 169.254.0.0/16
      [0xac100000, 0xac1fffff], // 172.16.0.0/12
      [0xc0000000, 0xc00000ff], // 192.0.0.0/24
      [0xc0a80000, 0xc0a8ffff], // 192.168.0.0/16
      [0xc6120000, 0xc613ffff], // 198.18.0.0/15
      [0xe0000000, 0xffffffff], // multicast & reserved
    ];
    return ranges.some(([lo, hi]) => n >= lo && n <= hi);
  }

  if (net.isIPv6(ip)) {
    if (ip === "::" || ip === "::1") return true;
    if (ip.startsWith("fe8") || ip.startsWith("fe9") || ip.startsWith("fea") || ip.startsWith("feb")) return true;
    if (ip.startsWith("fc") || ip.startsWith("fd")) return true;
    if (ip.startsWith("ff")) return true;
    return false;
  }

  return true;
}

export async function assertSafePublicUrl(rawUrl, deps = {}) {
  const str = String(rawUrl || "").trim();
  if (!str) {
    const err = new Error("url parameter is required (e.g. https://example.com)");
    err.code = "MISSING_URL";
    throw err;
  }
  let parsed;
  try {
    parsed = new URL(str.startsWith("http://") || str.startsWith("https://") ? str : `https://${str}`);
  } catch {
    const err = new Error("Invalid URL format");
    err.code = "INVALID_URL";
    throw err;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    const err = new Error("Only http and https protocols are allowed");
    err.code = "SSRF_PROTOCOL_BLOCKED";
    throw err;
  }
  if (parsed.username || parsed.password) {
    const err = new Error("Credentials in URL are not permitted");
    err.code = "SSRF_CREDENTIALS_BLOCKED";
    throw err;
  }

  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");
  if (
    !host ||
    BLOCKED_HOSTNAMES.has(host) ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".arpa")
  ) {
    const err = new Error(`Blocked internal/local hostname: ${host}`);
    err.code = "SSRF_HOST_BLOCKED";
    throw err;
  }

  if (net.isIP(host)) {
    if (isPrivateOrReservedIp(host)) {
      const err = new Error(`Blocked private/reserved IP target: ${host}`);
      err.code = "SSRF_IP_BLOCKED";
      throw err;
    }
    return parsed;
  }

  const lookupFn = deps.lookup || ((h) => dns.lookup(h, { all: true }));
  let addrs = [];
  try {
    addrs = await lookupFn(host);
  } catch {
    const err = new Error(`DNS resolution failed for ${host}`);
    err.code = "DNS_RESOLUTION_FAILED";
    throw err;
  }
  if (!Array.isArray(addrs) || addrs.length === 0) {
    const err = new Error(`No DNS records found for ${host}`);
    err.code = "DNS_RESOLUTION_FAILED";
    throw err;
  }
  for (const item of addrs) {
    const ip = typeof item === "string" ? item : item?.address;
    if (isPrivateOrReservedIp(ip)) {
      const err = new Error(`Resolved IP ${ip} is private/reserved`);
      err.code = "SSRF_DNS_PRIVATE_IP";
      throw err;
    }
  }
  return parsed;
}

async function safeFetch(urlStr, deps = {}, maxRedirects = 2) {
  const fetchFn = deps.fetch || globalThis.fetch;
  let currentUrl = urlStr;
  for (let hop = 0; hop <= maxRedirects; hop += 1) {
    await assertSafePublicUrl(currentUrl, deps);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), deps.timeoutMs || 3500);
    try {
      const res = await fetchFn(currentUrl, {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": "SovereignAIDossier/1.0 (+https://sovereign-ai.psyverse.fun)",
          Accept: "text/html,application/json,text/plain,*/*",
        },
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        if (!loc || hop === maxRedirects) {
          const text = await res.text().catch(() => "");
          return { ok: false, status: res.status, headers: res.headers, text, finalUrl: currentUrl };
        }
        currentUrl = new URL(loc, currentUrl).toString();
        continue;
      }
      const text = await res.text().catch(() => "");
      return { ok: res.ok, status: res.status, headers: res.headers, text, finalUrl: currentUrl };
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, status: 0, headers: new Headers(), text: "", finalUrl: currentUrl };
}

function probeTlsDefault(hostname, port = 443, timeoutMs = 3500) {
  return new Promise((resolve) => {
    const socket = tls.connect(
      { host: hostname, port, servername: hostname, rejectUnauthorized: false },
      () => {
        try {
          const cert = socket.getPeerCertificate();
          const protocol = socket.getProtocol() || null;
          const cipher = socket.getCipher()?.name || null;
          const authorized = socket.authorized;
          const validTo = cert?.valid_to || null;
          const daysRemaining = validTo
            ? Math.round(((Date.parse(validTo) - Date.now()) / 86400000) * 10) / 10
            : null;
          socket.end();
          resolve({
            ok: Boolean(cert && Object.keys(cert).length > 0),
            authorized,
            protocol,
            cipher,
            subjectCN: cert?.subject?.CN || null,
            issuerO: cert?.issuer?.O || cert?.issuer?.CN || null,
            validTo,
            daysRemaining,
          });
        } catch (err) {
          socket.destroy();
          resolve({ ok: false, error: err.message });
        }
      }
    );
    socket.setTimeout(timeoutMs, () => {
      socket.destroy();
      resolve({ ok: false, error: "tls_timeout" });
    });
    socket.on("error", (err) => {
      resolve({ ok: false, error: err.message });
    });
  });
}

async function probeDnsDefault(hostname) {
  const [aRes, mxRes, txtRes, dmarcRes] = await Promise.allSettled([
    dns.resolve4(hostname),
    dns.resolveMx(hostname),
    dns.resolveTxt(hostname),
    dns.resolveTxt(`_dmarc.${hostname}`),
  ]);
  const aRecords = aRes.status === "fulfilled" ? aRes.value : [];
  const mxRecords = mxRes.status === "fulfilled" ? mxRes.value : [];
  const txtRecords = txtRes.status === "fulfilled" ? txtRes.value.map((r) => r.join("")) : [];
  const dmarcRecords = dmarcRes.status === "fulfilled" ? dmarcRes.value.map((r) => r.join("")) : [];
  return {
    aCount: aRecords.length,
    mxCount: mxRecords.length,
    hasSpf: txtRecords.some((t) => /v=spf1/i.test(t)),
    hasDmarc: dmarcRecords.some((t) => /v=dmarc1/i.test(t)),
    spfRecord: txtRecords.find((t) => /v=spf1/i.test(t)) || null,
    dmarcRecord: dmarcRecords.find((t) => /v=dmarc1/i.test(t)) || null,
  };
}

function getHeader(headers, name) {
  if (!headers) return null;
  if (typeof headers.get === "function") return headers.get(name);
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name.toLowerCase());
  return key ? headers[key] : null;
}

export async function runProductionDossier(rawUrl, deps = {}) {
  const parsed = await assertSafePublicUrl(rawUrl, deps);
  const origin = `${parsed.protocol}//${parsed.host}`;
  const hostname = parsed.hostname.toLowerCase();

  const tlsFn = deps.probeTls || probeTlsDefault;
  const dnsFn = deps.probeDns || probeDnsDefault;

  const [
    mainRes,
    tlsRes,
    dnsRes,
    llmsRes,
    robotsRes,
    envRes,
    gitRes,
    privacyRes,
    termsRes,
    secTxtRes,
  ] = await Promise.all([
    safeFetch(parsed.toString(), deps).catch((e) => ({ ok: false, status: 0, text: "", error: e.message })),
    parsed.protocol === "https:" ? tlsFn(hostname, Number(parsed.port) || 443) : Promise.resolve({ ok: false, error: "http_only" }),
    net.isIP(hostname) ? Promise.resolve({ aCount: 1, mxCount: 0, hasSpf: false, hasDmarc: false }) : dnsFn(hostname),
    safeFetch(`${origin}/llms.txt`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
    safeFetch(`${origin}/robots.txt`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
    safeFetch(`${origin}/.env`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
    safeFetch(`${origin}/.git/HEAD`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
    safeFetch(`${origin}/privacy`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
    safeFetch(`${origin}/terms`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
    safeFetch(`${origin}/.well-known/security.txt`, deps).catch(() => ({ ok: false, status: 0, text: "" })),
  ]);

  const html = mainRes.text || "";
  const loweredHtml = html.toLowerCase();
  const hsts = Boolean(getHeader(mainRes.headers, "strict-transport-security"));
  const csp = Boolean(getHeader(mainRes.headers, "content-security-policy"));
  const xfo = Boolean(getHeader(mainRes.headers, "x-frame-options"));
  const xcto = Boolean(getHeader(mainRes.headers, "x-content-type-options"));
  const refPol = Boolean(getHeader(mainRes.headers, "referrer-policy"));

  const envLeaked =
    envRes.status === 200 &&
    /(?:APP_KEY|DB_PASSWORD|STRIPE_SECRET|OPENAI_API_KEY|DATABASE_URL)\s*=/.test(envRes.text || "");
  const gitLeaked = gitRes.status === 200 && /^ref:\s+refs\//m.test((gitRes.text || "").trim());

  const hasLlmsTxt = llmsRes.status === 200 && (llmsRes.text || "").trim().length > 20;
  const hasRobotsTxt = robotsRes.status === 200 && (robotsRes.text || "").trim().length > 0;
  const robotsBlockedAllAi =
    hasRobotsTxt &&
    /User-agent:\s*(?:GPTBot|ClaudeBot|PerplexityBot)[\s\S]{0,120}?Disallow:\s*\/\s*$/im.test(robotsRes.text || "");
  const jsonLdMatches = html.match(/<script[^>]+application\/ld\+json[^>]*>/gi) || [];
  const hasTitle = /<title[^>]*>[^<]+<\/title>/i.test(html);
  const hasMetaDesc = /<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(html);

  const hasPrivacyRoute = privacyRes.status === 200 || /href=["'][^"']*privacy/i.test(html);
  const hasTermsRoute = termsRes.status === 200 || /href=["'][^"']*terms/i.test(html);
  const hasSecurityTxt = secTxtRes.status === 200 && /Contact:/i.test(secTxtRes.text || "");
  const hasRefundMention = /(?:refund|14-day|money-back|cancellation)/i.test(loweredHtml);
  const hasSupportContact = /(?:mailto:|support@|contact@|hello@|@gmail\.com)/i.test(loweredHtml);

  const findings = [];
  let score = 100;

  if (parsed.protocol !== "https:") {
    score -= 20;
    findings.push({ severity: "HIGH", code: "TLS_MISSING", message: "Target uses plain HTTP instead of HTTPS.", fixKit: "TLSGuard" });
  } else if (!tlsRes.ok) {
    score -= 15;
    findings.push({ severity: "HIGH", code: "TLS_HANDSHAKE_FAILED", message: `TLS probe failed: ${tlsRes.error || "unknown"}`, fixKit: "TLSGuard" });
  } else if (typeof tlsRes.daysRemaining === "number" && tlsRes.daysRemaining < 14) {
    score -= 12;
    findings.push({ severity: "HIGH", code: "TLS_EXPIRING_SOON", message: `Certificate expires in ${tlsRes.daysRemaining} days.`, fixKit: "RepoGuard" });
  }

  if (envLeaked) {
    score -= 30;
    findings.push({ severity: "CRITICAL", code: "ENV_EXPOSED", message: "Public /.env file exposes production secret keys.", fixKit: "ShipGuard" });
  }
  if (gitLeaked) {
    score -= 25;
    findings.push({ severity: "CRITICAL", code: "GIT_EXPOSED", message: "Public /.git/HEAD repository metadata is downloadable.", fixKit: "ShipGuard" });
  }

  if (!hsts) {
    score -= 6;
    findings.push({ severity: "MEDIUM", code: "MISSING_HSTS", message: "Strict-Transport-Security header is missing.", fixKit: "ShipGuard" });
  }
  if (!csp) {
    score -= 6;
    findings.push({ severity: "MEDIUM", code: "MISSING_CSP", message: "Content-Security-Policy header is missing.", fixKit: "ShipGuard" });
  }
  if (!xfo) {
    score -= 4;
    findings.push({ severity: "LOW", code: "MISSING_XFO", message: "X-Frame-Options clickjacking protection missing.", fixKit: "ShipGuard" });
  }

  if (!dnsRes.hasSpf) {
    score -= 5;
    findings.push({ severity: "MEDIUM", code: "MISSING_SPF", message: "No SPF TXT record found for domain email authentication.", fixKit: "MailPulse" });
  }
  if (!dnsRes.hasDmarc) {
    score -= 5;
    findings.push({ severity: "MEDIUM", code: "MISSING_DMARC", message: "No _dmarc TXT record found; domain vulnerable to spoofing.", fixKit: "MailPulse" });
  }

  if (!hasLlmsTxt) {
    score -= 6;
    findings.push({ severity: "LOW", code: "MISSING_LLMS_TXT", message: "No /llms.txt machine-readable index for AI search & agent citation.", fixKit: "GeoPulse" });
  }
  if (jsonLdMatches.length === 0) {
    score -= 4;
    findings.push({ severity: "LOW", code: "MISSING_JSON_LD", message: "No Schema.org JSON-LD structured entities detected.", fixKit: "GeoPulse" });
  }
  if (robotsBlockedAllAi) {
    score -= 5;
    findings.push({ severity: "MEDIUM", code: "AI_BOTS_BLOCKED", message: "robots.txt blocks major AI citation crawlers.", fixKit: "GeoPulse" });
  }

  if (!hasPrivacyRoute || !hasTermsRoute) {
    score -= 6;
    findings.push({ severity: "MEDIUM", code: "MERCHANT_LEGAL_GAPS", message: "Missing /privacy or /terms route required by Stripe/Paddle underwriting.", fixKit: "PolicyPulse" });
  }
  if (!hasSecurityTxt) {
    score -= 2;
    findings.push({ severity: "LOW", code: "MISSING_SECURITY_TXT", message: "No /.well-known/security.txt disclosure policy.", fixKit: "PolicyPulse" });
  }

  score = Math.max(0, Math.min(100, score));
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
  const riskLevel =
    findings.some((f) => f.severity === "CRITICAL") || score < 50
      ? "CRITICAL"
      : score < 75
        ? "HIGH"
        : score < 90
          ? "MEDIUM"
          : "LOW";

  const remediationTop3 = [];
  for (const f of findings) {
    const rec = `${f.code}: ${f.message} (Self-hosted fix: ${f.fixKit} in Sovereign AI Bundle)`;
    if (!remediationTop3.includes(rec)) remediationTop3.push(rec);
    if (remediationTop3.length >= 3) break;
  }

  return {
    ok: true,
    targetUrl: parsed.toString(),
    hostname,
    auditedAt: new Date().toISOString(),
    overallScore: score,
    grade,
    riskLevel,
    httpStatus: mainRes.status || 0,
    categories: {
      tls: tlsRes,
      dnsEmailAuth: dnsRes,
      securityHeaders: { hsts, csp, xfo, xcto, refPol },
      secretExposure: { envLeaked, gitLeaked },
      aiReadiness: {
        hasLlmsTxt,
        hasRobotsTxt,
        robotsBlockedAllAi,
        jsonLdCount: jsonLdMatches.length,
        hasTitle,
        hasMetaDesc,
      },
      merchantCompliance: {
        hasPrivacyRoute,
        hasTermsRoute,
        hasSecurityTxt,
        hasRefundMention,
        hasSupportContact,
      },
    },
    findingsCount: findings.length,
    findings,
    remediationTop3,
  };
}

export function buildSampleDossier(rawUrl = "https://sovereign-ai.psyverse.fun") {
  return {
    sample: true,
    targetUrl: String(rawUrl || "https://sovereign-ai.psyverse.fun"),
    paidEndpoint: "https://sovereign-ai.psyverse.fun/api/full-dossier",
    paidPriceUsd: 0.05,
    overallScore: 95,
    grade: "A",
    riskLevel: "LOW",
    summary:
      "Composite 4-probe production readiness & counterparty risk dossier fusing live DNS/SPF/DMARC, TLS cert expiry, HTTP security headers & /.env/.git leak probes, AI/GEO llms.txt + JSON-LD readiness, and Stripe/Paddle merchant compliance.",
    categories: {
      tls: { ok: true, protocol: "TLSv1.3", daysRemaining: 74.2 },
      dnsEmailAuth: { aCount: 2, mxCount: 2, hasSpf: true, hasDmarc: true },
      securityHeaders: { hsts: true, csp: true, xfo: true, xcto: true, refPol: true },
      secretExposure: { envLeaked: false, gitLeaked: false },
      aiReadiness: { hasLlmsTxt: true, hasRobotsTxt: true, robotsBlockedAllAi: false, jsonLdCount: 2 },
      merchantCompliance: { hasPrivacyRoute: true, hasTermsRoute: true, hasSecurityTxt: false },
    },
    note: "Call GET /api/full-dossier?url=https://your-target.com ($0.05 Base USDC via x402) for a live real-time target dossier.",
  };
}
