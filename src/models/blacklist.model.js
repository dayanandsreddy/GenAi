const mongoose = require("mongoose");

const blacklistToeknSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token to be added to blacklist"],
    },
  },
  { timestamps: true },
);

const tokenBlackListModel = mongoose.model(
  "blacklistToken",
  blacklistToeknSchema,
);

module.exports = tokenBlackListModel;
