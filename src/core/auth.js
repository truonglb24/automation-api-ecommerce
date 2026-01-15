const env = require('../config/env');

function requireBearerToken() {
  if (!env.bearerToken) {
    throw new Error('Missing BEARER_TOKEN in .env');
  }
}

function authHeaders() {
  requireBearerToken();
  return {
    authorization: `Bearer ${env.bearerToken}`,
  };
}

module.exports = { authHeaders, requireBearerToken };
