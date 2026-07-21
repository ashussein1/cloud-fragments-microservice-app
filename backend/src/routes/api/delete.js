// src/routes/api/delete.js
const { Fragment } = require('../../model/fragment');
const { createSuccessResponse, createErrorResponse } = require('../../response');
const logger = require('../../logger');

module.exports = async (req, res) => {
  try {
    // Attempt to delete the fragment using the user's email/ID and the fragment ID from the URL
    await Fragment.delete(req.user, req.params.id);
    res.status(200).json(createSuccessResponse());
  } catch (err) {
    logger.error({ err, id: req.params.id }, 'Error deleting fragment');
    res.status(404).json(createErrorResponse(404, 'Fragment not found'));
  }
};
