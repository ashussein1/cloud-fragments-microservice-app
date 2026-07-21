const { Fragment } = require('../../model/fragment');
const { createSuccessResponse, createErrorResponse } = require('../../response');

module.exports = async (req, res) => {
  try {
    // 1. Get the fragment ID from the URL
    const id = req.params.id;

    // 2. Try to find the fragment in the database
    const fragment = await Fragment.byId(req.user, id);

    // 3. The assignment spec says you cannot change the TYPE of a fragment during an update
    const contentType = req.headers['content-type'];
    if (contentType !== fragment.type) {
      return res
        .status(400)
        .json(createErrorResponse(400, "A fragment's type cannot be changed after creation"));
    }

    // 4. Update the fragment with the new data
    await fragment.setData(req.body);

    // 5. Send back the successful 200 response with the updated metadata
    res.status(200).json(createSuccessResponse({ fragment }));
  } catch (err) {
    // If it doesn't exist, it throws an error and we return 404
    res.status(404).json(createErrorResponse(404, err.message));
  }
};
