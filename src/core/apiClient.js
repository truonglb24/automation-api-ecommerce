const { expect } = require('@playwright/test');
const { authHeaders } = require('./auth');
const { safeJson } = require('./utils');

function normalizeExpected(expected) {
  if (!expected) return [200, 201, 204];
  return Array.isArray(expected) ? expected : [expected];
}

class ApiClient {
  constructor(request) {
    this.request = request; // APIRequestContext
  }

   _headers(extra, noAuth) {
    const base = noAuth ? {} : authHeaders();
    return { ...base, ...(extra || {}) };
  }

  get(path, opt = {}) { return this._send('GET', path, opt); }
  post(path, opt = {}) { return this._send('POST', path, opt); }
  put(path, opt = {}) { return this._send('PUT', path, opt); }
  patch(path, opt = {}) { return this._send('PATCH', path, opt); }
  del(path, opt = {}) { return this._send('DELETE', path, opt); }

  async _send(method, path, opt) {
    const label = opt.label || `${method} ${path}`;
    const expected = normalizeExpected(opt.expectedStatus);

    const res = await this.request.fetch(path, {
      method,
      headers: this._headers(opt.headers, opt.noAuth),
      params: opt.params,
      data: opt.data,
    });

    const body = await safeJson(res);

    // // 1) Check status
    // expect(
    //   expected.includes(res.status()),
    //   `${label} expected ${expected.join(',')} but got ${res.status()} | body=${JSON.stringify(body)}`
    // ).toBeTruthy();

    // // 2) Schema validate (nếu có)
    // if (opt.schema && body !== null) {
    //   const parsed = opt.schema.safeParse(body);
    //   expect(parsed.success, `${label} schema invalid: ${JSON.stringify(parsed.error)}`).toBeTruthy();
    // }

    return { res, body };
  }
}

module.exports = { ApiClient };
