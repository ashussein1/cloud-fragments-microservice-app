// src/routes/api/post.js
const { Fragment } = require('../../model/fragment');
const { createSuccessResponse, createErrorResponse } = require('../../response');
const contentType = require('content-type');

module.exports = async (req, res) => {
  let parsedType;

  try {
    // Parse the content-type header to extract just the 'type' (strips the charset)
    const { type } = contentType.parse(req);
    parsedType = type;
  } catch {
    // Fallback if parsing fails or header is missing
    parsedType = req.get('Content-Type');
  }

  // 1. Check if we support this clean Content-Type
  if (!Fragment.isSupportedType(parsedType)) {
    return res.status(415).json(createErrorResponse(415, 'Unsupported Media Type'));
  }

  // 2. Check if the body exists and is a Buffer (thanks to express.raw in app.js)
  if (!req.body || !Buffer.isBuffer(req.body)) {
    return res
      .status(400)
      .json(createErrorResponse(400, 'Fragment data is required in the request body'));
  }

  try {
    // 3. Create the fragment metadata using the clean 'parsedType'
    const fragment = new Fragment({
      ownerId: req.user,
      type: parsedType,
      size: req.body.length,
    });

    // 4. Save the metadata and the actual raw data
    await fragment.save();
    await fragment.setData(req.body);

    // 5. Set the Location header (Required for Assignment 2 Rubric)
    const locationUrl = `${process.env.API_URL}/v1/fragments/${fragment.id}`;
    res.set('Location', locationUrl);

    // 6. Return the success response
    res.status(201).json(
      createSuccessResponse({
        fragment: fragment,
      })
    );
  } catch (err) {
    res.status(500).json(createErrorResponse(500, err.message));
  }
};
