const mongoose = require("mongoose");

module.exports = mongoose.model("Dice", new mongoose.Schema({
    guildId: String,
    userId: String,
    balance: { type: Number, default: 100000 }
}));
