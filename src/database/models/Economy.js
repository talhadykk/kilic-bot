const mongoose = require("mongoose");

module.exports = mongoose.model("Economy", new mongoose.Schema({
    guildId: String,
    userId: String,
    balance: { type: Number, default: 0 }
}));
