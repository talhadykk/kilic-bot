const mongoose = require("mongoose");

module.exports = mongoose.model("VIP", new mongoose.Schema({
    guildId: String,
    userId: String,
    expiresAt: Date
}));
