// src/routes/api/getById.js

const { createErrorResponse } = require('../../response');
const { Fragment } = require('../../model/fragment');
const path = require('path');
const md = require('markdown-it')();

module.exports = async (req, res) => {
  try {
    // 1. Parse the ID and the extension (if there is one) from the URL
    const ext = path.extname(req.params.id);
    const id = path.basename(req.params.id, ext);

    // 2. Get the fragment metadata and data
    const fragment = await Fragment.byId(req.user, id);
    const data = await fragment.getData();

    // 3. Handle specific extension conversions (Assignment 2 Requirement)
    if (ext) {
      if (ext === '.html' && fragment.mimeType === 'text/markdown') {
        // Convert Markdown to HTML
        const htmlData = md.render(data.toString('utf-8'));
        res.set('Content-Type', 'text/html');
        return res.status(200).send(htmlData);
      }

      // If they ask for an extension we don't support, reject it
      return res.status(415).json(createErrorResponse(415, 'Unsupported Media Type extension'));
    }

    // 4. If no extension was requested, return the raw data with its original Content-Type
    res.set('Content-Type', fragment.type);
    res.status(200).send(data);
  } catch (err) {
    // If byId() throws an error (not found), return a 404
    res.status(404).json(createErrorResponse(404, err.message));
  }
};
