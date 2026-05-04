
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
 name: String,
 price: Number,
 stock: Number,
 cotogary: String,
});

module.exports = mongoose.model("product", productSchema);