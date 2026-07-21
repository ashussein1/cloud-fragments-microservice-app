// src/routes/api/index.js

/**
 * The main entry-point for the v1 version of the fragments API.
 */
const express = require('express');
const contentType = require('content-type');
const { Fragment } = require('../../model/fragment');

// Create a router on which to mount our API endpoints
const router = express.Router();

// Define our routes

// 1. GET /fragments (Returns a list of IDs or expanded fragments)
router.get('/fragments', require('./get'));

// 2. GET /fragments/:id/info (Returns a specific fragment's metadata)
// NOTE: We put this BEFORE /:id so Express doesn't get confused!
router.get('/fragments/:id/info', require('./getInfo'));

// 3. GET /fragments/:id (Returns a specific fragment data, or converts it via .ext)
// NOTE: If you named your file 'get-by-id.js' earlier, change this require to match it!
router.get('/fragments/:id', require('./get-by-id'));

router.delete('/fragments/:id', require('./delete'));

router.put('/fragments/:id', require('./put'));

// Support sending various Content-Types on the body up to 5M in size
const rawBody = () =>
  express.raw({
    inflate: true,
    limit: '5mb',
    type: (req) => {
      // See if we can parse this content type.
      const { type } = contentType.parse(req);
      return Fragment.isSupportedType(type);
    },
  });

// 4. POST /fragments (Creates a new fragment)
router.post('/fragments', rawBody(), require('./post'));

module.exports = router;
