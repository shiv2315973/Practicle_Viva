const { Timestamp } = require("bson");
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
 Id:Number,
 name: String,
 email: String,
 passwordHash: String,
 role:String,
 
}),Timestamp;

module.exports = mongoose.model("User", userSchema);




