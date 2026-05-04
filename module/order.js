
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
 userId: String,
 product: Number,
 totalammount: Number,
 status: String,
});

module.exports = mongoose.model("order", orderSchema);