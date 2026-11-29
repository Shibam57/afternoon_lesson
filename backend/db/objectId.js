const { Types } = require("mongoose");

// Preserve the previous API's strict 24-character ObjectId validation.
function toObjectId(value) {
  if (typeof value !== "string" || !/^[0-9a-fA-F]{24}$/.test(value)) {
    return null;
  }

  return new Types.ObjectId(value);
}

module.exports = { toObjectId };
