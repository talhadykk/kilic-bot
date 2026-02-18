const mongoose = require("mongoose");

module.exports = mongoose.model("DiceGame", new mongoose.Schema({
    guildId: String,
    players: [String],
    active: Boolean
}));
