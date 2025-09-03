const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema(
  {
    num: String,
    name: String,
    madein: String,
  }
);
module.exports.shopModel = mongoose.model("shopModel", shopSchema, "shops");
