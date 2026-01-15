async function safeJson(res) {
  try { return await res.json(); } catch { return null; }
}

async function retry(fn, times = 2, delayMs = 300) {
  let lastErr;
  for (let i = 0; i <= times; i++) {
    try { return await fn(); }
    catch (e) {
      lastErr = e;
      if (i < times) await new Promise(r => setTimeout(r, delayMs));
    }
  }
  throw lastErr;
}

module.exports = { safeJson, retry };
