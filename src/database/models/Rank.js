const mongoose = require("mongoose");

module.exports = mongoose.model("Rank", new mongoose.Schema({
    guildId: String,
    userId: String,
    level: Number,
    name: String,
    assignedBy: String,
    assignedAt: Date
}));
