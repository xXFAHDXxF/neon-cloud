let cachedDeviceId: string | null = null;
let pendingDeviceId: Promise<string> | null = null;

/** localStorage can throw on file:// or in locked-down browsers — never let that break login. */
function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* in-memory value is still returned and reused for this session */
  }
}

function fallbackDeviceId() {
  const stored = safeGet("neon_device_fallback");
  if (stored) return stored;
  const raw = [
    navigator.userAgent,
    navigator.language,
    screen.width,
    screen.height,
    screen.colorDepth,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    navigator.hardwareConcurrency,
  ].join("::");
  let hash = 2166136261;
  for (let index = 0; index < raw.length; index += 1) {
    hash ^= raw.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  const value = `fallback_${(hash >>> 0).toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  safeSet("neon_device_fallback", value);
  return value;
}

/**
 * Uses the same FingerprintJS visitor id the original portal relied on, so existing
 * device bans keep working. Network/storage failures gracefully fall back to a local id.
 */
export function getDeviceId(): Promise<string> {
  if (cachedDeviceId) return Promise.resolve(cachedDeviceId);
  const cached = safeGet("neon_visitor_id");
  if (cached) {
    cachedDeviceId = cached;
    return Promise.resolve(cached);
  }
  if (pendingDeviceId) return pendingDeviceId;

  pendingDeviceId = new Promise<string>((resolve) => {
    let settled = false;
    const finish = (value: string) => {
      if (settled) return;
      settled = true;
      cachedDeviceId = value;
      safeSet("neon_visitor_id", value);
      resolve(value);
    };

    const fallback = window.setTimeout(() => finish(fallbackDeviceId()), 2500);
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@fingerprintjs/fingerprintjs@3/dist/fp.min.js";
    script.async = true;
    script.onload = async () => {
      try {
        const fingerprint = (window as unknown as {
          FingerprintJS?: { load: () => Promise<{ get: () => Promise<{ visitorId: string }> }> };
        }).FingerprintJS;
        if (!fingerprint) throw new Error("fingerprint unavailable");
        const agent = await fingerprint.load();
        const result = await agent.get();
        if (!result.visitorId) throw new Error("visitor id unavailable");
        window.clearTimeout(fallback);
        finish(result.visitorId);
      } catch {
        window.clearTimeout(fallback);
        finish(fallbackDeviceId());
      }
    };
    script.onerror = () => {
      window.clearTimeout(fallback);
      finish(fallbackDeviceId());
    };
    document.head.appendChild(script);
  });

  return pendingDeviceId;
}

export function peekDeviceId() {
  return cachedDeviceId || safeGet("neon_visitor_id") || "";
}
