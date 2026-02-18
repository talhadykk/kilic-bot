const mongoose = require("mongoose");

module.exports = mongoose.model("Log", new mongoose.Schema({
    guildId: String,
    type: String,
    userId: String,
    action: String,
    createdAt: Date
}));
