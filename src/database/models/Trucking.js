const mongoose = require("mongoose");

module.exports = mongoose.model("Trucking", new mongoose.Schema({
    guildId: String,
    userId: String,
    messageId: String,
    createdAt: Date
}));
