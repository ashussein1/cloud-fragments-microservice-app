// src/auth/basic-auth.js

const auth = require('http-auth');
const authPassport = require('http-auth-passport');
const authorize = require('./auth-middleware');
const logger = require('../logger');
const path = require('path');

if (!process.env.HTPASSWD_FILE) {
  throw new Error('missing expected env var: HTPASSWD_FILE');
}

logger.info('Using HTTP Basic Auth for auth');

module.exports.strategy = () =>
  authPassport(
    auth.basic({
      file: path.join(__dirname, '../../', process.env.HTPASSWD_FILE),
    })
  );

module.exports.authenticate = () => authorize('http');
