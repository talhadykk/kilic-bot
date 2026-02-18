const mongoose = require("mongoose");

module.exports = mongoose.model("Warning", new mongoose.Schema({
    guildId: String,
    userId: String,
    reason: String,
    issuedBy: String,
    issuedAt: Date
}));
